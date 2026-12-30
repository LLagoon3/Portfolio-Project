# 관리자 로그인 요청 제한

`POST /api/auth/login`에만 IP당 1분 5회 제한을 적용한다. 초과 시 HTTP
429와 `Retry-After` 대기 시간(초)을 반환하고 1분 동안 로그인 시도를 차단한다.
일반 조회, `/api/auth/me`, 로그아웃, 로그인 후 관리 요청은 이 제한에 포함되지
않는다. 기존 JWT 서명 키, 쿠키 형식과 만료 시간은 변경하지 않는다.

## 실제 접속자 IP

API의 `ADMIN_LOGIN_TRUSTED_PROXIES`에 운영자가 관리하는 프록시 네트워크만
쉼표로 구분해 지정한다. 기본값은 빈 목록이다. 홈서버의 현재 Portfolio 전용
Docker 네트워크는 `172.22.0.0/16`이며, Next.js 웹 프록시와 홈서버 TCP 전달
게이트웨이가 이 네트워크를 사용한다.

접속자의 소켓 주소부터 `X-Forwarded-For`를 오른쪽으로 확인해 첫 신뢰하지
않는 주소에서 멈춘다. Next.js rewrite는 실제 연결 상대를 전달 체인에 추가한다.
LAN에서 직접 API를 호출하면 LAN 소켓 주소를 사용하며, 직접 접속자가 넣은
위조 헤더는 무시한다. IPv4-mapped IPv6 및 IPv6 표기 차이는 정규화한다.

VPS Caddy는 아래 두 운영 사이트 블록 모두에서 전달 헤더를 덮어써야 한다.

- `portfolio.llagoon.dev`, `portfolio-lee-lagoon.duckdns.org`
- `portfolio-api.llagoon.dev`, `api.portfolio-lee-lagoon.duckdns.org`

기본 접속자 주소는 Caddy의 실제 연결 상대 IP다. 상대가 공식 Cloudflare IP
대역이고, `CF-Connecting-IP`가 IP 형식이며, `CF-Worker` 요청이 아닌 경우에만
Cloudflare 접속자 IP를 사용한다. 그 결과로 `X-Forwarded-For`를 교체하고,
`X-Forwarded-Host`와 `X-Forwarded-Proto`도 Caddy가 정한 값으로 덮어쓴다.
전달 헤더를 지우지 않는 외부 프록시를 신뢰 목록에 추가하거나 모든 주소를
신뢰하도록 설정하면 IP 위조를 허용할 수 있다.

## 운영 특성

현재 API는 프로세스 하나이며 카운터는 해당 프로세스 메모리에 저장한다.
API 재시작 시 카운터는 초기화된다. 향후 API를 여러 인스턴스로 늘리는 경우
공유 저장소를 사용하는 ThrottlerStorage로 변경해야 한다. IP별 제한은 여러
공인 IP를 사용하는 공격 전체에 대한 계정 단위 차단을 의미하지 않는다.
