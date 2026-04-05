# 개인 개발 블로그 (Personal Developer Blog)

Notion을 CMS로 활용한 개인 기술 블로그 플랫폼입니다. Notion에서 글을 작성하면 자동으로 블로그에 반영됩니다.

## 🚀 주요 기능

- **Notion 연동**: Notion API를 통한 실시간 데이터 동기화
- **글 목록**: 최신 글을 시간순으로 표시
- **글 상세 페이지**: Notion 콘텐츠 완벽 렌더링
- **카테고리 필터링**: 주제별 글 분류
- **검색 기능**: 제목, 태그 기반 검색
- **태그 시스템**: 글 분류 및 탐색
- **반응형 디자인**: 모바일, 태블릿, 데스크톱 최적화
- **다크모드**: next-themes를 통한 테마 지원

## 🛠️ 기술 스택

- **Frontend**: Next.js 15, React 19, TypeScript
- **CMS**: Notion API (@notionhq/client)
- **Styling**: Tailwind CSS v4, shadcn/ui
- **Icons**: Lucide React
- **Forms**: React Hook Form, Zod
- **Theme**: next-themes
- **Deployment**: Vercel

## 📋 필수 환경

- Node.js 18.17 이상
- npm, yarn, pnpm 중 하나

## 🔧 설치 및 실행

### 1. 저장소 클론

```bash
git clone https://github.com/yourusername/notion-cms-project.git
cd notion-cms-project
```

### 2. 의존성 설치

```bash
npm install
```

### 3. 환경 변수 설정

`.env.local` 파일을 생성하고 다음을 추가하세요:

```env
NOTION_API_KEY=your_notion_api_key
NOTION_DATABASE_ID=your_database_id
```

**Notion API 키 발급 방법:**
1. [Notion Developer](https://www.notion.so/my-integrations)에서 새 Integration 생성
2. Internal Integration Token 복사
3. Notion 데이터베이스 공유 설정 (Integration에 Access 권한 부여)

### 4. 개발 서버 실행

```bash
npm run dev
```

[http://localhost:3000](http://localhost:3000)에서 확인하세요.

### 5. 프로덕션 빌드

```bash
npm run build
npm start
```

## 📁 프로젝트 구조

```
notion-cms-project/
├── app/                    # Next.js App Router
│   ├── blog/              # 블로그 관련 페이지
│   ├── layout.tsx         # 루트 레이아웃
│   └── page.tsx           # 홈페이지
├── components/            # React 컴포넌트
│   ├── ui/               # shadcn/ui 컴포넌트
│   └── blog/             # 블로그 관련 컴포넌트
├── lib/                   # 유틸리티 함수
│   ├── notion.ts         # Notion API 클라이언트
│   ├── constants.ts      # 상수
│   └── validations.ts    # Zod 스키마
├── hooks/                # React 커스텀 훅
├── types/                # TypeScript 타입
├── docs/                 # 문서
│   └── PRD.md           # 제품 요구사항 문서
└── public/              # 정적 파일
```

## 🔗 Notion 데이터베이스 구조

블로그 글은 다음 필드를 포함해야 합니다:

| 필드 | 타입 | 설명 |
|------|------|------|
| Title | Title | 글 제목 |
| Slug | Text | URL 슬러그 |
| Category | Select | 글 카테고리 |
| Tags | Multi-select | 글 태그 |
| Published | Date | 발행일 |
| Status | Select | 발행됨/초안 |
| Description | Text | 글 요약 |
| Thumbnail | File | 썸네일 이미지 |

## 📚 문서

- [PRD (Product Requirements Document)](./docs/PRD.md) - 전체 프로젝트 요구사항
- 추가 문서는 `docs/` 디렉토리 참고

## 🚀 배포

### Vercel 배포

1. [Vercel](https://vercel.com)에 로그인
2. GitHub 저장소 연결
3. 환경 변수 설정:
   - `NOTION_API_KEY`
   - `NOTION_DATABASE_ID`
4. 배포

```bash
# 로컬에서 Vercel CLI로 배포
npm i -g vercel
vercel
```

## 📝 스크립트

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start

# ESLint 실행
npm run lint
```

## 🎯 MVP 기능 체크리스트

### Phase 1: 기반 레이어
- [x] 프로젝트 구조 설정
- [x] PRD.md 작성
- [ ] @notionhq/client 패키지 설치
- [ ] .env.local 환경 변수 설정 (NOTION_API_KEY, NOTION_DATABASE_ID)
- [ ] types/notion.ts 생성
- [ ] lib/notion.ts 생성 (Notion API 클라이언트 + 5개 함수)
- [ ] next.config.ts 수정 (이미지 도메인 추가)

### Phase 2: 블로그 컴포넌트
- [ ] components/blog/blog-card.tsx
- [ ] components/blog/blog-list.tsx
- [ ] components/blog/blog-header.tsx
- [ ] components/blog/blog-content.tsx (Notion 블록 렌더러)
- [ ] components/blog/blog-nav.tsx
- [ ] components/blog/category-tabs.tsx
- [ ] components/blog/search-box.tsx

### Phase 3: 페이지 라우트
- [ ] app/(marketing)/blog/page.tsx
- [ ] app/(marketing)/blog/[slug]/page.tsx
- [ ] app/(marketing)/blog/category/[category]/page.tsx
- [ ] app/(marketing)/blog/tag/[tag]/page.tsx
- [ ] app/(marketing)/blog/search/page.tsx

### Phase 4: 배포
- [ ] Vercel 배포
- [ ] 도메인 연결

## 🔐 환경 변수

`.env.local` 파일은 git에 커밋되지 않습니다. 다음을 참고하세요:

```
# .env.local (커밋 안 함)
NOTION_API_KEY=secret_key...
NOTION_DATABASE_ID=database_id...

# .env.example (커밋함)
NOTION_API_KEY=your_notion_api_key
NOTION_DATABASE_ID=your_database_id
```

## 🤝 기여

이 프로젝트는 개인 프로젝트이지만, 피드백과 제안은 환영합니다.

## 📄 라이선스

MIT

## 📧 연락처

질문이나 제안이 있으신가요? [GitHub Issues](https://github.com/yourusername/notion-cms-project/issues)에서 문의해주세요.

---

**시작 가이드**: [PRD 문서](./docs/PRD.md)를 읽어 프로젝트 전체 구조를 이해하세요.
