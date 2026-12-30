import { Controller, Get, INestApplication, ValidationPipe } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import bcrypt from 'bcrypt';
import cookieParser from 'cookie-parser';
import request from 'supertest';
import { HttpExceptionFilter } from '../../common/filters/http-exception.filter';
import { AuthModule } from './auth.module';
import { ADMIN_COOKIE_NAME } from './strategies/jwt.strategy';

@Controller()
class PublicController {
  @Get('api/public')
  read() { return { ok: true }; }
}

describe('관리자 로그인 요청 제한 HTTP', () => {
  let app: INestApplication;
  const secret = 'disposable-http-test-signing-key';
  const password = 'disposable-http-test-password';
  const existingToken = new JwtService({ secret }).sign({ sub: 'admin' }, { expiresIn: 3600 });

  beforeEach(async () => {
    const settings: Record<string, string> = {
      NODE_ENV: 'production',
      JWT_SECRET: secret,
      ADMIN_PASSWORD_HASH: bcrypt.hashSync(password, 4),
      ADMIN_LOGIN_TRUSTED_PROXIES: 'loopback,172.22.0.0/16',
    };
    const config = new ConfigService();
    jest.spyOn(config, 'get').mockImplementation((key: string) => settings[key]);
    const module = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({
          isGlobal: true,
          ignoreEnvFile: true,
        }),
        AuthModule,
      ],
      controllers: [PublicController],
    })
      .overrideProvider(ConfigService)
      .useValue(config)
      .compile();
    app = module.createNestApplication();
    app.use(cookieParser());
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }));
    app.useGlobalFilters(new HttpExceptionFilter());
    await app.init();
  });

  afterEach(async () => { await app.close(); });

  const login = (ip: string, value = 'wrong-password') => request(app.getHttpServer())
    .post('/api/auth/login')
    .set('X-Forwarded-For', ip)
    .send({ password: value });

  async function exhaust(ip: string) {
    for (let i = 0; i < 5; i++) await login(ip).expect(401);
    return login(ip).expect(429);
  }

  it('같은 IP의 여섯 번째 로그인만 429와 대기 시간을 반환한다', async () => {
    const response = await exhaust('198.51.100.8');
    expect(Number(response.headers['retry-after'])).toBeGreaterThan(0);
    expect(response.body.error.statusCode).toBe(429);
    expect(response.headers['set-cookie']).toBeUndefined();
    await login('198.51.100.9').expect(401);
  });

  it('Next.js 프록시 앞쪽의 위조 IP를 바꿔도 같은 접속자의 제한은 유지된다', async () => {
    for (let i = 0; i < 5; i++) {
      await login(`203.0.113.${i + 1}, 198.51.100.8, 172.22.0.1`).expect(401);
    }
    await login('203.0.113.99, 198.51.100.8, 172.22.0.1').expect(429);
  });

  it('제한 중에도 일반 조회와 기존 JWT 세션은 정상 동작한다', async () => {
    await exhaust('198.51.100.8');
    for (let i = 0; i < 8; i++) {
      const publicResponse = await request(app.getHttpServer())
        .get('/api/public').set('X-Forwarded-For', '198.51.100.8').expect(200);
      expect(publicResponse.headers['x-ratelimit-limit']).toBeUndefined();
      await request(app.getHttpServer()).get('/api/auth/me')
        .set('X-Forwarded-For', '198.51.100.8')
        .set('Cookie', `${ADMIN_COOKIE_NAME}=${existingToken}`).expect(200);
    }
    await request(app.getHttpServer()).post('/api/auth/logout')
      .set('X-Forwarded-For', '198.51.100.8').expect(200);
  });

  it('정상 로그인은 기존 HttpOnly·Secure 쿠키 동작을 유지한다', async () => {
    const response = await login('198.51.100.8', password).expect(200);
    const cookies = response.headers['set-cookie'] as unknown as string[];
    expect(cookies.some((cookie) => cookie.startsWith(`${ADMIN_COOKIE_NAME}=`)
      && cookie.includes('HttpOnly') && cookie.includes('Secure'))).toBe(true);
  });
});
