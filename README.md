# HANBIT TECH — 기업 홈페이지 (Next.js)

가상의 기업 **(주)한빛테크**의 반응형 기업 홈페이지입니다.
Next.js App Router 기반의 멀티 페이지 구조로 만들었고, 정적 사이트(Static Export)로 빌드해 GitHub Pages에 배포합니다.

**데모:** https://garliccoding.github.io/company-nextjs/ · 스크린샷: _(추가 예정)_

## 주요 기능

- **공통 레이아웃** — 스크롤 시 흰색으로 전환되는 고정 헤더, 드롭다운 GNB, 모바일 햄버거 메뉴(아코디언), 푸터
- **메인(`/`)** — 히어로, 회사 소개 요약과 숫자 카운트업 통계, 사업분야 카드, 최신 소식, 문의 CTA
- **회사소개(`/about`)** — CEO 인사말, 연혁 타임라인, 오시는 길
- **사업분야(`/business`, `/business/[slug]`)** — 타입이 지정된 데이터 파일 기반, `generateStaticParams`로 상세 페이지 정적 생성
- **홍보센터(`/news`, `/news/[id]`)** — 카테고리 탭 필터 목록, 이전/다음 글 이동이 있는 상세 페이지
- **문의하기(`/contact`)** — 클라이언트 컴포넌트 폼, 입력값 검증과 오류 메시지, 전송 완료 화면 (백엔드 없음)
- 페이지별 메타데이터(title/description), `next/font`로 Noto Sans KR 최적화 로딩
- 정적 내보내기(`output: 'export'`) + `basePath` 환경변수로 GitHub Pages 하위 경로 배포 지원

## 기술 스택

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-deploy-222222?logo=githubpages&logoColor=white)

- Next.js (App Router, Static Export)
- React, TypeScript
- Tailwind CSS v4
- ESLint
- GitHub Actions + GitHub Pages

## 폴더 구조

```
company-nextjs/
├── .github/workflows/deploy.yml   # GitHub Pages 자동 배포
├── public/.nojekyll
├── src/
│   ├── app/
│   │   ├── layout.tsx             # 공통 레이아웃 (헤더/푸터, 폰트, 기본 메타데이터)
│   │   ├── page.tsx               # 메인
│   │   ├── about/page.tsx         # 회사소개
│   │   ├── business/
│   │   │   ├── page.tsx           # 사업분야 목록
│   │   │   └── [slug]/page.tsx    # 사업분야 상세
│   │   ├── news/
│   │   │   ├── page.tsx           # 소식 목록
│   │   │   └── [id]/page.tsx      # 소식 상세
│   │   ├── contact/page.tsx       # 문의하기
│   │   ├── not-found.tsx
│   │   ├── icon.svg
│   │   └── globals.css            # Tailwind 테마(색상·폰트) 및 공통 유틸리티
│   ├── components/                # Header, Footer, CountUp, ContactForm 등
│   └── data/                      # site.ts, business.ts, news.ts, history.ts
├── next.config.ts
└── package.json
```

## 실행 방법

```bash
# 의존성 설치
npm install

# 개발 서버 (http://localhost:3000)
npm run dev

# 린트
npm run lint

# 정적 빌드 → out/ 폴더 생성
npm run build
```

하위 경로를 붙여 빌드하려면 환경변수를 지정합니다.

```bash
NEXT_PUBLIC_BASE_PATH=/company-nextjs npm run build
```

## 배포

`main` 브랜치에 push하면 GitHub Actions가 자동으로 빌드하고 GitHub Pages에 배포합니다.

1. 저장소의 **Settings → Pages**로 이동합니다.
2. **Build and deployment → Source**를 **GitHub Actions**로 선택합니다.
3. `main` 브랜치에 push하면 `.github/workflows/deploy.yml`이 실행됩니다.
   - 빌드 시 `NEXT_PUBLIC_BASE_PATH=/<저장소 이름>`이 자동으로 지정됩니다.
4. 배포가 끝나면 `https://<사용자명>.github.io/<저장소 이름>/`에서 확인할 수 있습니다.

## 라이선스

[MIT](./LICENSE)

> 본 프로젝트의 회사명, 인물, 연락처 등은 모두 가상의 정보입니다.
