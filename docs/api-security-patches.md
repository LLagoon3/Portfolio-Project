# API 보안 패치 (2026-12-31)

NestJS 10.4.22와 Express 4.22.1을 유지하고 운영 API의 취약한 직접·전이
의존성을 교체한다. 프런트엔드, 관리자 인증 코드, 운영 비밀 값, DB 엔진과 스키마는
변경하지 않는다. 루트 npm 워크스페이스 잠금 파일을 사용한다.

| 구성 요소 | 적용 버전 | 검증할 동작 |
| --- | --- | --- |
| body-parser | 1.20.9 | JSON·폼·압축 요청, 잘못된 요청 이후 프로세스 생존 |
| multer | 2.5.0 | 관리자 인증, 업로드 크기·형식 제한 |
| sharp | 0.35.6 | JPEG·PNG·WebP 입력, 프로필·썸네일·갤러리 리사이즈 |
| mysql2 | 3.27.0 | 조회, 관리자 저장, 연락처 폼 저장 |
| TypeORM | 0.3.31 | 기존 마이그레이션 탐색, 엔티티·관계 조회 및 저장 |
| file-type | 21.3.4 | Node 24의 동적 import와 파일 형식 판별 |
| lodash / js-yaml | 4.18.1 / 4.3.3 | 설정 로드, Swagger JSON·YAML 생성 |
| TypeORM의 glob / minimatch | 15.0.20 / 11.0.31 | 컴파일된 엔티티·마이그레이션 파일 탐색 |

NestJS와 Express가 일부 취약 버전을 정확히 지정하므로 `package.json`의
`overrides`로 해당 부모에만 보안 버전을 지정한다. TypeORM의 glob 역시
별도로 고정하며 Node 24에서 실제 DB 복사본을 사용해 파일 탐색과 초기화를
검증한다. NestJS·Express·TypeORM을 변경할 때 이 override를 다시 검토한다.

## DB 인증 호환성

mysql2의 새 버전은 TLS 없는 `caching_sha2_password` 전체 인증에서 서버의
공개키를 자동으로 가져오는 동작을 기본 차단한다. 운영 MySQL 컨테이너의
`/var/lib/mysql/public_key.pem`을 로컬에서 직접 읽고, 그 공개키를 base64로
인코딩해 `DB_SERVER_PUBLIC_KEY_BASE64`에 설정한다. API와 마이그레이션 CLI는
이를 `extra.serverPublicKey`로 전달한다. 자동 키 조회나 평문 인증을 허용하는
옵션은 켜지 않는다. 기존 관리자 비밀번호·JWT와 DB 사용자 비밀번호는 유지한다.

이 공개키는 비밀 키가 아니지만 신뢰 기준이므로 임의의 원격 서버에서 받아
설정하지 않는다. DB 복구·교체로 RSA 키를 재생성하는 경우 로컬 DB의 새 키를
확인해 이 값을 갱신해야 한다. DB 데이터 볼륨을 유지하는 일반 재시작에서는
저장된 서버 키가 유지된다. 검증 DB에는 검증 DB 자체의 공개키를 사용한다.

## 남는 경고

`@nestjs/core`의 GHSA-36xv-jgw5-4q75 중간 등급 경고는 남는다. 원인은 하나지만
운영 production 이미지의 npm 감사는 이를 참조하는 `@nestjs/core`,
`@nestjs/platform-express`, `@nestjs/swagger` 세 패키지의 경고로 집계한다. 사용자 입력을
SSE 메시지의 `type`·`id`에 연결하는 경우의 이벤트 주입 문제다. 현재 API는
`@Sse`, `SseStream`, `EventSource` 또는 해당 전송 경로를 사용하지 않는다.
이 경고를 제거하려면 NestJS 11.1.18 이상으로 전환해야 한다. 이번 패치는
사용 중인 공개 요청 처리·업로드·DB 연결 경로를 우선하며, 프레임워크와
Express의 주요 버전 전환은 별도의 호환성 작업으로 남긴다.

- [body-parser 공식 보안 안내](https://github.com/expressjs/body-parser/security/advisories/GHSA-27r3-jxmh-p828)
- [NestJS 공식 보안 안내](https://github.com/nestjs/nest/security/advisories/GHSA-36xv-jgw5-4q75)

## 운영 적용 원칙

실제 운영 API 이미지의 production 의존성을 다시 점검한다. 격리된 DB·업로드
복사본에서 홈페이지가 사용하는 API, 관리자 CRUD, 이미지 업로드와 로그인을
검증한 뒤 API 서비스만 교체한다. 운영 웹과 MySQL 컨테이너는 유지한다.
기존 JWT 키·관리자 비밀번호 해시·쿠키 형식·만료 시간·신뢰 프록시 설정을
유지하고, 교체 전 발급한 검증 세션이 교체 후에도 인증되는지 확인한다.
