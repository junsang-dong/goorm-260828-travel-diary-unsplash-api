# Travel Stamp Diary

세계 주요 도시의 Unsplash 사진으로 여행 기록을 만들고, 디지털 우표·지도·통계로 모아보는 React 웹앱입니다.

> 기술명세: [`xdoc/GRM D5 SPEC travel-stamp-diary-react-spec.md`](xdoc/GRM%20D5%20SPEC%20travel-stamp-diary-react-spec.md)

## 이번 작업 요약

명세서(MVP v1.0.0)를 기준으로 **그린필드 상태에서 전체 앱을 구현**했습니다.

### 구현된 주요 기능

| 영역 | 내용 |
|------|------|
| **프로젝트 초기화** | Vite + React 19 + TypeScript (`strict`), React Router |
| **화면 (7개 + 404)** | 홈, 도시 탐색, 기록 작성/상세/수정, 스탬프 컬렉션, 추억 지도 |
| **정적 데이터** | 6개국 · 32개 도시 (좌표, 검색어, emoji) |
| **Unsplash 연동** | 도시별 사진 검색·선택, 작가·출처 표시, 메모리 캐시 |
| **CRUD** | 생성·조회·수정·삭제, LocalStorage 영속화 (`travel-stamp-diary:v1`) |
| **스탬프 UI** | CSS 톱니형(perforated) 테두리, 미방문 도시 잠금 카드 |
| **지도** | react-leaflet + OpenStreetMap, 마커·팝업, 타일 실패 시 목록 대체 UI |
| **통계** | 총 기록 수, 방문 국가/도시 수, 최근 여행일 (기록 배열에서 파생) |
| **폼 검증** | React Hook Form + Zod (제목·날짜·태그·평점 등) |
| **UX** | 토스트, 빈 화면, 스켈레톤, Storage 손상 안내 배너 |
| **반응형** | 모바일 하단 내비 / 데스크톱 상단 내비, 375px~1440px 대응 |
| **배포 준비** | `vercel.json` SPA 라우팅, `.env.example`, README |

### 아키텍처

UI 컴포넌트에서 LocalStorage·Unsplash API를 **직접 호출하지 않고** 계층을 분리했습니다.

```
Page → Hook → Context/Reducer → LocalStorage
Page → useUnsplashPhotos → unsplash.ts → Unsplash API
```

## 오류 수정 사항

빌드·실행 과정에서 발견·수정한 항목입니다.

| # | 문제 | 수정 |
|---|------|------|
| 1 | `StorageWarning` 모듈 경로 오류 (`../store/...`) | `../../store/DiaryContext`로 수정 |
| 2 | `DiaryForm` `tags` 타입 충돌 (`string` vs `string[]`) | `DiarySubmitValues` 타입 분리, submit 시 필드 명시 조립 |
| 3 | `rating` Zod/TS 타입 불일치 (`number \| ""`) | 빈 문자열 처리 후 `1\|2\|3\|4\|5`로 변환 |
| 4 | `addDiary` UUID 이중 생성 (반환 id ≠ 저장 id) | Context에서 id·타임스탬프 한 번만 생성 후 dispatch |
| 5 | `BottomNav` Lucide `strokeWidth` 잘못된 prop | 정적 `size={22}`로 수정 |
| 6 | `MapPage` 미사용 `setMapError` (TS6133) | 제거 후 `MapFallbackList` + 타일 `tileerror` 핸들러로 대체 |
| 7 | 비어 있지 않은 워크스pace에서 Vite scaffold 실패 | `package.json`·설정 파일 수동 구성으로 초기화 |

## 기술 스택

- React 19 + Vite + TypeScript
- React Router, React Hook Form + Zod
- Lucide React, react-leaflet + OpenStreetMap
- Unsplash REST API, LocalStorage

## 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

```bash
cp .env.example .env
```

[Unsplash Developers](https://unsplash.com/developers)에서 Access Key를 발급받아 설정합니다.

```bash
VITE_UNSPLASH_ACCESS_KEY=your_access_key
```

> Access Key만 사용하세요. Secret Key는 프론트엔드에 넣지 마세요.

### 3. 개발 서버 실행

```bash
npm run dev
# 특정 포트 예시
npm run dev -- --port 5191
```

브라우저에서 `http://localhost:5173` (또는 지정한 포트)으로 접속합니다.

### 4. 프로덕션 빌드

```bash
npm run build
npm run preview
```

## 주요 화면

| 경로 | 설명 |
|------|------|
| `/` | 홈 — 최근 기록, 통계 |
| `/explore` | 국가·도시 탐색 |
| `/diaries/new` | 새 여행 기록 작성 (도시 → 사진 → 메타 → 미리보기) |
| `/diaries/:id` | 기록 상세 |
| `/diaries/:id/edit` | 기록 수정 |
| `/stamps` | 스탬프 컬렉션 (필터·정렬·잠금) |
| `/map` | 방문 도시 지도 |

## 데이터 저장

- LocalStorage 키: `travel-stamp-diary:v1`
- 형식: `{ version: 1, diaries: TravelDiary[] }`
- 새로고침 후에도 기록이 유지됩니다.

## Vercel 배포

1. GitHub 저장소에 푸시합니다.
2. [Vercel](https://vercel.com)에서 프로젝트를 Import합니다.
3. Environment Variables에 `VITE_UNSPLASH_ACCESS_KEY`를 추가합니다.
4. Deploy 후 모바일에서 E2E 흐름을 확인합니다.

## 저장소

- GitHub: [junsang-dong/goorm-260828-travel-diary-unsplash-api](https://github.com/junsang-dong/goorm-260828-travel-diary-unsplash-api)

## 라이선스

학습용 MVP · © 2026 NextPlatform
