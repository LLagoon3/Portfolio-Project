import { ConfigService } from '@nestjs/config';
import { Request } from 'express';
import { loginRateLimitOptions } from './login-rate-limit';

function tracker(proxies = '') {
  const options = loginRateLimitOptions(new ConfigService({
    ADMIN_LOGIN_TRUSTED_PROXIES: proxies,
  }));
  if (Array.isArray(options) || !options.getTracker) throw new Error('Missing tracker');
  return (peer: string, headers: Record<string, string> = {}) =>
    options.getTracker!({ socket: { remoteAddress: peer }, headers } as Request, {} as never);
}

describe('관리자 로그인 접속자 IP', () => {
  it('기본 설정에서는 전달 헤더 대신 소켓 주소만 사용한다', () => {
    expect(tracker()('192.168.0.70', {
      'x-forwarded-for': '198.51.100.8',
      'cf-connecting-ip': '198.51.100.9',
    })).toBe('192.168.0.70');
  });

  it('신뢰한 홈서버 프록시의 전달 IP를 사용한다', () => {
    expect(tracker('172.22.0.0/16')('::ffff:172.22.0.1', {
      'x-forwarded-for': '198.51.100.8',
    })).toBe('198.51.100.8');
  });

  it('Next.js가 덧붙인 프록시 주소를 건너뛰고 첫 실제 접속자에서 멈춘다', () => {
    expect(tracker('172.22.0.0/16')('172.22.0.4', {
      'x-forwarded-for': '203.0.113.99, 198.51.100.8, 172.22.0.1',
    })).toBe('198.51.100.8');
  });

  it('LAN에서 Next.js를 거친 요청도 위조한 왼쪽 IP를 신뢰하지 않는다', () => {
    expect(tracker('172.22.0.0/16')('172.22.0.4', {
      'x-forwarded-for': '198.51.100.8, 192.168.0.70',
    })).toBe('192.168.0.70');
  });

  it('신뢰 범위 밖에서 직접 요청하면 헤더를 바꿔도 같은 IP를 사용한다', () => {
    expect(tracker('172.22.0.0/16')('192.168.0.70', {
      'x-forwarded-for': '198.51.100.8, 172.22.0.1',
    })).toBe('192.168.0.70');
  });

  it('IPv4-mapped 주소와 IPv4 주소를 같은 제한 키로 정규화한다', () => {
    expect(tracker()('::ffff:192.168.0.70')).toBe(tracker()('192.168.0.70'));
  });

  it('같은 IPv6 주소의 다른 표기를 같은 제한 키로 정규화한다', () => {
    expect(tracker()('2001:db8:0:0:0:0:0:8')).toBe(tracker()('2001:db8::8'));
  });

  it('잘못된 전달 주소는 소켓 IP로 묶는다', () => {
    expect(tracker('172.22.0.0/16')('172.22.0.1', {
      'x-forwarded-for': 'invalid-address',
    })).toBe('172.22.0.1');
  });

  it('잘못된 신뢰 프록시 설정은 기동 시 거부한다', () => {
    expect(() => tracker('not-a-subnet')).toThrow();
  });
});
