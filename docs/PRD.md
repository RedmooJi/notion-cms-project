# 개인 개발 블로그 PRD

## 1. 프로젝트 개요

### 프로젝트명
개인 개발 블로그 (Personal Developer Blog)

### 목적
Notion을 CMS로 활용한 개인 기술 블로그 플랫폼. 개발자가 Notion에서 글을 작성하면 자동으로 블로그에 반영되는 시스템.

### 핵심 가치 제안
- **작성 편의성**: Notion의 강력한 에디터를 그대로 활용
- **자동 동기화**: 별도 배포 과정 없이 자동 반영
- **비용 효율성**: Vercel + Notion API만으로 운영
- **성능**: 정적 생성을 통한 빠른 로딩 속도

### CMS 선택 이유
1. **기존 습관 활용**: 이미 Notion을 사용 중인 경우 추가 학습 불필요
2. **풍부한 콘텐츠 표현**: 텍스트, 이미지, 코드 블록, 테이블 등 다양한 형식 지원
3. **메타데이터 관리**: 데이터베이스 속성으로 카테고리, 태그, 발행일 쉽게 관리
4. **관리 용이성**: 복잡한 관리자 페이지 구축 불필요
5. **무료 API**: Notion API 사용 제한이 합리적 수준

---

## 2. 주요 기능

### 2.1 Notion 데이터베이스 연동
- Notion API를 통해 데이터베이스에서 글 정보 가져오기
- 자동 동기화 또는 수동 갱신 기능
- 에러 처리 및 폴백 메커니즘

### 2.2 블로그 글 목록
- Notion 데이터베이스의 모든 발행된 글 표시
- 최신순 정렬 (발행일 기준)
- 페이지네이션 또는 무한 스크롤
- 미리보기: 제목, 카테고리, 발행일, 썸네일 이미지

### 2.3 개별 글 상세 페이지
- Notion 페이지의 전체 콘텐츠 렌더링
- 마크다운 또는 Notion 블록 포맷으로 표시
- 메타데이터 표시 (카테고리, 태그, 발행일, 작성자)
- 이전/다음 글 네비게이션

### 2.4 카테고리별 필터링
- 데이터베이스의 'Category' 속성 기반 필터링
- 카테고리 페이지: `/blog/category/[category]`
- 카테고리별 글 목록 표시
- 선택된 카테고리 시각적 강조

### 2.5 검색 기능
- 글 제목, 태그 기반 검색
- 실시간 검색 결과 표시
- 검색 결과 페이지: `/blog/search?q=[keyword]`
- 검색 이력 선택사항 (로컬스토리지)

### 2.6 태그 시스템
- Notion 데이터베이스의 'Tags' 속성 활용
- 글 상세 페이지에서 태그 표시
- 태그 클릭 시 해당 태그의 글 목록 필터링

### 2.7 반응형 디자인
- 모바일, 태블릿, 데스크톱 모두 최적화
- 터치 친화적 UI
- 다크모드 지원 (next-themes)

---

## 3. Notion 데이터베이스 구조

### 3.1 데이터베이스 필드

| 필드명 | 타입 | 설명 | 필수여부 |
|--------|------|------|----------|
| `Title` | Title (텍스트) | 글의 제목 | ✅ 필수 |
| `Category` | Select | 글의 카테고리 (예: React, TypeScript, DevOps) | ✅ 필수 |
| `Tags` | Multi-Select | 글 관련 태그 (예: hooks, performance, state-management) | ⭕ 선택 |
| `Published` | Date | 글 발행일 | ✅ 필수 |
| `Status` | Select | 글의 상태 (초안/발행됨) | ✅ 필수 |
| `Description` | Text | 글의 짧은 설명/요약 | ⭕ 선택 |
| `Thumbnail` | File & media | 글의 썸네일 이미지 | ⭕ 선택 |
| `Slug` | Text | URL에 사용할 슬러그 (자동 생성 또는 수동입력) | ✅ 필수 |

### 3.2 Status 속성 옵션
- `✅ Published` (발행됨): 블로그에 노출
- `📝 Draft` (초안): 블로그에 미노출

### 3.3 예시 카테고리
- React
- TypeScript
- Node.js
- DevOps
- 웹 성능
- 데이터베이스
- 오픈소스

---

## 4. 화면 구성

### 4.1 홈 페이지 (`/`)
```
┌─────────────────────────────────┐
│  개인 개발 블로그               │
│  기술과 개발 경험 공유           │
└─────────────────────────────────┘

[검색 박스]

[필터/정렬 옵션]
- 카테고리 필터
- 날짜 정렬

[최근 글 목록]
├─ [썸네일] 글 제목 1
│  카테고리 | 발행일 | 읽기 예상 시간
├─ [썸네일] 글 제목 2
│  카테고리 | 발행일 | 읽기 예상 시간
└─ ...

[페이지네이션 또는 "더 보기" 버튼]
```

### 4.2 글 상세 페이지 (`/blog/[slug]`)
```
┌─────────────────────────────────┐
│  글 제목                         │
│  카테고리 | 발행일 | 읽기 예상   │
│  시간                           │
└─────────────────────────────────┘

[글 본문 콘텐츠]
- 제목, 단락, 코드 블록
- 이미지, 인용문
- 테이블, 리스트

[태그 영역]
#태그1 #태그2 #태그3

[이전/다음 글 네비게이션]
```

### 4.3 카테고리 페이지 (`/blog/category/[category]`)
```
┌─────────────────────────────────┐
│  카테고리: React                │
│  해당 카테고리 글 X개            │
└─────────────────────────────────┘

[카테고리별 글 목록]
├─ 글 제목 1
├─ 글 제목 2
└─ ...
```

### 4.4 태그 페이지 (`/blog/tag/[tag]`)
```
┌─────────────────────────────────┐
│  #태그명                         │
│  해당 태그를 포함한 글 X개       │
└─────────────────────────────────┘

[태그별 글 목록]
```

### 4.5 검색 결과 페이지 (`/blog/search`)
```
┌─────────────────────────────────┐
│  검색 결과: "[keyword]"          │
│  X개의 결과 찾음                 │
└─────────────────────────────────┘

[검색 결과 목록]
```

---

## 5. 기술 스택

### 5.1 Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Theme**: next-themes (다크모드 지원)

### 5.2 CMS & Data
- **Notion API**: @notionhq/client
- **Notion 연동**: Notion 데이터베이스
- **캐싱**: Next.js ISR (Incremental Static Regeneration)

### 5.3 폼 & 검증 (필요시)
- **Form**: React Hook Form
- **Validation**: Zod

### 5.4 배포 & 호스팅
- **Deployment**: Vercel
- **환경 변수**: `.env.local`
  - `NOTION_API_KEY`: Notion API 키
  - `NOTION_DATABASE_ID`: 블로그 데이터베이스 ID

### 5.5 추가 라이브러리
- **Content 렌더링**: react-notion-x (Notion 블록 렌더링)
- **날짜**: date-fns
- **마크다운**: remark, rehype (선택사항)

---

## 6. 프로젝트 구조

```
notion-cms-project/
├── app/
│   ├── (marketing)/          # 마케팅 페이지
│   │   ├── layout.tsx
│   │   └── page.tsx          # 홈 페이지
│   ├── blog/
│   │   ├── page.tsx          # 글 목록 페이지
│   │   ├── [slug]/
│   │   │   └── page.tsx      # 글 상세 페이지
│   │   ├── category/
│   │   │   └── [category]/
│   │   │       └── page.tsx  # 카테고리별 글
│   │   ├── tag/
│   │   │   └── [tag]/
│   │   │       └── page.tsx  # 태그별 글
│   │   └── search/
│   │       └── page.tsx      # 검색 결과
│   ├── layout.tsx            # 루트 레이아웃
│   ├── error.tsx             # 에러 바운더리
│   └── not-found.tsx         # 404 페이지
│
├── components/
│   ├── ui/                   # shadcn/ui 컴포넌트
│   ├── blog/
│   │   ├── BlogCard.tsx      # 블로그 글 카드
│   │   ├── BlogList.tsx      # 글 목록
│   │   ├── BlogContent.tsx   # 글 콘텐츠 렌더러
│   │   ├── BlogHeader.tsx    # 글 헤더 (제목, 메타데이터)
│   │   └── BlogNav.tsx       # 이전/다음 글 네비게이션
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── Sidebar.tsx       # 카테고리 사이드바
│   └── providers.tsx
│
├── lib/
│   ├── notion.ts             # Notion API 클라이언트 및 쿼리 함수
│   ├── constants.ts          # 상수 (네비게이션, 설정)
│   ├── validations.ts        # Zod 스키마
│   ├── utils.ts              # 유틸리티 함수
│   └── cache.ts              # 캐싱 유틸
│
├── hooks/
│   ├── use-mobile.ts         # 모바일 감지
│   ├── use-mounted.ts        # Hydration 감지
│   └── use-search.ts         # 검색 로직
│
├── types/
│   └── notion.ts             # Notion 타입 정의
│
├── public/
│   └── assets/
│
├── docs/
│   ├── PRD.md                # 제품 요구사항 문서
│   ├── SETUP.md              # 환경 설정 가이드
│   └── API.md                # API 문서
│
├── .env.example              # 환경 변수 예시
├── next.config.ts            # Next.js 설정
├── tailwind.config.ts        # Tailwind CSS 설정
├── tsconfig.json             # TypeScript 설정
└── package.json              # 프로젝트 의존성
```

---

## 7. MVP 범위 (최소 기능 집합)

### 필수 기능 (Phase 1)
- ✅ Notion API 연동
- ✅ 글 목록 페이지 (`/blog`)
- ✅ 글 상세 페이지 (`/blog/[slug]`)
- ✅ Notion 콘텐츠 렌더링
- ✅ 반응형 디자인
- ✅ 기본 스타일링

### 선택 기능 (Phase 2)
- ⭕ 검색 기능
- ⭕ 카테고리 필터링
- ⭕ 태그 시스템
- ⭕ 다크모드
- ⭕ 댓글 기능

### 향후 확장 (Phase 3)
- 📅 소셜 미디어 공유
- 📅 분석 (Google Analytics)
- 📅 SEO 최적화 (sitemap, robots.txt)
- 📅 RSS 피드
- 📅 뉴스레터 구독

---

## 8. 구현 단계

### Phase 1: 기반 구축

#### Step 1: 프로젝트 초기화 및 환경 설정
- [ ] Notion API 패키지 설치 (@notionhq/client)
- [ ] 환경 변수 설정 (.env.local)
- [ ] Notion 데이터베이스 생성 및 API 키 발급
- [ ] TypeScript 타입 정의 (Notion 데이터 타입)

#### Step 2: Notion API 통합 레이어 개발
- [ ] `lib/notion.ts`: Notion 클라이언트 초기화
- [ ] 함수: `getAllPublishedPosts()` - 발행된 모든 글 조회
- [ ] 함수: `getPostBySlug(slug)` - 특정 글 조회
- [ ] 함수: `getCategories()` - 모든 카테고리 조회
- [ ] 함수: `getTags()` - 모든 태그 조회
- [ ] 에러 처리 및 타입 안정성

#### Step 3: 글 목록 페이지 구현
- [ ] `/app/blog/page.tsx` - 글 목록 페이지
- [ ] `BlogList` 컴포넌트
- [ ] `BlogCard` 컴포넌트
- [ ] 페이지네이션 또는 무한 스크롤
- [ ] 기본 레이아웃 및 스타일링

#### Step 4: 글 상세 페이지 구현
- [ ] `/app/blog/[slug]/page.tsx` - 동적 라우트
- [ ] `BlogContent` 컴포넌트 - Notion 콘텐츠 렌더링
- [ ] `BlogHeader` 컴포넌트 - 메타데이터 표시
- [ ] 이전/다음 글 네비게이션
- [ ] 글 본문 스타일링

#### Step 5: 반응형 디자인 및 기본 스타일링
- [ ] Tailwind CSS로 반응형 레이아웃 구성
- [ ] 모바일, 태블릿, 데스크톱 최적화
- [ ] 다크모드 지원 (next-themes)
- [ ] 접근성 개선 (WCAG 준수)

### Phase 2: 기능 확장

#### Step 6: 카테고리 필터링 및 페이지
- [ ] `/app/blog/category/[category]/page.tsx`
- [ ] 사이드바 카테고리 메뉴
- [ ] 카테고리별 글 필터링

#### Step 7: 검색 기능
- [ ] `/app/blog/search/page.tsx`
- [ ] 검색 로직 구현
- [ ] 검색 박스 컴포넌트
- [ ] 검색 결과 표시

#### Step 8: 태그 시스템
- [ ] `/app/blog/tag/[tag]/page.tsx`
- [ ] 글 상세 페이지에서 태그 표시
- [ ] 태그별 글 필터링

#### Step 9: 성능 최적화
- [ ] ISR (Incremental Static Regeneration) 설정
- [ ] 이미지 최적화
- [ ] 캐싱 전략
- [ ] 번들 사이즈 최적화

### Phase 3: 배포 및 확장
- [ ] Vercel 배포
- [ ] 환경 변수 설정
- [ ] 도메인 연결
- [ ] 모니터링 및 분석
- [ ] SEO 최적화

---

## 9. API 문서

### Notion API 함수

#### `getAllPublishedPosts(limit?: number)`
Notion 데이터베이스에서 발행된 모든 글을 조회합니다.

**반환**:
```typescript
interface BlogPost {
  id: string
  title: string
  slug: string
  description?: string
  category: string
  tags?: string[]
  publishedDate: Date
  thumbnail?: string
  content: any // Notion 블록 데이터
}
```

#### `getPostBySlug(slug: string)`
Slug로 특정 글을 조회합니다.

**반환**: `BlogPost`

#### `getPostsByCategory(category: string)`
특정 카테고리의 글을 조회합니다.

**반환**: `BlogPost[]`

#### `getPostsByTag(tag: string)`
특정 태그를 포함한 글을 조회합니다.

**반환**: `BlogPost[]`

#### `searchPosts(query: string)`
키워드로 글을 검색합니다.

**반환**: `BlogPost[]`

---

## 10. 성공 지표 (Success Metrics)

### 기능 완성도
- [ ] Notion API 연동 성공률: 100%
- [ ] 글 렌더링 정확도: 95% 이상
- [ ] 응답 시간: 1초 이내

### 성능 지표
- Lighthouse Score: 90 이상
- Core Web Vitals 충족
- Time to First Byte (TTFB): 500ms 이내

### 사용자 경험
- 모바일 최적화 완료
- 다크모드 지원
- 접근성 (WCAG 2.1 AA) 준수

---

## 11. 위험 요소 및 완화 계획

| 위험 | 가능성 | 심각도 | 완화 계획 |
|------|--------|--------|----------|
| Notion API 요청 한도 초과 | 중 | 중 | ISR 캐싱, 요청 최적화 |
| Notion 페이지 구조 변경 | 낮음 | 높음 | 타입스크립트 검증, 폴백 UI |
| 이미지 로딩 느림 | 중 | 중 | Next.js Image 최적화 |
| Notion 콘텐츠 렌더링 오류 | 중 | 중 | 에러 바운더리, 폴백 표시 |

---

## 12. 참고 자료

- [Notion API 문서](https://developers.notion.com/)
- [Next.js 15 공식 문서](https://nextjs.org/docs)
- [Tailwind CSS v4 문서](https://tailwindcss.com/docs)
- [shadcn/ui 문서](https://ui.shadcn.com/)
- [react-notion-x](https://github.com/NotionX/react-notion-x)

---

**작성일**: 2026-04-05
**버전**: 1.0
**상태**: 초안
