# Next.js 16 운영 호환성

- Next.js는 16.5.3으로 고정한다. Pages Router, React/React DOM 18.3.1,
  컴포넌트, 스타일, API 및 DB 스키마는 유지한다.
- Webpack 빌드 옵션을 명시하고, 제거된 `next lint` 대신 ESLint CLI를 사용한다.
  React Compiler는 사용하지 않는다. 기존 React 18의 effect/ref 코드를 유지하기
  위해 새 Compiler 전용 `set-state-in-effect`, `refs` 규칙만 비활성화한다.
- 이미지의 작은 해상도 목록과 최소 캐시 시간은 Next 13 설정을 명시적으로 유지한다.
- Docker의 JS 빌드 단계는 `BUILDPLATFORM`에서 실행한다. ARM 에뮬레이션에서
  개발 의존성의 native postinstall이 `Illegal instruction`으로 멈추는 것을 피한다.
  운영 runner의 `npm ci --omit=dev`는 대상 CPU에서 실행하므로 운영 native 모듈은
  각 대상에 맞게 설치된다. 현재 방식은 standalone 출력 대신 전체 운영 의존성을 사용한다.
- React 18은 Next 16에서 사용 가능하지만 deprecated 상태이며 Next 17 전환 전
  별도의 React 19 호환성 검증이 필요하다.

## 실제 IP와 로그인 제한

Next 13의 외부 rewrite는 소켓 IP를 `X-Forwarded-For` 마지막에 추가했다.
Next 16의 rewrite는 기존 헤더를 그대로 전달하므로 `next start`만 실행하면
LAN에서 위조한 XFF가 API까지 전달될 수 있다.

따라서 운영은 반드시 `npm run web:start`로 실행한다. `server.cjs`가 Next에
요청을 넘기기 전에 실제 소켓 IP를 XFF 마지막에 추가한다. API의 기존
`ADMIN_LOGIN_TRUSTED_PROXIES`가 오른쪽부터 신뢰 홉을 판별한다. VPS가 검증한
외부 IP는 유지되고, LAN 클라이언트가 주장하는 임의 IP는 제한 키가 되지 않는다.
Docker runner에도 이 시작 파일이 포함된다. Next 내부 파일을 수정하지 않는다.

## 적용 전 검증

1. 웹 lint·195개 테스트, API lint·build·143개 테스트, 운영 Docker 빌드.
2. 별도 MySQL/업로드 복사본에서 공개 페이지와 API, 문의 입력 검증,
   프로젝트 CRUD 및 multipart 업로드 검증. 실제 문의는 복사본에서 제거한다.
3. 구 버전이 발급한 쿠키로 새 버전의 `/api/auth/me`와 관리자 SSR에 접근한다.
4. API 신뢰 프록시 범위 밖의 별도 클라이언트 네트워크에서 XFF를 매번 바꿔도
   6번째 로그인이 429인지 확인한다. 차단 중 기존 로그인·공개 페이지는 정상이어야 한다.
5. 브라우저에서 데스크톱/모바일 배치, 테마, 메뉴, 검색·필터·정렬·목록 보기,
   상세·갤러리와 문의 필수 입력 검증을 확인한다.

## 운영 적용 및 복구

검증된 커밋의 CI 이미지로 웹 컨테이너만 교체한다. API/MySQL과 인증 키를
유지하고, 교체 전에 발급한 짧은 검증 세션의 전후 유효성을 확인한다.
기존 `WEB_IMAGE_TAG`와 환경 파일을 보관하며, 문제가 생기면 웹 이미지 태그만
되돌려 `docker compose up -d --no-deps web`으로 복구한다. DB 마이그레이션은 없다.

참고: [Next 16 업그레이드](https://nextjs.org/docs/pages/guides/upgrading/version-16),
[커스텀 서버](https://nextjs.org/docs/pages/guides/custom-server).

## 웹 의존성 보안 정리

- `@tailwindcss/typography` 0.5.19는 내부 파서를 6.0.10으로 고정하므로,
  루트 `overrides`에서 해당 플러그인의 `postcss-selector-parser`만 6.1.6으로
  지정한다. 플러그인 버전 변경 시 이 override도 다시 검토한다.
- 현재 페이지에서 참조하지 않는 이전 `clientsData.js` 템플릿과 웹의 `uuid`
  의존성을 제거한다. API의 UUID 의존성 및 데이터베이스 ID 체계는 유지한다.
- CI와 Docker는 루트 워크스페이스 잠금 파일을 사용한다. Next 13·UUID 8 정보가
  남아 있던 미사용 `apps/web/package-lock.json`은 제거한다.
- 검증 시 생성된 CSS를 변경 전과 비교하고, 최종 운영 이미지에서
  `npm audit --workspace=apps/web --omit=dev`를 확인한다.
- API의 TypeScript 빌드도 `BUILDPLATFORM`에서 수행해 멀티 아키텍처 빌드 중
  개발 의존성을 에뮬레이션으로 설치하는 지연을 줄인다. 운영 runner는 기존처럼
  대상 CPU에서 운영 의존성을 설치한다.
