# Changelog

## [0.3.0](https://github.com/LLagoon3/Portfolio-Project/compare/portfolio-project-v0.2.0...portfolio-project-v0.3.0) (2026-12-30)


### Features

* **portfolio:** add POP monitoring visuals ([0105007](https://github.com/LLagoon3/Portfolio-Project/commit/01050076edcb9303aaf266d00f807b8c22a66d5e))
* 제조 공정 POP 모니터링 프로젝트 추가 ([d9885bf](https://github.com/LLagoon3/Portfolio-Project/commit/d9885bf52fa3f59aa1dd66a31b5fbc24a1ddbf63))


### Bug Fixes

* **api:** 보안 의존성 패치와 MySQL 공개키 고정 인증 적용 ([499bb70](https://github.com/LLagoon3/Portfolio-Project/commit/499bb7027622e97f5c05f57df539b62a2c3bf995))
* **api:** 실제 IP 기준으로 관리자 로그인 요청 제한 ([2ff90ec](https://github.com/LLagoon3/Portfolio-Project/commit/2ff90ec84c1fcb06b825981ee647ac6c60c4d65a))
* stop publishing production MySQL host port ([#163](https://github.com/LLagoon3/Portfolio-Project/issues/163)) ([4cd8164](https://github.com/LLagoon3/Portfolio-Project/commit/4cd8164d3f11546a02a32365e68be08d6bef71b4))
* **web:** BoldContactHero lineHeight 1.0 → 1.2 복원 (Codex P2) ([3f70b7a](https://github.com/LLagoon3/Portfolio-Project/commit/3f70b7a562f031fb9d7a57795af019e290012954))
* **web:** CSS 파서 보안 패치와 미사용 UUID 의존성 정리 ([9ec3355](https://github.com/LLagoon3/Portfolio-Project/commit/9ec3355bde1cf1802bd043651d4802066285efc8))
* **web:** CTA italic baseline + 카드 화살표 흰 썸네일 대비 ([523bc76](https://github.com/LLagoon3/Portfolio-Project/commit/523bc7616a7fc088e6f43a49e55fb2a3cf6c69c2)), closes [#70](https://github.com/LLagoon3/Portfolio-Project/issues/70)
* **web:** Home Hero status 카피 + CTA 라벨 개선 ([0b88104](https://github.com/LLagoon3/Portfolio-Project/commit/0b88104c635cc839336cdda96420c859cb99b8d0)), closes [#146](https://github.com/LLagoon3/Portfolio-Project/issues/146) [#70](https://github.com/LLagoon3/Portfolio-Project/issues/70)
* **web:** Next.js 16 업데이트와 기존 로그인·실제 IP 처리 유지 ([13231b2](https://github.com/LLagoon3/Portfolio-Project/commit/13231b23d697778c574a815304bee0570c709f55))
* **web:** Projects 페이지 — Marquee + CTA 버튼 카피 누락 추가 ([6723c7f](https://github.com/LLagoon3/Portfolio-Project/commit/6723c7f82dbbf8515972e79a891d763d17691ff9))
* **web:** Projects 페이지 카피 다듬기 (Hero / Marquee / CTA) ([09981d2](https://github.com/LLagoon3/Portfolio-Project/commit/09981d2daadbeff40964b77c62efedb0042da4d1)), closes [#148](https://github.com/LLagoon3/Portfolio-Project/issues/148) [#70](https://github.com/LLagoon3/Portfolio-Project/issues/70)
* **web:** Reveal amount 0.6 → 0.3 (긴 sticky 컨테이너 트리거 안 되는 문제) ([0cbd9a3](https://github.com/LLagoon3/Portfolio-Project/commit/0cbd9a32e16ab56d92b6e749ac5b294eecf51dd9)), closes [#70](https://github.com/LLagoon3/Portfolio-Project/issues/70)
* **web:** Reveal duration 1.2→1.8s, amount 0.4→0.6 추가 조정 ([ea27d8e](https://github.com/LLagoon3/Portfolio-Project/commit/ea27d8e9ba99531e6bf15dc409d93ad22492e4e1)), closes [#70](https://github.com/LLagoon3/Portfolio-Project/issues/70)
* **web:** Reveal primitive duration 0.9 → 1.2s (스크롤 진입 fade-in 속도 완화) ([39073fc](https://github.com/LLagoon3/Portfolio-Project/commit/39073fcfc24ccc06e3797cff8f7ffec16b56409e)), closes [#70](https://github.com/LLagoon3/Portfolio-Project/issues/70)
* **web:** Reveal whileInView amount 기본값 0.15 → 0.4 (트리거 시점 늦춤) ([3c313a2](https://github.com/LLagoon3/Portfolio-Project/commit/3c313a253626657aa60af4361fb9fb59eb5a12d3)), closes [#70](https://github.com/LLagoon3/Portfolio-Project/issues/70)
* **web:** Safari 호환성 — italic accent padding 증대 + CursorDot transform 최적화 ([ff42c40](https://github.com/LLagoon3/Portfolio-Project/commit/ff42c40dd5e8b0f31d22db1bbb88a0451714a2be))
* **web:** WordReveal — 모든 accent 에 paddingRight 유지 + accent 연속 시 sep 제거 ([2b2c8c1](https://github.com/LLagoon3/Portfolio-Project/commit/2b2c8c19c59d295105dd258b5e05b392126f0169)), closes [#70](https://github.com/LLagoon3/Portfolio-Project/issues/70)
* **web:** WordReveal accent inner motion.span 에도 padding 적용 (Safari italic) ([5efab4e](https://github.com/LLagoon3/Portfolio-Project/commit/5efab4e725b5a5f9a55312a6228126715b03967b))
* **web:** WordReveal accent paddingRight 0.5em → 0.35em (단어 간격 더 줄임) ([940e041](https://github.com/LLagoon3/Portfolio-Project/commit/940e0418ea22f64073537c1a9380bc29ef84aa3c))
* **web:** WordReveal accent paddingRight 를 'accent run 마지막' 에만 적용 ([eb0e04b](https://github.com/LLagoon3/Portfolio-Project/commit/eb0e04b48b633abc4530b19965e6e6d062caa9b4)), closes [#70](https://github.com/LLagoon3/Portfolio-Project/issues/70)
* **web:** WordReveal inner motion.span padding 제거 — outer 만 0.5em (간격 정상화) ([cf316dc](https://github.com/LLagoon3/Portfolio-Project/commit/cf316dcc2f0926bd91c9a927619d7ea6bb9bfd89)), closes [#70](https://github.com/LLagoon3/Portfolio-Project/issues/70)
* **web:** WordReveal italic accent paddingRight/Bottom + ContactHero lineHeight 추가 보강 ([0529d2d](https://github.com/LLagoon3/Portfolio-Project/commit/0529d2dc4c5a01ba11669ed97dd9d5aa16eed94d)), closes [#143](https://github.com/LLagoon3/Portfolio-Project/issues/143) [#70](https://github.com/LLagoon3/Portfolio-Project/issues/70)
* **web:** WordReveal sep 항상 유지 + paddingRight 0.35→0.2em (Codex P2 [#144](https://github.com/LLagoon3/Portfolio-Project/issues/144)) ([93863f7](https://github.com/LLagoon3/Portfolio-Project/commit/93863f7afb711fe79a2ab4975c087a07965604d8))
* **web:** WordReveal slide-up + overflow-hidden 폐기, opacity 페이드로 교체 ([c383331](https://github.com/LLagoon3/Portfolio-Project/commit/c3833312bd0e7854028496730ac673f7f1493a8f)), closes [#143](https://github.com/LLagoon3/Portfolio-Project/issues/143) [#70](https://github.com/LLagoon3/Portfolio-Project/issues/70)
* **web:** WordReveal 애니메이션 종료 후 overflow-hidden 해제 (SPA 라우터 잘림) ([c56fa07](https://github.com/LLagoon3/Portfolio-Project/commit/c56fa0793ad159499af48611b1fa1b21fc8ba84c))
* **web:** WordReveal 의 sep 공백 제거 — SSR whitespace 와 이중으로 누적되던 문제 ([414ed0a](https://github.com/LLagoon3/Portfolio-Project/commit/414ed0ab5333b8cc8bb6547c3b2d6de416bc5976)), closes [#70](https://github.com/LLagoon3/Portfolio-Project/issues/70)
* **web:** 다중 아키텍처 빌드의 에뮬레이터 중단 방지 ([431b4ef](https://github.com/LLagoon3/Portfolio-Project/commit/431b4ef9065ade18ba56362472fc83d1d5b07652))
* **web:** 메인 HomeProjects 의 total/카테고리 카운트는 전체 기준, grid 만 limit ([9e827fa](https://github.com/LLagoon3/Portfolio-Project/commit/9e827fa9301af7a6402bed777cce68cdf0fc24b1)), closes [#70](https://github.com/LLagoon3/Portfolio-Project/issues/70)


### Reverts

* **web:** WordReveal sep 공백 복원 ([2154874](https://github.com/LLagoon3/Portfolio-Project/commit/21548749627f46c02d5a333395ea6e4ce16f70da)), closes [#70](https://github.com/LLagoon3/Portfolio-Project/issues/70)
* **web:** WordReveal slide-up + overflow-hidden 복원, toggle 만 onAnimationComplete 로 ([958724a](https://github.com/LLagoon3/Portfolio-Project/commit/958724ade44897667ff8319281a1f97f73b0c564))

## [0.2.0](https://github.com/LLagoon3/Portfolio-Project/compare/portfolio-project-v0.1.4...portfolio-project-v0.2.0) (2026-05-27)


### Features

* **api:** About DTO·service 가 신규 필드 처리 ([a082578](https://github.com/LLagoon3/Portfolio-Project/commit/a082578c433f57d89efaef81fa7c0d4fb620c14d))
* **api:** About stacks 형상 마이그레이션 (flat string[] → 그룹 {title,techs[]}[]) ([db2cd05](https://github.com/LLagoon3/Portfolio-Project/commit/db2cd05c4016d5e084d36e2cdde87636c3812300))
* **api:** About 에 socials / faqs OneToMany entity + migration + DTO + mapper ([b75d062](https://github.com/LLagoon3/Portfolio-Project/commit/b75d062b0a8685141ac2fdfaa009c74aa28fed43))
* **api:** About 엔티티 확장 (availability/stacks/Stat/Principle/Journey) + migration ([3836841](https://github.com/LLagoon3/Portfolio-Project/commit/383684191c189cbe0f8f36598215d63065231bf2))
* **api:** AboutProfile.stacks 형상 string[] → 그룹 {title,techs[]}[] 변경 ([9305ac1](https://github.com/LLagoon3/Portfolio-Project/commit/9305ac1a2132601ba7fb9696ad5cb2e153716211))
* **api:** Contact submission 에 topic 필드 추가 + subject nullable 변경 + migration ([8d02bc8](https://github.com/LLagoon3/Portfolio-Project/commit/8d02bc867166bdcfef1bc6406b0d5068b1df3220))
* **api:** Project Phase 2 (heroSubtitle/heroAccentWord/Stat/Quote) entity + migration + DTO + mapper ([057fe6a](https://github.com/LLagoon3/Portfolio-Project/commit/057fe6a3cc24c21807c228b064023f323986e06e))
* **api:** PROJECT 에 hero_role / hero_client 컬럼 + companyInfo 백필 ([5a1f665](https://github.com/LLagoon3/Portfolio-Project/commit/5a1f66575d187989cc639a9fe44c6f44ddd566ce))
* **api:** Project 에 ProjectLink OneToMany entity + migration + DTO + mapper ([2bbdf1c](https://github.com/LLagoon3/Portfolio-Project/commit/2bbdf1c851912a0ac0b2230e705353ce0af66993))
* **api:** ProjectDetail 에 kind / title 컬럼 + migration + DTO + mapper ([ca1c11b](https://github.com/LLagoon3/Portfolio-Project/commit/ca1c11b8e0c841fba1ba9fff9b1b079e753cf772))
* **api:** Projects list 응답 DTO 에 headerPublishDate 노출 ([a168be4](https://github.com/LLagoon3/Portfolio-Project/commit/a168be4e306b72cc2b92f242d39b930fa2e5c337))
* **web:** About Bold 섹션 컴포넌트 7개 신규 ([ab04e32](https://github.com/LLagoon3/Portfolio-Project/commit/ab04e329a41b8e8caf305229306d0e7857a1f826))
* **web:** About 페이지 BoldLayout 채택과 7개 섹션 렌더 ([0db86df](https://github.com/LLagoon3/Portfolio-Project/commit/0db86df5083b833be60a910500eb94b90894f219))
* **web:** About 페이지의 5개 영역을 API 데이터로 동적화 ([febbc91](https://github.com/LLagoon3/Portfolio-Project/commit/febbc91f2ce3099c44d4bdc8b074a8792b14299f))
* **web:** AboutBrands 그룹별 pill-chip 노출 (Project Stack 패턴 차용) ([7b0dbcf](https://github.com/LLagoon3/Portfolio-Project/commit/7b0dbcf84d8ca58841b601b72152925b69b423cc))
* **web:** admin About 폼 Tech Stack 그룹 에디터로 변경 ([7404673](https://github.com/LLagoon3/Portfolio-Project/commit/7404673a06f78d4e79104e3a8e3eda39633dce66))
* **web:** admin About 폼에 Socials / FAQ DynamicList 입력 2 섹션 ([cb5f425](https://github.com/LLagoon3/Portfolio-Project/commit/cb5f4254ce253ad755922efaf194ee0b98f73482))
* **web:** admin About 폼에 신규 5개 섹션 입력 추가 ([88683ee](https://github.com/LLagoon3/Portfolio-Project/commit/88683ee0f17a9f2595d35f54d760a3b6472c7593))
* **web:** admin Bold Hero 섹션에 Role / Client 입력 + 키워드 매칭 제거 ([0c9a52a](https://github.com/LLagoon3/Portfolio-Project/commit/0c9a52a7c003e97defd7349967765bb6b475fab0)), closes [#125](https://github.com/LLagoon3/Portfolio-Project/issues/125) [#70](https://github.com/LLagoon3/Portfolio-Project/issues/70)
* **web:** admin Contact Inbox 에 topic 컬럼 노출 + subject nullable 대응 ([88e7386](https://github.com/LLagoon3/Portfolio-Project/commit/88e73866fd8bfed7bae97180c024c1be1c1a0e10))
* **web:** admin Project 폼에 Phase 2 필드 4종 입력 (Hero subtitle/accent + Quote + Impact stats) ([45969cb](https://github.com/LLagoon3/Portfolio-Project/commit/45969cb7dd58ce7c901bcc1a6e292c848f37bce1))
* **web:** admin ProjectForm Challenge 단락에 kind / title 입력 ([9b35bbd](https://github.com/LLagoon3/Portfolio-Project/commit/9b35bbd08e8ff6b2b4bcef3cac3a8fe35ff23999))
* **web:** admin ProjectForm 에 Links DynamicList 입력 (최대 10) ([b656169](https://github.com/LLagoon3/Portfolio-Project/commit/b65616949e942598a49153a811b57c94b4773bb2))
* **web:** BoldHeader 테마 토글 아이콘 회전 + scroll-adaptive backdrop ([a7d6577](https://github.com/LLagoon3/Portfolio-Project/commit/a7d657739c1c69409f669e6879d969bc286e26d8))
* **web:** BoldLayout 과 공통 primitives 도입 ([9aeb1cc](https://github.com/LLagoon3/Portfolio-Project/commit/9aeb1ccf2de1daa6205fa8f0ad733458ad4132b1))
* **web:** BoldLayout 과 공통 primitives 도입 ([7139152](https://github.com/LLagoon3/Portfolio-Project/commit/71391526ba3ac24271c33b7fc735384883b4a33f))
* **web:** Contact Bold 4개 섹션 컴포넌트 신규 ([24628b6](https://github.com/LLagoon3/Portfolio-Project/commit/24628b6de57baf48b402262eb1d55bb27f3a7f2e))
* **web:** Contact 이메일 클릭 시 클립보드 복사 + 토스트 알림 ([59f6f30](https://github.com/LLagoon3/Portfolio-Project/commit/59f6f301fca41372c49aaa7c100f47690eb497be))
* **web:** Contact 페이지 BoldLayout 채택 + Bold 4개 섹션 렌더 ([318e50a](https://github.com/LLagoon3/Portfolio-Project/commit/318e50ad95f1e91d9f7efa7121ac5c1b65930599))
* **web:** Contact 페이지에 socials 동적 + FAQ 섹션 노출 ([7b676c8](https://github.com/LLagoon3/Portfolio-Project/commit/7b676c8813b065f707993c6063701fb7c7367fc5))
* **web:** Home 페이지 Bold 리디자인 적용 ([a51bd23](https://github.com/LLagoon3/Portfolio-Project/commit/a51bd231663dc7f9c15dd3b71f4e4cdc37d103a1)), closes [#71](https://github.com/LLagoon3/Portfolio-Project/issues/71) [#70](https://github.com/LLagoon3/Portfolio-Project/issues/70)
* **web:** Home 페이지 Bold 리디자인 적용 ([298f63c](https://github.com/LLagoon3/Portfolio-Project/commit/298f63cbdb8727a3ca2d23393e282273d87d9b41)), closes [#71](https://github.com/LLagoon3/Portfolio-Project/issues/71) [#70](https://github.com/LLagoon3/Portfolio-Project/issues/70)
* **web:** PillButton arrow micro hover + ProjectCard image blur placeholder ([d95f6cc](https://github.com/LLagoon3/Portfolio-Project/commit/d95f6cc68806fa36e87dd9af1268b3d2c1a1ab46))
* **web:** Project Detail Bold 7개 섹션 컴포넌트 신규 ([ec0cbbd](https://github.com/LLagoon3/Portfolio-Project/commit/ec0cbbded72c8ddeabeb26066bd911d177564cf2))
* **web:** Project Detail Bold UI 에 Phase 2 노출 (Hero subtitle/accent + Impact + Quote) ([a630472](https://github.com/LLagoon3/Portfolio-Project/commit/a6304729309cf893b9eaac056c7aea2921f5f896))
* **web:** Project Detail Hero meta strip 아래 Links Direct 노출 ([68c953e](https://github.com/LLagoon3/Portfolio-Project/commit/68c953e9acc189dae4d8b001da881f7991b7c717))
* **web:** Project Detail Process 가 admin 명시 kind / title 우선 사용 ([ffb2998](https://github.com/LLagoon3/Portfolio-Project/commit/ffb299812540c6144d0917064558b57e0ad84919))
* **web:** Project Detail 페이지 BoldLayout 채택 + 식 폴백 파싱 ([3352fd5](https://github.com/LLagoon3/Portfolio-Project/commit/3352fd5c9701b235d5f602735aacb81ef8d930b6))
* **web:** Projects Bold 6개 섹션 컴포넌트 신규 ([1105579](https://github.com/LLagoon3/Portfolio-Project/commit/1105579083df8aa92c57ad7227fdec0956cfeab5))
* **web:** Projects 페이지 BoldLayout 채택 + filter/sort/view 상태 + 결과 카운트 ([7a612bb](https://github.com/LLagoon3/Portfolio-Project/commit/7a612bb34ec157feb84c967b58b1a06e07cbe30a))


### Bug Fixes

* **api:** admin-projects buildProject 의 trim 중복 제거 (DTO transform 신뢰) ([ee3022c](https://github.com/LLagoon3/Portfolio-Project/commit/ee3022cc012dc35440077acf6b814d4bbdc69f77)), closes [#129](https://github.com/LLagoon3/Portfolio-Project/issues/129) [#70](https://github.com/LLagoon3/Portfolio-Project/issues/70)
* **api:** hero_role/client backfill SQL 에 LEFT(..., 100) 명시 truncate ([8498a18](https://github.com/LLagoon3/Portfolio-Project/commit/8498a18ab0f9b2f4563e26ad7a9565a37c82a69d))
* **api:** thumbnail 업로드 preset 16:9 → 4:5 (카드 프레임 정렬) ([8f4573d](https://github.com/LLagoon3/Portfolio-Project/commit/8f4573d2e514e29499ef9c1a1210a7fd9be2838f)), closes [#119](https://github.com/LLagoon3/Portfolio-Project/issues/119) [#70](https://github.com/LLagoon3/Portfolio-Project/issues/70)
* **api:** TypeOrmModule.forRootAsync 가 migrations·migrationsRun 옵션을 인식하지 못하던 부작용 ([080b098](https://github.com/LLagoon3/Portfolio-Project/commit/080b098d846e4517602aa3c20b0e9bd3b9fe0b9e))
* **ci:** workflow_run 트리거의 actions/checkout 이 main 의 옛 스크립트를 가져오던 부작용 해결 ([6677fd1](https://github.com/LLagoon3/Portfolio-Project/commit/6677fd1c41a904c6af68a62764605ccff566d498)), closes [#75](https://github.com/LLagoon3/Portfolio-Project/issues/75)
* Codex round 2 — public stats/quote 로드 누락 + Hero accent 중간 단어 split ([2c6f265](https://github.com/LLagoon3/Portfolio-Project/commit/2c6f2655a73448a0dbc4708367cdbda560cfb3b6))
* **repo:** deploy.sh 가 docker-compose 의 service-level env_file 디렉티브를 찾지 못하던 부작용 해결 ([54ebf2b](https://github.com/LLagoon3/Portfolio-Project/commit/54ebf2bcfa5cc3d76b73d5a4fac299e6ea437aee)), closes [#81](https://github.com/LLagoon3/Portfolio-Project/issues/81) [#75](https://github.com/LLagoon3/Portfolio-Project/issues/75)
* **repo:** deploy.sh 가 호스트 작업 디렉토리를 reset 하던 부작용 해결 ([a26b779](https://github.com/LLagoon3/Portfolio-Project/commit/a26b7799684e8d28203615ce0a2c13746385c0e3))
* **web:** About Hero grid 균형 보정 (heading 9/3 + items-center + 폰트 cap 5rem) ([cc89c0d](https://github.com/LLagoon3/Portfolio-Project/commit/cc89c0df4bd0d1b7bd429b2733c7cd2b989f1c20))
* **web:** About Hero heading 폰트 xl(1280+) cap 5.5rem 로 수평 공백 축소 ([00cb155](https://github.com/LLagoon3/Portfolio-Project/commit/00cb155913c516feec6961bbab487b1a2c5b3b39))
* **web:** About Hero side-by-side 복귀 + lineHeight 1.55 로 gap 최소화 ([3d71efe](https://github.com/LLagoon3/Portfolio-Project/commit/3d71efe6e73738ac17bd3bc7b47b37f1b4a1ed6d))
* **web:** About Hero tagline 을 heading 같은 col-span-8 안으로 이동 (gap 최소화) ([c8c9977](https://github.com/LLagoon3/Portfolio-Project/commit/c8c99776f2aadec4617ec19ed7f5700ed7beca5b))
* **web:** About Hero 동적 폰트로 자모 단위 줄바꿈 차단 + Brands·CTA 카피 보강 ([b159c44](https://github.com/LLagoon3/Portfolio-Project/commit/b159c447f9187dfe92def45442f9680beac7167e))
* **web:** About Hero 레이아웃 재구성 (heading full-width + portrait 아래 row) ([d3c0b31](https://github.com/LLagoon3/Portfolio-Project/commit/d3c0b3129f2dd6109cbc7442367961553f51b169))
* **web:** About Hero 인사말 변경과 줄간격 보강 ([a6808a3](https://github.com/LLagoon3/Portfolio-Project/commit/a6808a3d51225d9127fb2c364f837ec140776e85))
* **web:** About JOURNEY '과정' / IN NUMBERS '수치로' accent + WordReveal 잘림 추가 보강 ([db1d74a](https://github.com/LLagoon3/Portfolio-Project/commit/db1d74aa15d6b5f60ecc8def17125298b3e09e47))
* **web:** About JOURNEY '문제를' accent 적용 + Tech Stack '문제를' 원복 ([fe18ca6](https://github.com/LLagoon3/Portfolio-Project/commit/fe18ca651f1b31a6cfe1b7b49f07f2bb0817f729))
* **web:** About strip 레이아웃 재구성과 italic 겹침 + 본문 자동 줄바꿈 ([a1efb9f](https://github.com/LLagoon3/Portfolio-Project/commit/a1efb9fb00cb1838a688f1683d588afa6d951feb))
* **web:** AboutCounters 가 단위 섞인 stat value 를 plain 으로 노출 ([4c5f98e](https://github.com/LLagoon3/Portfolio-Project/commit/4c5f98e82c649e59d62a52bb8555d143d302940a))
* **web:** admin Project edit Phase 2 데이터 유실 + DynamicList maxLength 미적용 ([7d184b6](https://github.com/LLagoon3/Portfolio-Project/commit/7d184b6be5359ec97c9eac998aaf23ea1ed92cbd))
* **web:** admin Project edit 폼에 heroRole / heroClient / Links / detail.kind/title 적재 ([8dda90b](https://github.com/LLagoon3/Portfolio-Project/commit/8dda90b83d11135429c175375ba443bd101bbaf7))
* **web:** Bold 리디자인 리뷰 반영 (테마 동기화 + reduced-motion) ([2dc84d5](https://github.com/LLagoon3/Portfolio-Project/commit/2dc84d531bc69ce7d98dc33092744633ce5bfb87))
* **web:** Bold 리디자인 리뷰 반영 (테마 동기화 + reduced-motion) ([f6ad935](https://github.com/LLagoon3/Portfolio-Project/commit/f6ad9350738e23c2efa18117a210c5489b40c4fe))
* **web:** BoldHeader 로고 자산 교체와 라이트모드 nav 가독성 보강 ([01f4d21](https://github.com/LLagoon3/Portfolio-Project/commit/01f4d21f2512fa36266865cecef56206ac296078))
* **web:** BoldHeader/useCursorDot 의 글로벌 side-effect cleanup 보강 ([277fdfd](https://github.com/LLagoon3/Portfolio-Project/commit/277fdfdcecd16f20c63bb1079d88b5800303bdf9))
* **web:** BoldHeader/useCursorDot 의 글로벌 side-effect cleanup 보강 ([0fb0b9e](https://github.com/LLagoon3/Portfolio-Project/commit/0fb0b9ebb3a9d8d3b20bc645d350eb9dbb89ddac))
* **web:** Contact Bold 구분선 중복/누락 + Toast 줄바꿈 지원 ([67af248](https://github.com/LLagoon3/Portfolio-Project/commit/67af248717a22253e33c158b0441d7d19f4b6e27)), closes [#93](https://github.com/LLagoon3/Portfolio-Project/issues/93)
* **web:** Contact CTA 이메일 동적 폰트의 폭 비율과 안전 마진 보정 ([becf6dc](https://github.com/LLagoon3/Portfolio-Project/commit/becf6dc4d5b85e4782d624f444e8e037a862769b))
* **web:** Contact 본문 줄바꿈·이메일 동적 폰트 + Footer 구분자 점 ([3613bab](https://github.com/LLagoon3/Portfolio-Project/commit/3613bab2faada80074c57b2b083417251cade890))
* **web:** ContactCTA 의 본문/메타 reveal 트리거와 이메일 모바일 줄바꿈 해결 ([395074a](https://github.com/LLagoon3/Portfolio-Project/commit/395074a1ade50bf48cb563de0222fb18dee2e169))
* **web:** Eyebrow 분리 wrap + 페이지 전체 한국어 keep-all 적용 ([47f2d00](https://github.com/LLagoon3/Portfolio-Project/commit/47f2d0077d411568f9159ee86b411b7784149b8e))
* **web:** FormInput required 옵션화 + Bold Hero 4 필드 required=false ([6fff241](https://github.com/LLagoon3/Portfolio-Project/commit/6fff2417ff8acbfead02becb1c33570a3199136b))
* **web:** Home About strip 의 bio 마크다운 헤더 라인 노출 제거 ([11d4752](https://github.com/LLagoon3/Portfolio-Project/commit/11d47523452f4d00c14f45958b38b969a15ac26a))
* **web:** Home 시각 디테일 — Hero italic clipping / Marquee 구분자 / Work 카피 / About 헤드라인 ([e8da4cf](https://github.com/LLagoon3/Portfolio-Project/commit/e8da4cf4d49eb18e9adf61138e00be7b295e5d0e))
* **web:** Home 페이지 카피와 보조 메타를 라군 실제 정보로 교체 ([bf64a4f](https://github.com/LLagoon3/Portfolio-Project/commit/bf64a4ff344bd4f828e2bd3d40d8847ad20b9db2)), closes [#79](https://github.com/LLagoon3/Portfolio-Project/issues/79) [#70](https://github.com/LLagoon3/Portfolio-Project/issues/70)
* **web:** Impact/About stat 값 lineHeight 1 → 1.15 ('%' 등 글리프 하단 잘림) ([e95ceff](https://github.com/LLagoon3/Portfolio-Project/commit/e95ceff3a64b949972b6437d95d1a7e75533e203)), closes [#70](https://github.com/LLagoon3/Portfolio-Project/issues/70)
* **web:** Project Detail Hero breadcrumb 모바일 줄바꿈 보완 ([4b752a9](https://github.com/LLagoon3/Portfolio-Project/commit/4b752a9d2bed0e8d4ced789424d053ea2da0f9d0))
* **web:** Project Detail Hero italic accent 글자 잘림 보강 ([8f8e18d](https://github.com/LLagoon3/Portfolio-Project/commit/8f8e18d8f2c913caf60994759b6fc6bfb4132428))
* **web:** Project Detail Hero subtitle 페이지 미렌더 (Overview 와 중복 회피) ([3f00272](https://github.com/LLagoon3/Portfolio-Project/commit/3f00272752b4eefbc3b052204b69d4fe26794de6))
* **web:** Project Detail SideNav 침범 + Gallery skip 문제 해결 ([8f00a2b](https://github.com/LLagoon3/Portfolio-Project/commit/8f00a2bbf7ea5f01129bcb3c3329251dd1c146c4))
* **web:** Project Detail SideNav 클릭 active 추적 보강 ([90ccd69](https://github.com/LLagoon3/Portfolio-Project/commit/90ccd69d50c021f1bcd616f52e02b8a0fc34bfdc))
* **web:** SideNav 마지막 짧은 섹션 + Contact Hero italic 잘림 보강 ([65b8162](https://github.com/LLagoon3/Portfolio-Project/commit/65b816285d3ab51bc4208269206830ce3611ecf7)), closes [#121](https://github.com/LLagoon3/Portfolio-Project/issues/121) [#70](https://github.com/LLagoon3/Portfolio-Project/issues/70)
* **web:** SideNav 클릭 후 smooth scroll 중 handleScroll lock 으로 race 차단 ([1cbda02](https://github.com/LLagoon3/Portfolio-Project/commit/1cbda020eb3d9b17b7fc71ee13147a5923f2fff7))
* **web:** StatCounter '75%' / '10x' 등 숫자+단위 값도 카운트업 ([04b0167](https://github.com/LLagoon3/Portfolio-Project/commit/04b0167cb54b597184f4d0f8f257f8e669020497)), closes [#70](https://github.com/LLagoon3/Portfolio-Project/issues/70)
* **web:** StatCounter duration 1.5s → 2.5s (종반 감속 가시화) ([b59aab3](https://github.com/LLagoon3/Portfolio-Project/commit/b59aab3a25233230638faa43b0635a37683dbadb)), closes [#70](https://github.com/LLagoon3/Portfolio-Project/issues/70)
* **web:** WordReveal 이 페이지 라우팅 후 trigger 안 되던 버그 해결 ([2047313](https://github.com/LLagoon3/Portfolio-Project/commit/20473139b849dd8fdf3c0b11835d3f2eb3c4a769))
* **web:** 사이트 파비콘과 헤더 로고 이미지 복구 ([6f8a7db](https://github.com/LLagoon3/Portfolio-Project/commit/6f8a7db3a3c64faff605009817e8f7ed908e75bf)), closes [#67](https://github.com/LLagoon3/Portfolio-Project/issues/67)
* **web:** 이력서 링크를 Notion 페이지로 교체 ([ad7ba70](https://github.com/LLagoon3/Portfolio-Project/commit/ad7ba70a1ae1748fffd14a02510628df7bf05e1b)), closes [#67](https://github.com/LLagoon3/Portfolio-Project/issues/67)
* **web:** 한국어 본문이 단어 중간이 아닌 단어 경계에서 줄바꿈되도록 처리 ([1616352](https://github.com/LLagoon3/Portfolio-Project/commit/16163527077ba9b81ddcfac7773f3d41f9e43b62))

## [0.1.4](https://github.com/LLagoon3/Portfolio-Project/compare/portfolio-project-v0.1.3...portfolio-project-v0.1.4) (2026-05-21)


### Bug Fixes

* **repo:** dev api 가 prod default 네트워크 대신 mysql 전용 좁은 네트워크 사용 ([57d72e3](https://github.com/LLagoon3/Portfolio-Project/commit/57d72e35daf5ef1a1b70d274ea73c8c5f0f35eff)), closes [#65](https://github.com/LLagoon3/Portfolio-Project/issues/65)
* **repo:** dev api 가 prod mysql 컨테이너에 직접 접근하도록 네트워크 join ([1ac168e](https://github.com/LLagoon3/Portfolio-Project/commit/1ac168e9c7221990633cf84e81cb375807ea51e0)), closes [#65](https://github.com/LLagoon3/Portfolio-Project/issues/65)
* **repo:** dev compose overlay 가 .env.dev 만 로드하도록 env_file override ([62aabc8](https://github.com/LLagoon3/Portfolio-Project/commit/62aabc87a131775bf1af08b043475969f0fb3a3a)), closes [#63](https://github.com/LLagoon3/Portfolio-Project/issues/63)
* **repo:** 배포 시 mysql 컨테이너 재기동 회피 ([5516bf5](https://github.com/LLagoon3/Portfolio-Project/commit/5516bf59d352bdef6a6f7b996acf51e95bfaea50)), closes [#60](https://github.com/LLagoon3/Portfolio-Project/issues/60)

## [0.1.3](https://github.com/LLagoon3/Portfolio-Project/compare/portfolio-project-v0.1.2...portfolio-project-v0.1.3) (2026-04-22)


### Features

* **api:** cleanup:uploads 고아 파일 정리 스크립트와 운영 문서 추가 ([485c0b7](https://github.com/LLagoon3/Portfolio-Project/commit/485c0b77e0d0f314755fe3d3f18000d8fdcd848f)), closes [#37](https://github.com/LLagoon3/Portfolio-Project/issues/37)
* **api:** UploadsStorageService 로 /uploads 파일 라이프사이클 공용화 ([fb95b41](https://github.com/LLagoon3/Portfolio-Project/commit/fb95b41e227426bd682f0d7481b176c621067ec5)), closes [#37](https://github.com/LLagoon3/Portfolio-Project/issues/37)
* **api:** 어드민 About 편집 엔드포인트 추가 ([f747af8](https://github.com/LLagoon3/Portfolio-Project/commit/f747af89a1a2d5a2fedd7f1290a931a3b0883a37)), closes [#26](https://github.com/LLagoon3/Portfolio-Project/issues/26)
* **api:** 어드민 Auth 모듈 (login/logout/me + JwtAuthGuard) 추가 ([71b99d1](https://github.com/LLagoon3/Portfolio-Project/commit/71b99d18940d63c241f257563ffd6b5d7c5254a5)), closes [#23](https://github.com/LLagoon3/Portfolio-Project/issues/23)
* **api:** 어드민 Contact 수신함 엔드포인트 추가 ([1abc82f](https://github.com/LLagoon3/Portfolio-Project/commit/1abc82f541c559b4190a83d19feb5ff3b1d3c685)), closes [#27](https://github.com/LLagoon3/Portfolio-Project/issues/27)
* **api:** 어드민 Projects CRUD 엔드포인트 추가 (이미지 업로드 제외) ([fd0b72e](https://github.com/LLagoon3/Portfolio-Project/commit/fd0b72e960a12607b600b805fbb866388196aab0)), closes [#24](https://github.com/LLagoon3/Portfolio-Project/issues/24)
* **api:** 어드민 이미지 업로드 엔드포인트와 /uploads 정적 서빙 추가 ([eebc882](https://github.com/LLagoon3/Portfolio-Project/commit/eebc882dbd9c5e8da8f18818488ff5befbb9dda8)), closes [#25](https://github.com/LLagoon3/Portfolio-Project/issues/25)
* **api:** 업로드 preset 도입과 sharp 기반 서버 사이드 리사이즈 ([fe4f38a](https://github.com/LLagoon3/Portfolio-Project/commit/fe4f38a9ece9a1062bf2aec074e45211a5d226e5)), closes [#36](https://github.com/LLagoon3/Portfolio-Project/issues/36)
* **api:** 프로젝트/About update·remove 에 업로드 파일 즉시 정리 연결 ([6927a1b](https://github.com/LLagoon3/Portfolio-Project/commit/6927a1bf27c553d34859695aa385d4d59d7a6f3e)), closes [#37](https://github.com/LLagoon3/Portfolio-Project/issues/37)
* **web:** /admin/about 편집 페이지 추가 ([4857d7c](https://github.com/LLagoon3/Portfolio-Project/commit/4857d7c2ec2a4f6f0e24a93e86449020f093b5c6)), closes [#26](https://github.com/LLagoon3/Portfolio-Project/issues/26)
* **web:** /admin/contact 수신함 목록/상세 페이지 추가 ([b76ba1d](https://github.com/LLagoon3/Portfolio-Project/commit/b76ba1d778393e3501e032fe1839234296b3a4e3)), closes [#27](https://github.com/LLagoon3/Portfolio-Project/issues/27)
* **web:** ImageUploader preset 전파와 공개 페이지 비율 고정 ([734397c](https://github.com/LLagoon3/Portfolio-Project/commit/734397c95ef1e917abfd7d3fb3e91a069d12db11)), closes [#36](https://github.com/LLagoon3/Portfolio-Project/issues/36)
* **web:** ImageUploader 교체 UX 개선 (Replace 버튼·drop 교체·메타 표시) ([4aa3b42](https://github.com/LLagoon3/Portfolio-Project/commit/4aa3b4273b8e124814cb90b9ff0315a7e9cc6c5b)), closes [#35](https://github.com/LLagoon3/Portfolio-Project/issues/35)
* **web:** ImageUploader 컴포넌트와 /uploads 프록시 rewrite 추가 ([c4885ad](https://github.com/LLagoon3/Portfolio-Project/commit/c4885adf980a70187ed5e6911bf66db4c8e9dd76)), closes [#25](https://github.com/LLagoon3/Portfolio-Project/issues/25)
* **web:** 어드민 Projects 관리 UI (목록·생성·편집)와 공용 컴포넌트 추가 ([b32d0a2](https://github.com/LLagoon3/Portfolio-Project/commit/b32d0a2f7c697d03ade677a593774cfda5f06635)), closes [#24](https://github.com/LLagoon3/Portfolio-Project/issues/24)
* **web:** 어드민 공용 레이아웃과 /admin/login · /admin 대시보드 추가 ([d02c387](https://github.com/LLagoon3/Portfolio-Project/commit/d02c38745d64991105a096c130d0a804ce79cf74)), closes [#23](https://github.com/LLagoon3/Portfolio-Project/issues/23)


### Bug Fixes

* **api:** admin 관련 env 를 IsNotEmpty 로 강화 ([51672cf](https://github.com/LLagoon3/Portfolio-Project/commit/51672cfcaa407ccb3af83fbc890f89ea09ad9afd))
* **api:** cleanup:uploads 프로덕션 컨테이너 대응 엔트리포인트 추가 ([31a3b58](https://github.com/LLagoon3/Portfolio-Project/commit/31a3b585ec052062272e5507843e6842eb9567ce))
* **api:** Multer 에러를 400 으로 매핑하는 안전망 추가 ([d1c4c40](https://github.com/LLagoon3/Portfolio-Project/commit/d1c4c40da92a990b6f00e30220fbde7889dc41a6))
* **api:** uploads 테스트의 미사용 overrides 변수 제거 (lint) ([94003d1](https://github.com/LLagoon3/Portfolio-Project/commit/94003d17979a7ef5c04f1d356097a64703fd2782))
* **api:** UpsertAboutDto 에 입력 trim + 공백-only 거부 ([e8bd98d](https://github.com/LLagoon3/Portfolio-Project/commit/e8bd98d10d9045f5af6f332e9f7d4d2eca7d5f46))
* **api:** UpsertProjectDto 의 technologies 최소 1개 강제 및 techs 길이 제한 ([6a29752](https://github.com/LLagoon3/Portfolio-Project/commit/6a29752a6a6d05c7f75abaac5ed1091571e585c5))
* **api:** 업로드 정리 시 다른 레코드의 참조 확인 (데이터 손실 방지) ([4fa895b](https://github.com/LLagoon3/Portfolio-Project/commit/4fa895b31b38d23596583b1aaeb07393c113a5ce))
* **web:** About 폼 제출 시 Bio 단락도 trim 후 빈 값 필터링 ([fa7b8a1](https://github.com/LLagoon3/Portfolio-Project/commit/fa7b8a132e24897cc6b74aa13ec2f19f90f504d8))
* **web:** admin 로그인의 미사용 next 쿼리 처리 제거 ([410457a](https://github.com/LLagoon3/Portfolio-Project/commit/410457a4e3349266a2959793e63f38cde8fff68c))
* **web:** contact 수신함 페이지의 필터 변경 시 stale state 해소 ([e8bddc2](https://github.com/LLagoon3/Portfolio-Project/commit/e8bddc23866a2ecde36a34328e14d832e944a904))
* **web:** ImageUploader 의 외부 value 변경 시 이전 메타 잔존 문제 해소 ([03d20e6](https://github.com/LLagoon3/Portfolio-Project/commit/03d20e628bd30fe1bea31d1330d1af038d6b56c2))
* **web:** ProjectForm 썸네일 업로더에 preset="thumbnail" 실제로 전달 ([5f4fadb](https://github.com/LLagoon3/Portfolio-Project/commit/5f4fadb9cb37acab6f18456ed791c1584eeecbef))
* **web:** ProjectForm 에서 technologies 최소 1 그룹 보장 ([74c3f2c](https://github.com/LLagoon3/Portfolio-Project/commit/74c3f2cfd12b22d032e3e7b57a86248ac1fbfd17))

## [0.1.2](https://github.com/LLagoon3/Portfolio-Project/compare/portfolio-project-v0.1.1...portfolio-project-v0.1.2) (2026-04-20)


### Features

* **api:** About 모듈 스켈레톤과 GET /api/about 엔드포인트 추가 ([7c22c94](https://github.com/LLagoon3/Portfolio-Project/commit/7c22c94be822fc2974f7c00fed7fd8c08a27a959)), closes [#10](https://github.com/LLagoon3/Portfolio-Project/issues/10)
* **api:** About 시드 스크립트와 placeholder 데이터 적재 ([5654c49](https://github.com/LLagoon3/Portfolio-Project/commit/5654c490d49dadf5aef14f1b845576402ee715d4)), closes [#11](https://github.com/LLagoon3/Portfolio-Project/issues/11)
* **api:** About 테이블 생성 migration 추가 ([493d4c7](https://github.com/LLagoon3/Portfolio-Project/commit/493d4c7bca21994b1b90486667b8fcf592ecd572)), closes [#10](https://github.com/LLagoon3/Portfolio-Project/issues/10)
* **api:** TypeORM Migration 인프라 도입 및 synchronize 비활성화 ([6b0ca2b](https://github.com/LLagoon3/Portfolio-Project/commit/6b0ca2bc4bf43715669cacf6cd479dbed1ebf63f)), closes [#13](https://github.com/LLagoon3/Portfolio-Project/issues/13)
* **api:** 기존 스키마를 baseline migration으로 캡처 ([d281262](https://github.com/LLagoon3/Portfolio-Project/commit/d281262869ed449a3e9d52dff1c70972ca7f4309)), closes [#14](https://github.com/LLagoon3/Portfolio-Project/issues/14)
* **api:** 실제 포트폴리오 프로젝트 6건으로 시드 데이터 교체 ([aee7e1e](https://github.com/LLagoon3/Portfolio-Project/commit/aee7e1e8caed03ff627b19b13856b51d76cc8922))
* **web:** About 페이지를 API 기반 SSR 로 전환 ([0f80d22](https://github.com/LLagoon3/Portfolio-Project/commit/0f80d222529164dbbcef6decd6bead047875addc)), closes [#12](https://github.com/LLagoon3/Portfolio-Project/issues/12)
* **web:** add @tailwindcss/typography plugin for markdown rendering ([7587f02](https://github.com/LLagoon3/Portfolio-Project/commit/7587f02489f952b5ff7d66a199cfe38ab765b303))
* **web:** apply ReactMarkdown renderer to project Challenge section ([a9f8e80](https://github.com/LLagoon3/Portfolio-Project/commit/a9f8e8097865777fe5437867dd44d41e358191b8))
* **web:** install react-markdown and @tailwindcss/typography ([44dae01](https://github.com/LLagoon3/Portfolio-Project/commit/44dae01304dbc6f69cf97dd5baabe2a3d7ba5d2c))
* **web:** replace Stoman logo text with Lagoon branding ([909a886](https://github.com/LLagoon3/Portfolio-Project/commit/909a886d9607427c649fd5a793abe5ca0182d3f1))
* **web:** translate project search placeholder text to Korean ([4a1ea65](https://github.com/LLagoon3/Portfolio-Project/commit/4a1ea651f5d1b37fef0bb0cef14d4565ae5a164e))
* **web:** update project search text wording ([a7bdfe4](https://github.com/LLagoon3/Portfolio-Project/commit/a7bdfe46dad80f5a44c30b8a932312773daf5835))
* **web:** 메인 배너 이름/소개/CTA를 실제 정보로 커스텀 ([fb46383](https://github.com/LLagoon3/Portfolio-Project/commit/fb46383459dfd475fa8ed6e9198d7dd4e6935401))
* **web:** 프로젝트 목록에 실제 검색 필터 구현 ([e935f2d](https://github.com/LLagoon3/Portfolio-Project/commit/e935f2d17c85119cad486a8552f2dd071bf08163))


### Bug Fixes

* **api:** data-source의 DB 접속값을 fail-fast로 전환 ([01023e9](https://github.com/LLagoon3/Portfolio-Project/commit/01023e93bb97d2de3c7fd0dedd00dce227a09cf0))
* **repo:** package-lock.json을 package.json과 동기화 ([5f32fa9](https://github.com/LLagoon3/Portfolio-Project/commit/5f32fa9d49611ca3a0dd7bcaa9495e8f425ca82e))
* **web:** About fetch 실패 시 404 와 5xx 를 구분 처리 ([95dec36](https://github.com/LLagoon3/Portfolio-Project/commit/95dec36e0d3b9503940fe3fc1bf3f49be18e9294))
* **web:** add break-all to website URL to prevent overflow into adjacent column ([b15b41e](https://github.com/LLagoon3/Portfolio-Project/commit/b15b41ed887488091483862722a5c2c43078b544))
* **web:** adjust RelatedProjects grid columns to match actual project count ([6ee07f1](https://github.com/LLagoon3/Portfolio-Project/commit/6ee07f18b11d9a88418cdc0028bbd8fc95677cc5))
* **web:** reduce prose h2 size to stay below Challenge heading ([baab367](https://github.com/LLagoon3/Portfolio-Project/commit/baab3672000f70e66ccb6e1c243d5ac62e9ad7da))
* **web:** SSR 런타임 API_INTERNAL_URL 누락으로 /projects 비어있는 버그 수정 ([5f22ca1](https://github.com/LLagoon3/Portfolio-Project/commit/5f22ca160b6089c8c124d46bc0b42840e26651c4))
* **web:** 프로젝트 메타 정보의 URL 값을 자동으로 링크 렌더링 ([cdbd699](https://github.com/LLagoon3/Portfolio-Project/commit/cdbd6992f185a225b4673b891aabfc5df25a2285))
* **web:** 프로젝트 목록 SSR 에서 5xx 를 드러내고 silent 빈 배열 fallback 제거 ([0500754](https://github.com/LLagoon3/Portfolio-Project/commit/05007546c6ab201f8183d40e641b8d63dda2d50c)), closes [#17](https://github.com/LLagoon3/Portfolio-Project/issues/17)
* **web:** 프로젝트 상세 SSR 에서 5xx 를 404 로 위장하지 않도록 수정 ([5e8fe09](https://github.com/LLagoon3/Portfolio-Project/commit/5e8fe098c7d11d3c7f36c0571a2b69e1d08e24e9)), closes [#17](https://github.com/LLagoon3/Portfolio-Project/issues/17)
* **web:** 프로젝트 상세 마크다운 헤딩 계층 정렬 ([62901c5](https://github.com/LLagoon3/Portfolio-Project/commit/62901c5f7db6b02d568138dd50ecf45b8c2173de))
* **web:** 홈 페이지 SSR 에서 5xx 를 드러내고 silent 빈 배열 fallback 제거 ([997914f](https://github.com/LLagoon3/Portfolio-Project/commit/997914faa0a4d8210e7357f552b967e1a34819fd)), closes [#17](https://github.com/LLagoon3/Portfolio-Project/issues/17)

## [0.1.1](https://github.com/LLagoon3/Portfolio-Project/compare/portfolio-project-v0.1.0...portfolio-project-v0.1.1) (2026-04-12)


### Features

* **api:** Config/Validation/Swagger/공통 응답 기반 추가 ([6fd9614](https://github.com/LLagoon3/Portfolio-Project/commit/6fd9614e85e9b43f6fafcbd2a9a05fcea57ce42b))
* **api:** Contact API 모듈 구현 (POST /api/contact) ([9902d23](https://github.com/LLagoon3/Portfolio-Project/commit/9902d234c5603c96545605c6137364dd4e46c842))
* **api:** Projects 모듈 + 정규화 엔티티 6종 추가 (GET /api/projects, /:url) ([4754060](https://github.com/LLagoon3/Portfolio-Project/commit/4754060dcb64d235a0c01554493e074bfd0c7717))
* **api:** TypeORM + MySQL 연동 설정 및 헬스체크 DB 상태 확인 추가 ([6830bc1](https://github.com/LLagoon3/Portfolio-Project/commit/6830bc1da9104413d59c687bf51c2e57717d1043))
* **web:** Contact 폼 전송 결과 메시지 UI 개선 ([4ec8627](https://github.com/LLagoon3/Portfolio-Project/commit/4ec862771ecd6d14aa78bed8e4175dbd00cc9918))
* **web:** Contact 폼을 백엔드 API와 연동 ([2206286](https://github.com/LLagoon3/Portfolio-Project/commit/2206286f3643a716fc9549b29840c707bcd02e45))
* **web:** Projects 페이지를 백엔드 API와 연동 ([id] → [url] slug) ([e0c687d](https://github.com/LLagoon3/Portfolio-Project/commit/e0c687d21d03766bdf7f9b63fd3496f09b5ad531))
* **web:** ProjectsFilter 카테고리 목록을 API 데이터 기반으로 동적 생성 ([98dbb98](https://github.com/LLagoon3/Portfolio-Project/commit/98dbb984f778bf1383b1c001ba1f96f237ab5911))
* **web:** RelatedProjects 컴포넌트를 API 연동으로 전환 ([ecb9fe1](https://github.com/LLagoon3/Portfolio-Project/commit/ecb9fe162a540c3f68a66268e28bec8cfe386b5e))


### Bug Fixes

* cd.yml에 SHA 전달 및 concurrency 직렬화 추가 ([a7ededf](https://github.com/LLagoon3/Portfolio-Project/commit/a7ededf3dfd990c9bd12f6d85f4b7c6306ab46b3))
* clarify web API proxy build-time config ([eb8fdac](https://github.com/LLagoon3/Portfolio-Project/commit/eb8fdaccc62c5bb1138e2b62b8746874466e0861))
* deploy.sh를 SHA 기반 배포 + git reset 방식으로 변경 ([95833a5](https://github.com/LLagoon3/Portfolio-Project/commit/95833a5fee3843ef5a07df0255e3e2315cfc4144))
* **web:** about, contact 페이지 컴포넌트명을 PascalCase로 변경 ([ca73e59](https://github.com/LLagoon3/Portfolio-Project/commit/ca73e5923d296dee3e3fcd2fc4f3861cba6dca16))
* **web:** AboutClientSingle에서 deprecated layout="responsive" 제거 ([1edf17a](https://github.com/LLagoon3/Portfolio-Project/commit/1edf17a74426a76c3f437aba3be2587c3d7dd752))
* **web:** AppBanner의 img 태그를 Next.js Image 컴포넌트로 교체 ([53609ca](https://github.com/LLagoon3/Portfolio-Project/commit/53609ca687279ac494765d28c4b29fea3bc2bf57))
* **web:** AppHeader showHireMeModal에 SSR document 가드 추가 ([60defcb](https://github.com/LLagoon3/Portfolio-Project/commit/60defcb3fd3f0f2256722ead88a410c373f6d7f7))
* **web:** AppHeader에서 함수를 렌더링하려는 불필요한 코드 제거 ([bd71efb](https://github.com/LLagoon3/Portfolio-Project/commit/bd71efb6dc3f500eb4909b486e6d61e17440422d))
* **web:** contact form이 외부 도메인에서 실패하는 문제 수정 ([bc82fe1](https://github.com/LLagoon3/Portfolio-Project/commit/bc82fe113bcfaf49de7ffb47db2b70135d4f265a))
* **web:** ContactForm 한국어 메시지를 영문으로 통일 ([f9da527](https://github.com/LLagoon3/Portfolio-Project/commit/f9da52705ec0481eeaa326d9634cc1e40d714a2d))
* **web:** CSS 클래스 오타 및 target 속성 수정 ([e92c75f](https://github.com/LLagoon3/Portfolio-Project/commit/e92c75f8b47a1bcd0da9d7e2b764ea9f51fe9309))
* **web:** HireMeModal Send Request를 form onSubmit 기반으로 변경 ([6aa439d](https://github.com/LLagoon3/Portfolio-Project/commit/6aa439d722903d46ef5f981229d4b4debc1d37bd))
* **web:** index.jsx More Projects Link 구조 정리 ([318cd13](https://github.com/LLagoon3/Portfolio-Project/commit/318cd135ee860ee870a2f7bb5bd704c0724a7afc))
* **web:** PagesMetaHead keywords 중복 선언 및 description 기본값 누락 수정 ([30cbd7e](https://github.com/LLagoon3/Portfolio-Project/commit/30cbd7e41b8d2fd5b2008c74103ec5a6a0c850f9))
* **web:** ProjectImages의 Image 컴포넌트 중복 key prop 제거 ([fb56daf](https://github.com/LLagoon3/Portfolio-Project/commit/fb56daf5d05c3b21deb6e7c6906f75675d278728))
* **web:** ProjectsGrid의 리스트 key를 index에서 project.id로 변경 ([ec5a716](https://github.com/LLagoon3/Portfolio-Project/commit/ec5a71648e833512aff3577ddd13dede0e977cf0))
* **web:** SSR 페이지에서 API_INTERNAL_URL 환경변수 사용 ([8d68951](https://github.com/LLagoon3/Portfolio-Project/commit/8d689510ebb9195bf80c6021741250ef6aeb1f75))
* **web:** SSR/클라이언트 hydration mismatch 수정 ([669bc9a](https://github.com/LLagoon3/Portfolio-Project/commit/669bc9a6edb5309c94ce9e2bd7a0413384fa7bc1))
* **web:** useScrollToTop SSR 안전성 및 성능 개선 ([1fcda79](https://github.com/LLagoon3/Portfolio-Project/commit/1fcda7964774e58694f842a245cf2898b4cad178))
* **web:** 모바일 헤더 테마 스위처 위치를 햄버거 메뉴 옆으로 이동 ([2c09f87](https://github.com/LLagoon3/Portfolio-Project/commit/2c09f8734ebfdb0d551837f08a1f9b23a1220c40))
* **web:** 외부 링크에 rel="noopener noreferrer" 추가 ([9e525c9](https://github.com/LLagoon3/Portfolio-Project/commit/9e525c9f8c515d488d96cdeccf34fb9ed4635e45))
* **web:** 프로젝트 목록/상세 페이지 API 연동 및 기존 버그 수정 ([dfac20b](https://github.com/LLagoon3/Portfolio-Project/commit/dfac20b4ba46ad2ef99d5e00a9f591a4561613f1))
* **web:** 프로젝트 상세 CompanyInfo 링크 하드코딩 제거 ([348d88f](https://github.com/LLagoon3/Portfolio-Project/commit/348d88fe558b5afa1884e3137b3e658fa3f0c02e))
