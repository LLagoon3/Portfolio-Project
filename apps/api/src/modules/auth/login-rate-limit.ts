import { ConfigService } from '@nestjs/config';
import { ThrottlerModuleOptions } from '@nestjs/throttler';
import { Request } from 'express';
import ipaddr from 'ipaddr.js';
import proxyaddr from 'proxy-addr';

export function loginRateLimitOptions(config: ConfigService): ThrottlerModuleOptions {
  const proxies = (config.get<string>('ADMIN_LOGIN_TRUSTED_PROXIES') ?? '')
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean);
  const trust = proxyaddr.compile(proxies);

  return {
    throttlers: [{ limit: 5, ttl: 60_000, blockDuration: 60_000 }],
    errorMessage: '로그인 시도가 너무 많습니다. 잠시 후 다시 시도해 주세요.',
    getTracker: (request) => {
      const req = request as Request;
      const peer = req.socket.remoteAddress ?? 'unknown';
      try {
        // 신뢰한 서버 프록시만 오른쪽부터 확인한다. 클라이언트가 임의로
        // 넣은 X-Forwarded-For/CF-Connecting-IP 는 접속자 IP를 바꾸지 못한다.
        return ipaddr.process(proxyaddr(req, trust)).toString();
      } catch {
        // 잘못된 프록시 헤더는 새 제한 키로 사용하지 않고 실제 소켓 IP로 묶는다.
        return ipaddr.isValid(peer) ? ipaddr.process(peer).toString() : 'unknown';
      }
    },
  };
}
