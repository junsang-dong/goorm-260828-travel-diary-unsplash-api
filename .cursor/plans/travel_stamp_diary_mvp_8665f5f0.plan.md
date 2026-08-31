---
name: Travel Stamp Diary MVP
overview: 그린필드 상태인 워크스페이스에 기술명세서를 기준으로 React + Vite + TypeScript 기반 Travel Stamp Diary MVP를 7단계로 구현합니다. Unsplash 사진 검색, LocalStorage CRUD, 스탬프 컬렉션, 지도, 통계를 포함합니다.
todos:
  - id: step-01-init
    content: Vite React TS 프로젝트 초기화, 의존성 설치, 라우팅·디자인 토큰·국가/도시 데이터
    status: completed
  - id: step-02-static-ui
    content: AppLayout, StampCard, DiaryCard 등 컴포넌트 및 7개 페이지 정적 UI (샘플 데이터)
    status: completed
  - id: step-03-crud
    content: DiaryContext, storage.ts, useDiaries, DiaryForm(Zod), CRUD·토스트·삭제 확인
    status: completed
  - id: step-04-unsplash
    content: unsplash.ts 서비스, useUnsplashPhotos 훅, PhotoPicker 연동 및 오류 처리
    status: completed
  - id: step-05-collection-map
    content: 스탬프 컬렉션 필터/정렬, 통계 파생, react-leaflet 지도 마커
    status: completed
  - id: step-06-qa
    content: 테스트셋 12항목 검증, 접근성·오류 시나리오, README 작성
    status: in_progress
  - id: step-07-deploy
    content: Git 초기화, Vercel 배포, 환경변수 설정 (사용자 요청 시)
    status: pending
isProject: false
---

# Travel Stamp Diary MVP 구현 계획

## 현재 상태

- 워크스페이스: [`xdoc/GRM D5 SPEC travel-stamp-diary-react-spec.md`](xdoc/GRM%20D5%20SPEC%20travel-stamp-diary-react-spec.md) 명세서만 존재
- React 앱, `package.json`, `src/`, Git 저장소 **없음**
- 첨부 이미지(TripMemo 스타일)는 **디자인 참고용**이며, MVP에서는 카메라·레벨·공동편집은 제외하고 Unsplash 사진 선택으로 대체

## 목표 아키텍처

```mermaid
flowchart TB
  subgraph ui [UI Layer]
    Pages[Pages]
    Components[Components]
  end
  subgraph logic [Logic Layer]
    Hooks[Custom Hooks]
    Context[DiaryContext Reducer]
  end
  subgraph data [Data Layer]
    Storage[storage.ts LocalStorage]
  end
  subgraph external [External]
    Unsplash[unsplash.ts API]
  end
  Pages --> Hooks
  Components --> Hooks
  Hooks --> Context
  Hooks --> Unsplash
  Context --> Storage
```

**원칙:** UI 컴포넌트에서 LocalStorage·Unsplash API를 직접 호출하지 않음

## 기술 스택 (명세 §9)

| 영역 | 선택 |
|------|------|
| 빌드 | Vite + React + TypeScript (`strict`) |
| 라우팅 | React Router v6 |
| 스타일 | `styles/globals.css` + `tokens.css` (명세 권장 구조) |
| 폼 | React Hook Form + Zod |
| 아이콘 | Lucide React |
| 지도 | react-leaflet + OpenStreetMap |
| API | Unsplash REST (`VITE_UNSPLASH_ACCESS_KEY`) |
| 저장 | LocalStorage (`travel-stamp-diary:v1`) |

## 목표 파일 구조

```
src/
├── app/App.tsx, router.tsx
├── components/
│   ├── layout/AppLayout.tsx, BottomNav.tsx
│   ├── diary/DiaryForm.tsx, DiaryCard.tsx
│   ├── stamp/StampCard.tsx
│   ├── photo/PhotoPicker.tsx
│   └── common/EmptyState.tsx, Toast.tsx, Skeleton.tsx
├── pages/ (7개 화면 + NotFound)
├── services/unsplash.ts
├── store/DiaryContext.tsx
├── hooks/useDiaries.ts, useUnsplashPhotos.ts, useStats.ts
├── data/countries.ts, cities.ts
├── types/index.ts
├── utils/storage.ts, format.ts, stats.ts
└── styles/globals.css, tokens.css
```

## 라우팅 및 내비게이션

| 경로 | 화면 |
|------|------|
| `/` | 홈 (Hero, 최근 기록, 통계, CTA) |
| `/explore` | 국가 탭 + 도시 카드 + 검색 |
| `/diaries/new` | 단계형 기록 작성 (도시 → 사진 → 메타 → 미리보기) |
| `/diaries/:id` | 기록 상세 (수정·삭제) |
| `/diaries/:id/edit` | 기록 수정 |
| `/stamps` | 우표 그리드 + 국가 필터 + 잠금 상태 |
| `/map` | react-leaflet 마커 + 팝업 |
| `*` | Not Found |

하단 내비: `Home / Explore / Add / Stamps / Map` (640px 미만), 1024px 이상은 상단 내비

## 디자인 방향 (이미지 + 명세 §12)

- 배경 `#f7f4ee`, 본문 `#161616`, CTA `#ff6b35`, 보조 `#49bff2`
- **스탬프 카드:** CSS `mask-image` 또는 radial-gradient로 톱니형( perforated ) 테두리
- 모바일 우선: 375px 2열 스탬프 → 태블릿 3열 → 데스크톱 4열
- 사진 중심 레이아웃, 150~250ms hover/press 전환

## Step 01 — 프로젝트 초기화 및 라우팅

**작업:**
- 루트에 `npm create vite@latest . -- --template react-ts` 실행 (기존 `xdoc/` 유지)
- 의존성 설치: `react-router-dom`, `react-hook-form`, `zod`, `@hookform/resolvers`, `lucide-react`, `leaflet`, `react-leaflet`, `uuid`
- `leaflet` CSS import, `.env.example` 생성 (`VITE_UNSPLASH_ACCESS_KEY`)
- [`src/styles/tokens.css`](src/styles/tokens.css), [`src/styles/globals.css`](src/styles/globals.css) 디자인 토큰 적용
- [`src/data/countries.ts`](src/data/countries.ts), [`src/data/cities.ts`](src/data/cities.ts): 명세 §4의 6개국·도시 데이터 (좌표, `searchQuery`, emoji 포함)
- [`src/types/index.ts`](src/types/index.ts): `TravelDiary`, `City`, `UnsplashPhoto` 타입
- [`src/app/router.tsx`](src/app/router.tsx): 7개 라우트 + `AppLayout` 래핑
- 각 페이지 플레이스홀더 컴포넌트 생성

**완료 기준:** `npm run dev`로 모든 URL 정상 렌더링

## Step 02 — 정적 UI (샘플 데이터)

**작업:**
- [`src/components/layout/AppLayout.tsx`](src/components/layout/AppLayout.tsx): 반응형 하단/상단 내비
- [`src/components/stamp/StampCard.tsx`](src/components/stamp/StampCard.tsx): 우표 톱니 테두리 + 사진 + 도시/날짜
- [`src/components/diary/DiaryCard.tsx`](src/components/diary/DiaryCard.tsx): 홈·탐색용 카드
- [`src/components/common/EmptyState.tsx`](src/components/common/EmptyState.tsx)
- 각 페이지 레이아웃 구현 (샘플 `TravelDiary[]` 하드코딩):
  - **HomePage:** Hero, 최근 3건, 통계 카드, "새 여행 기록" CTA
  - **ExplorePage:** 국가 탭, 도시 검색, 도시 카드 그리드
  - **DiaryCreatePage:** 4단계 폼 UI (도시 선택 → 사진 그리드 → 메타 입력 → 스탬프 미리보기)
  - **StampsPage:** 2열 그리드, 국가 필터, 잠긴 도시 실루엣
  - **MapPage:** 지도 영역 + 마커 팝업 UI (정적)
  - **DiaryDetailPage / DiaryEditPage:** 상세·수정 레이아웃

**완료 기준:** API·저장 없이 전체 화면 이동 및 모바일 반응형 확인

## Step 03 — 데이터 계층 및 CRUD

**작업:**
- [`src/utils/storage.ts`](src/utils/storage.ts): `loadDiaries()`, `saveDiaries()`, JSON 파싱 실패 복구, `version` 마이그레이션 훅
- [`src/store/DiaryContext.tsx`](src/store/DiaryContext.tsx): `useReducer` (ADD/UPDATE/DELETE/LOAD)
- [`src/hooks/useDiaries.ts`](src/hooks/useDiaries.ts): CRUD + `getByCity`, `getByCountry` 파생 쿼리
- [`src/components/diary/DiaryForm.tsx`](src/components/diary/DiaryForm.tsx): React Hook Form + Zod 스키마
  - 필수: 국가, 도시, 시작일, 제목(2~50자), 대표 사진
  - 선택: 종료일, 메모(≤1000자), 평점 1~5, 동행자, 태그(≤5)
  - 종료일 ≥ 시작일 검증
- 페이지 연결: 생성 → 상세 → 수정 → 삭제(confirm dialog)
- [`src/components/common/Toast.tsx`](src/components/common/Toast.tsx): 저장/수정/삭제 피드백

**완료 기준:** 새로고침 후 CRUD 결과 LocalStorage 유지

## Step 04 — Unsplash API 연동

**작업:**
- [`src/services/unsplash.ts`](src/services/unsplash.ts):
  - `searchPhotos(query, page)` → `mapUnsplashPhoto()` 변환
  - 검색식: `${city.nameEn} ${country.nameEn} travel landmark`
  - 파라미터: `orientation=landscape`, `content_filter=high`, `per_page=12`
  - 오류 분기: 401/403, 429, 네트워크, API Key 없음
  - `triggerDownload(downloadLocation)` (사진 선택 시)
- [`src/hooks/useUnsplashPhotos.ts`](src/hooks/useUnsplashPhotos.ts): 메모리 캐시(Map), 로딩/에러 상태
- [`src/components/photo/PhotoPicker.tsx`](src/components/photo/PhotoPicker.tsx):
  - 스켈레톤, 빈 결과, 재시도 UI
  - 작가명 + Unsplash 출처 링크 표시
  - `loading="lazy"`, thumb/small URL 사용
- DiaryCreatePage/DiaryEditPage에 PhotoPicker 연결

**사전 준비:** [Unsplash Developers](https://unsplash.com/developers)에서 Access Key 발급 → `.env`에 설정

**완료 기준:** 6개국 각 1개 도시 이상 사진 검색·선택·저장 성공

## Step 05 — 컬렉션, 통계, 지도

**작업:**
- [`src/utils/stats.ts`](src/utils/stats.ts): 총 기록 수, 방문 국가/도시 수, 최근 여행일 (기록 배열에서 파생)
- [`src/hooks/useStats.ts`](src/hooks/useStats.ts)
- **StampsPage:** 국가 필터, 최신순/오래된순 정렬, 미방문 도시 잠금 카드
- **MapPage:** `react-leaflet` + OSM 타일
  - 도시 좌표 기반 마커, 동일 도시 다중 기록 시 개수 배지
  - 마커 클릭 → 사진·도시·날짜 팝업 → "기록 열기" 링크
  - 지도 로드 실패 시 방문 도시 목록 대체 UI
- HomePage 통계·최근 기록을 실제 데이터로 교체

**완료 기준:** 기록 저장 즉시 스탬프·통계·지도 동기화

## Step 06 — 품질 개선 및 테스트

**작업:**
- 명세 §16 테스트셋 12항목 수동 검증
- 접근성: `aria-label`, 의미 있는 `alt`, 키보드 포커스, 색상 외 방문 상태 표시(잠금 아이콘+텍스트)
- 오류 시나리오: API Key 없음, 오프라인, 429, LocalStorage 손상
- `npm run build` 타입·빌드 오류 해결
- [`README.md`](README.md): 설치, 환경변수, 실행, 배포 방법

## Step 07 — 배포 (선택)

- Git 초기화 및 GitHub 푸시
- Vercel 배포 + `VITE_UNSPLASH_ACCESS_KEY` 환경변수 설정
- 모바일 실기기 E2E 확인

## 핵심 데이터 모델 (구현 시 그대로 사용)

```ts
type TravelDiary = {
  id: string;
  countryCode: "KR" | "PT" | "JP" | "CN" | "NO" | "IS";
  cityId: string;
  title: string;
  startDate: string;
  endDate?: string;
  note: string;
  rating?: 1 | 2 | 3 | 4 | 5;
  companions?: string;
  tags: string[];
  photo: { id, imageUrl, thumbUrl, altDescription,
           photographerName, photographerUrl, unsplashUrl };
  createdAt: string;
  updatedAt: string;
};
```

LocalStorage: `{ version: 1, diaries: TravelDiary[] }` — key `travel-stamp-diary:v1`

## 리스크 및 주의사항

- **Unsplash Rate Limit:** Demo 키는 시간당 50회 — 검색 버튼 방식 + 메모리 캐시 필수
- **API Key 노출:** `VITE_` 변수는 빌드에 포함됨 — 학습용 MVP 한정, V2에서 서버리스 프록시 권장
- **Leaflet SSR:** Vite SPA이므로 문제 없음, `MapPage`는 dynamic import 또는 `useEffect` 내 마운트 처리
- **Vite 초기화:** 기존 `xdoc/` 폴더와 충돌 없도록 루트에 생성 후 불필요 기본 파일만 정리

## 구현 순서 요약

```mermaid
flowchart LR
  S1[Step01 Init] --> S2[Step02 Static UI]
  S2 --> S3[Step03 CRUD]
  S3 --> S4[Step04 Unsplash]
  S4 --> S5[Step05 Collection Map]
  S5 --> S6[Step06 QA]
  S6 --> S7[Step07 Deploy]
```

각 단계 완료 후 `npm run dev` / `npm run build`로 빌드 오류를 해결한 뒤 다음 단계로 진행합니다.
