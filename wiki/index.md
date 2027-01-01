# index — 딱칼크 위키 페이지 카탈로그

2027-01-01 급여·보험·주휴·구직급여 [운영 배포](https://ttakcalc.com/changes) · [0a0eb24](https://github.com/jooyong319-png/ttakcalc/commit/0a0eb2450d65afd33b1bff3f1e458d35ab4a7e47) · [[rates-log]] 운영 20건 확인.

2026-12-07 UX/UI 운영 배포 완료: 코드 `fec39b5`. 검증 범위와 증거는 [[ux-ui-2026-12]] 참고.

- [[ux-ui-2026-12]] — 데스크톱·모바일 UX/UI 진단·개선 이력 및 운영 배포 검증 결과

- [[seo-geo-2026-12]] — 12월 운영 재점검, AI 검색 봇 허용·추정치 표시, 미배포 변경과 후속 지표

> 이 위키의 모든 페이지 + 한 줄 요약. 새 페이지 만들면 여기 추가.
> 처음이면 [[SCHEMA]]부터 읽을 것.

**딱칼크(ttakcalc)** = 연봉·세금·부동산 계산기 + 제도 변화 추적.
슬로건: *"제도는 바뀝니다. 계산은 항상 최신으로."*
WhenStage(콘서트 캘린더)의 인프라·SEO 노하우를 물려받아 2026-07-30 시작.

- 로컬 경로: `C:/Make_Web/ttakcalc`
- **운영: https://ttakcalc.com** (Vercel) · 저장소: github.com/jooyong319-png/ttakcalc
- **계산기 32종 · 사이트맵 703 URL · 회귀 테스트 222개** (2026-09-08)
  - 운영자 `devju` · 정정 이력(/corrections) · 임베드(/embed)
  - **읽을거리**: 세금 달력(/calendar) · 블로그(/blog, 2편) — 계산기가 답 못 하는 것을 글로
- 브랜드: 2026-08-03 **딱계산 → 딱칼크**. 같은 이름의 경쟁 사이트(ddakcalc.com)가 이미
  운영·수익화 중이라 검색을 나눠 가질 이유가 없었다. 도메인 ttakcalc는 그대로 두고 이름만 바꿨다.

## 코어
- [[SCHEMA]] — 위키 사용법 + **제1원칙(계산이 틀리면 끝이다)** + 2단 구조 + 3동작 (먼저 읽기)

## 프로젝트 지식
- [[seo-recovery]] — 2026-10-24 GSC 조사, JS·CSS 차단 해제, 배포 후 관찰 항목
- [[decisions]] — 왜 이렇게 만들었는지(계산기 선택 근거, 레드오션 조사 결과, 하이브리드 전환,
  요율 데이터 분리, 소득세 근사 방식)
- [[architecture]] — 라우트, 데이터 흐름(rates.json이 계산기와 콘텐츠를 동시에 생성), 계산 규약
- [[rates-log]] — **요율·제도 변경 이력**(근거·확인 방법). 이 프로젝트 특유의 감사 기록
- [[rates-watch]] — **아직 반영 안 된 요율·제도 변화 감시 목록**. `prompts/RATES_WATCHER.md` 루틴이 갱신
- [[todo]] — 남은 작업
- [[unified-wiki-inbox]] — 원격 세션이 통합 위키로 보낼 지식을 쌓아두는 곳

## 상위: 통합 개발 위키 (기술 지식, 재사용)
Next.js·Vercel·SEO·접근성·CSS 같은 **어느 프로젝트든 재사용되는 기술 지식**은 상위 통합 위키
(`../../wiki/`, 즉 `C:/Make_Web/wiki/`)에 있다. 이 프로젝트는 거기 정리된 검증된 패턴
(soft-404 방지, 구조화 데이터, 사이트맵 lastmod, axe 감사법, GA4 로드 방식 등)을 적용해 출발했다.
⚠️ 통합 위키는 이 저장소 **바깥의 로컬 폴더**라 `git clone`만 하는 원격 세션은 못 읽는다 —
그 경우 [[unified-wiki-inbox]]를 경유한다.

## 태그
#ttakcalc #calculator #nextjs #wiki
