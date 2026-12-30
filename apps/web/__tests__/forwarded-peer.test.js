const { appendForwardedPeer } = require('../server.cjs');

describe('Next rewrite의 실제 접속 홉 보존', () => {
  test.each(['192.168.0.20', '::ffff:192.168.0.20', '2001:db8::20'])(
    '위조 헤더 뒤에 실제 IPv4/IPv6 접속자 %s를 기록한다',
    (peer) => {
      const req = { headers: { 'x-forwarded-for': '203.0.113.99' }, socket: { remoteAddress: peer } };
      appendForwardedPeer(req);
      expect(req.headers['x-forwarded-for'].split(',').at(-1)).toBe(peer);
    },
  );

  it('헤더가 없으면 실제 소켓 주소를 사용한다', () => {
    const req = { headers: {}, socket: { remoteAddress: '192.168.0.20' } };
    appendForwardedPeer(req);
    expect(req.headers['x-forwarded-for']).toBe('192.168.0.20');
  });

  it('VPS가 정리한 접속자 IP와 신뢰 프록시 체인을 그대로 보존한다', () => {
    const req = { headers: { 'x-forwarded-for': '59.31.245.252' }, socket: { remoteAddress: '172.22.0.1' } };
    appendForwardedPeer(req);
    expect(req.headers['x-forwarded-for']).toBe('59.31.245.252,172.22.0.1');
  });

  it('주소가 없으면 임의 클라이언트 헤더를 마지막 홉으로 사용하지 않는다', () => {
    const req = { headers: { 'x-forwarded-for': ['203.0.113.1', '203.0.113.2'] }, socket: {} };
    appendForwardedPeer(req);
    expect(req.headers['x-forwarded-for']).toBe('203.0.113.1,203.0.113.2,unknown');
  });
});
