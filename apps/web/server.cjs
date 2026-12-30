const { createServer } = require('node:http');

// Next 13의 rewrite 프록시는 실제 소켓 IP를 XFF 끝에 붙였지만 Next 16은
// 기존 XFF를 그대로 전달한다. 이 홉이 없으면 LAN 클라이언트가 XFF를 바꿔
// API의 IP별 로그인 제한을 우회할 수 있으므로 이전 체인을 보존한다.
// 어떤 홉을 신뢰할지는 기존 API의 ADMIN_LOGIN_TRUSTED_PROXIES가 결정한다.
function appendForwardedPeer(req) {
  const previous = req.headers['x-forwarded-for'];
  const chain = Array.isArray(previous) ? previous.join(',') : previous;
  const peer = req.socket.remoteAddress || 'unknown';
  req.headers['x-forwarded-for'] = chain ? `${chain},${peer}` : peer;
}

async function start() {
  const next = require('next');
  const port = Number(process.env.PORT || 7340);
  const hostname = '0.0.0.0';
  const app = next({ dev: false, hostname, port });
  const handle = app.getRequestHandler();
  await app.prepare();
  const server = createServer((req, res) => {
    appendForwardedPeer(req);
    handle(req, res);
  });
  server.on('error', (error) => {
    console.error('[web server]', error);
    process.exit(1);
  });
  server.listen(port, hostname, () => console.log(`Portfolio ready on port ${port}`));

  const shutdown = () => {
    server.close(() => app.close().then(() => process.exit(0)));
    setTimeout(() => process.exit(1), 8000).unref();
  };
  process.once('SIGTERM', shutdown);
  process.once('SIGINT', shutdown);
}

if (require.main === module) {
  start().catch((error) => {
    console.error('[web startup]', error);
    process.exit(1);
  });
}

module.exports = { appendForwardedPeer };
