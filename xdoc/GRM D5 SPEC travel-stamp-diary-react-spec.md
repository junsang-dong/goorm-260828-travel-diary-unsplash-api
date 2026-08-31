# Travel Stamp Diary — React 여행 다이어리 앱 기술명세서

> 대상: 바이브코딩 입문자  
> 문서 유형: MVP 기획·빌드 명세서  
> 버전: 1.0.0 · 2026-08-28

## 1. 프로젝트 개요

### 1.1 프로젝트 한 줄 정의

사용자가 세계 주요 도시의 사진을 검색하고 여행 기록을 작성하면, 이를 **디지털 우표 형태의 여행 스탬프와 여행 기록북**으로 모아볼 수 있는 모바일 우선 React 웹앱이다.

### 1.2 문제 정의

여행 사진은 스마트폰 앨범에 흩어지고, 방문 도시와 감정·메모는 사진만으로 남기 어렵다. 기존 여행 앱은 예약·일정·지도 기능이 복잡하게 섞여 있어 짧은 추억을 기록하려는 사용자에게 부담이 될 수 있다.

### 1.3 해결 방식

```text
도시 선택 → Unsplash 사진 탐색 → 대표 사진 선택
→ 날짜·제목·메모 작성 → 여행 스탬프 생성
→ 기록북·스탬프 컬렉션·지도에서 다시 보기
```

### 1.4 목표 사용자

- 여행의 순간을 간단하고 아름답게 남기고 싶은 사용자
- 실제 사진이 없어도 가고 싶은 도시로 샘플 다이어리를 만들어보고 싶은 사용자
- React, API 호출, 상태 관리, CRUD를 한 프로젝트에서 연습하려는 바이브코딩 입문자

### 1.5 MVP 성공 기준

- 사용자가 3분 안에 첫 여행 기록을 만들 수 있다.
- 새로고침 후에도 저장한 기록이 유지된다.
- 국가·도시별 사진 검색과 선택이 정상 동작한다.
- 기록 추가·조회·수정·삭제의 CRUD 흐름이 완성된다.
- 모바일 375px부터 데스크톱 1440px까지 핵심 기능을 사용할 수 있다.

## 2. 참고 이미지에서 추출한 디자인 방향

### 핵심 콘셉트

- 여행 사진을 우표 테두리 안에 배치한 `Travel Stamp`
- 국가·도시별 스탬프 컬렉션
- 표지와 사진 카드로 구성된 여행 기록북
- 세계 지도 위에 방문 기록을 표시하는 추억 지도
- 흰색 여백, 검은 본문, 오렌지 포인트, 사진 중심의 감성적 디자인

### MVP에서 조정할 요소

| 참고 이미지 요소 | MVP 적용 | 후속 버전 |
| --- | --- | --- |
| 여행 스탬프 | 국가·도시·날짜가 표시된 CSS 카드 | 실제 우표 이미지 내보내기 |
| 여행 기록북 | 카드 목록과 상세 페이지 | 페이지 넘김 애니메이션·공동 편집 |
| 지도 | 도시 좌표 기반 마커 | 현재 위치·여행 경로·클러스터링 |
| 스탬프 카메라 | Unsplash 사진 선택으로 대체 | 사용자 사진 업로드·카메라 촬영 |
| 통계·레벨 | 방문 국가·도시·기록 수 | 배지·레벨·친구 기능 |

## 3. 범위

### 3.1 MVP 필수 기능

1. 홈 대시보드
2. 국가 및 도시 탐색
3. Unsplash 도시 사진 검색
4. 여행 기록 생성·조회·수정·삭제
5. 스탬프 컬렉션
6. 여행 기록 상세
7. 방문 도시 지도
8. 통계 요약
9. LocalStorage 저장
10. 로딩·빈 화면·API 오류 처리

### 3.2 MVP 제외 기능

- 회원가입 및 소셜 로그인
- 여러 사용자 간 공동 기록
- 사용자 사진 업로드 및 클라우드 저장
- GPS 자동 방문 인증
- 항공·숙박 예약 연동
- AI 여행기 자동 생성
- 푸시 알림과 결제

## 4. 기본 국가·도시 데이터

도시명은 UI에 한글과 영문을 함께 저장하고, Unsplash 검색에는 영문 검색어를 사용한다.

| 국가 | 국가 코드 | 주요 도시 | 대표 검색어 예시 |
| --- | --- | --- | --- |
| 대한민국 | KR | 서울, 부산, 제주, 경주, 전주 | `Seoul Korea travel` |
| 포르투갈 | PT | 리스본, 포르투, 신트라, 파루, 브라가 | `Lisbon Portugal travel` |
| 일본 | JP | 도쿄, 교토, 오사카, 삿포로, 후쿠오카, 나라 | `Kyoto Japan travel` |
| 중국 | CN | 베이징, 상하이, 시안, 청두, 항저우, 광저우 | `Shanghai China travel` |
| 노르웨이 | NO | 오슬로, 베르겐, 트롬쇠, 스타방에르, 올레순 | `Tromso Norway travel` |
| 아이슬란드 | IS | 레이캬비크, 비크, 아쿠레이리, 후사비크, 셀포스 | `Vik Iceland travel` |

각 도시 객체는 `id`, `countryCode`, `nameKo`, `nameEn`, `latitude`, `longitude`, `searchQuery`, `emoji`를 가진다.

## 5. 핵심 사용자 시나리오

### 시나리오 A — 첫 여행 기록 만들기

1. 사용자가 홈에서 `새 여행 기록`을 누른다.
2. 국가와 도시를 선택한다.
3. 앱이 해당 도시의 Unsplash 사진을 검색한다.
4. 사용자가 대표 사진 한 장을 선택한다.
5. 여행 날짜, 제목, 짧은 메모, 평점, 태그를 입력한다.
6. 미리보기에서 우표 형태의 카드를 확인한다.
7. 저장하면 컬렉션과 지도에 즉시 반영된다.

### 시나리오 B — 여행 추억 다시 보기

1. 사용자가 스탬프 컬렉션을 연다.
2. 국가 또는 도시로 필터링한다.
3. 스탬프를 선택해 상세 기록을 읽는다.
4. 수정 또는 삭제할 수 있다.

### 시나리오 C — 방문 도시 지도 보기

1. 사용자가 지도 화면을 연다.
2. 저장된 기록의 도시 좌표에 마커가 나타난다.
3. 마커를 선택하면 사진·도시·날짜가 표시된다.
4. `기록 열기`로 상세 화면으로 이동한다.

## 6. 화면 및 라우팅

| 경로 | 화면 | 핵심 구성요소 |
| --- | --- | --- |
| `/` | 홈 | Hero, 최근 기록, 통계, 새 기록 CTA |
| `/explore` | 도시 탐색 | 국가 탭, 도시 카드, 검색 |
| `/diaries/new` | 기록 작성 | 단계형 폼, 사진 선택, 스탬프 미리보기 |
| `/diaries/:id` | 기록 상세 | 대표 사진, 메타데이터, 메모, 수정·삭제 |
| `/diaries/:id/edit` | 기록 수정 | 기존 데이터가 채워진 폼 |
| `/stamps` | 스탬프 컬렉션 | 그리드, 국가 필터, 방문/미방문 상태 |
| `/map` | 추억 지도 | 지도, 마커, 기록 팝업 |
| `*` | Not Found | 홈 이동 버튼 |

### 모바일 하단 내비게이션

`Home / Explore / Add / Stamps / Map`

## 7. 기능 요구사항

### FR-01 국가·도시 탐색

- 기본 6개 국가와 주요 도시를 로컬 데이터로 제공한다.
- 국가 선택 시 해당 도시만 필터링한다.
- 한글·영문 도시명으로 검색할 수 있다.
- 도시 카드에는 대표 사진, 국가, 도시명, 기록 수를 표시한다.

### FR-02 Unsplash 사진 검색

- 검색식: `${city.nameEn} ${country.nameEn} travel landmark`
- `orientation=landscape`, `content_filter=high`, `per_page=12`를 기본값으로 사용한다.
- 검색 중 스켈레톤, 결과 없음, 네트워크 오류, 요청 한도 초과 상태를 구분한다.
- 사진에는 작가명과 Unsplash 링크를 노출한다.
- 선택한 사진의 `photoId`, URL, 대체 텍스트, 작가 정보, 관련 링크를 기록에 저장한다.
- 같은 도시의 검색 결과는 메모리에 캐싱하여 불필요한 요청을 줄인다.

### FR-03 기록 작성

- 필수: 국가, 도시, 시작일, 제목, 대표 사진
- 선택: 종료일, 메모, 평점 1~5, 동행자, 태그
- 제목 2~50자, 메모 최대 1,000자, 태그 최대 5개로 검증한다.
- 종료일은 시작일보다 빠를 수 없다.
- 저장 직전 스탬프 미리보기를 제공한다.

### FR-04 CRUD

- 생성 시 UUID와 `createdAt`, `updatedAt`을 기록한다.
- 상세 화면에서 수정과 삭제를 제공한다.
- 삭제 전 확인 대화상자를 표시한다.
- 저장·수정·삭제 완료 시 토스트 메시지를 표시한다.

### FR-05 스탬프 컬렉션

- 저장된 기록을 우표 모양의 반응형 그리드로 표시한다.
- 사진, 도시, 국가, 방문 날짜를 표시한다.
- 국가별 필터와 최신순·오래된순 정렬을 제공한다.
- 기록이 없는 도시는 잠긴 스탬프 실루엣으로 표현할 수 있다.

### FR-06 지도

- 저장된 도시의 위도·경도로 마커를 만든다.
- 동일 도시에 여러 기록이 있으면 개수를 표시한다.
- 지도 라이브러리는 `react-leaflet`과 OpenStreetMap 타일을 사용한다.
- 지도 로딩 실패 시 방문 도시 목록을 대체 UI로 제공한다.

### FR-07 통계

- 총 기록 수, 방문 국가 수, 방문 도시 수를 계산한다.
- 최근 여행 날짜를 표시한다.
- 계산값이므로 별도 저장하지 않고 기록 배열에서 파생한다.

## 8. 데이터 모델

```ts
type TravelDiary = {
  id: string;
  countryCode: "KR" | "PT" | "JP" | "CN" | "NO" | "IS";
  cityId: string;
  title: string;
  startDate: string;       // YYYY-MM-DD
  endDate?: string;
  note: string;
  rating?: 1 | 2 | 3 | 4 | 5;
  companions?: string;
  tags: string[];
  photo: {
    id: string;
    imageUrl: string;
    thumbUrl: string;
    altDescription: string;
    photographerName: string;
    photographerUrl: string;
    unsplashUrl: string;
  };
  createdAt: string;
  updatedAt: string;
};

type City = {
  id: string;
  countryCode: TravelDiary["countryCode"];
  nameKo: string;
  nameEn: string;
  latitude: number;
  longitude: number;
  searchQuery: string;
  emoji: string;
};
```

### LocalStorage

- Key: `travel-stamp-diary:v1`
- Value: `{ version: 1, diaries: TravelDiary[] }`
- JSON 파싱 실패 시 빈 배열로 복구하고 사용자에게 안내한다.
- 저장 구조가 바뀔 경우 `version` 기반 마이그레이션 함수를 둔다.

## 9. 기술 스택

| 영역 | 선택 기술 | 선택 이유 |
| --- | --- | --- |
| 앱 | React + Vite + TypeScript | 빠른 시작과 명확한 타입 학습 |
| 라우팅 | React Router | 화면별 URL과 상세 페이지 구성 |
| 스타일 | CSS Modules 또는 단일 `styles.css` | 입문자가 구조를 쉽게 이해 |
| 폼 | React Hook Form + Zod | 입력 상태와 검증 단순화 |
| 아이콘 | Lucide React | 가볍고 일관된 아이콘 |
| 지도 | React Leaflet + Leaflet | 공개 지도 기반 MVP 구현 |
| API | Unsplash REST API | 도시별 사진 검색 |
| 저장 | LocalStorage | 백엔드 없이 CRUD 경험 |
| 배포 | Vercel | Vite 정적 앱 배포가 간단 |

## 10. 권장 아키텍처와 파일 구조

```text
src/
├─ app/
│  ├─ App.tsx
│  └─ router.tsx
├─ components/
│  ├─ layout/AppLayout.tsx
│  ├─ diary/DiaryForm.tsx
│  ├─ diary/DiaryCard.tsx
│  ├─ stamp/StampCard.tsx
│  ├─ photo/PhotoPicker.tsx
│  └─ common/EmptyState.tsx
├─ pages/
│  ├─ HomePage.tsx
│  ├─ ExplorePage.tsx
│  ├─ DiaryCreatePage.tsx
│  ├─ DiaryDetailPage.tsx
│  ├─ DiaryEditPage.tsx
│  ├─ StampsPage.tsx
│  └─ MapPage.tsx
├─ services/
│  └─ unsplash.ts
├─ store/
│  └─ DiaryContext.tsx
├─ hooks/
│  ├─ useDiaries.ts
│  └─ useUnsplashPhotos.ts
├─ data/
│  ├─ countries.ts
│  └─ cities.ts
├─ types/
│  └─ index.ts
├─ utils/
│  ├─ storage.ts
│  └─ format.ts
└─ styles/
   ├─ globals.css
   └─ tokens.css
```

### 상태 흐름

```text
Page → Custom Hook → Context/Reducer → LocalStorage
Page → useUnsplashPhotos → Unsplash Service → Unsplash API
```

UI 컴포넌트에서 직접 LocalStorage나 외부 API를 호출하지 않는다.

## 11. Unsplash API 설계

### 환경 변수

```bash
VITE_UNSPLASH_ACCESS_KEY=your_access_key
```

`.env`는 Git에 커밋하지 않고 `.env.example`만 제공한다. 단, Vite의 `VITE_` 변수는 빌드 결과에서 노출될 수 있으므로 **Access Key만 사용하고 Secret Key는 절대 프런트엔드에 넣지 않는다**. 학습용 MVP 이후에는 서버리스 프록시로 전환한다.

### 요청 예시

```http
GET https://api.unsplash.com/search/photos
  ?query=Lisbon%20Portugal%20travel%20landmark
  &orientation=landscape
  &content_filter=high
  &page=1
  &per_page=12
Authorization: Client-ID {ACCESS_KEY}
Accept-Version: v1
```

### 앱 내부 응답 모델

```ts
type UnsplashPhoto = {
  id: string;
  width: number;
  height: number;
  altDescription: string;
  urls: { regular: string; small: string; thumb: string };
  photographer: { name: string; profileUrl: string };
  links: { html: string; downloadLocation: string };
};
```

외부 응답 전체를 UI에 전달하지 말고 `mapUnsplashPhoto()`에서 필요한 필드만 변환한다.

### 이용 규칙과 성능

- API가 반환한 Unsplash 이미지 URL을 직접 사용하고 임의 재호스팅하지 않는다.
- 이미지 URL의 `ixid` 파라미터를 유지한다.
- 사진 작가와 Unsplash 출처를 클릭 가능한 링크로 표시한다.
- 사용자가 사진을 실제 선택·저장하는 행위를 다운로드로 간주하는 경우 `download_location` 호출 정책을 적용한다.
- Demo 상태의 요청 한도를 고려해 검색 버튼 방식, 캐시, 디바운스를 사용한다.
- 썸네일 그리드는 `small` 또는 `thumb`, 상세 화면은 `regular`을 사용한다.

## 12. UI 디자인 시스템

### 스타일 원칙

- `Mobile First`, 사진이 주인공이 되는 넓은 여백
- 밝은 종이 질감의 배경과 진한 잉크색 텍스트
- 오렌지 CTA와 스카이블루 보조색
- 스탬프는 CSS `mask` 또는 반복 radial-gradient로 톱니형 테두리 표현
- 과도한 애니메이션 대신 150~250ms의 hover·press 전환 사용

### 디자인 토큰

```css
:root {
  --color-bg: #f7f4ee;
  --color-surface: #ffffff;
  --color-ink: #161616;
  --color-muted: #77736d;
  --color-accent: #ff6b35;
  --color-sky: #49bff2;
  --color-border: #e8e2d8;
  --radius-card: 24px;
  --shadow-card: 0 12px 30px rgba(35, 28, 20, 0.10);
}
```

### 반응형 기준

- 0~639px: 하단 내비게이션, 2열 스탬프
- 640~1023px: 3열 카드, 넓은 폼
- 1024px 이상: 상단 내비게이션, 4열 스탬프, 지도·목록 분할

### 접근성

- 모든 이미지에 의미 있는 `alt` 제공
- 아이콘 단독 버튼에 `aria-label` 제공
- 키보드로 모든 기능 사용 가능
- 포커스 스타일 제거 금지
- 일반 텍스트 명암비 4.5:1 이상
- 색상만으로 방문 여부를 전달하지 않음

## 13. 오류 및 예외 처리

| 상황 | 사용자 메시지 | 처리 |
| --- | --- | --- |
| API Key 없음 | 사진 서비스를 설정해 주세요 | 기본 플레이스홀더와 설정 안내 |
| 401/403 | 사진 서비스 인증을 확인해 주세요 | 재시도 비활성화, 로그 기록 |
| 429 | 잠시 후 다시 검색해 주세요 | 남은 시간 안내, 캐시 결과 유지 |
| 네트워크 오류 | 인터넷 연결을 확인해 주세요 | 재시도 버튼 |
| 검색 결과 없음 | 다른 도시명이나 검색어를 사용해 보세요 | 기본 도시 이미지 옵션 |
| LocalStorage 손상 | 저장 데이터를 복구하지 못했습니다 | 안전한 초기화 전 확인 |
| 지도 실패 | 지도를 불러오지 못했습니다 | 방문 도시 목록 표시 |

## 14. 비기능 요구사항

- 첫 화면의 주요 콘텐츠는 일반적인 모바일 네트워크에서 3초 내 표시를 목표로 한다.
- 이미지에 `loading="lazy"`, 고정 `aspect-ratio`, 적절한 크기의 URL을 적용한다.
- Lighthouse 목표: Performance 80+, Accessibility 90+, Best Practices 90+.
- TypeScript `strict` 모드를 사용하고 `any` 사용을 피한다.
- 환경변수, 저장 데이터, API 응답을 신뢰하지 않고 검증한다.
- 사용자 입력을 HTML로 직접 렌더링하지 않는다.
- 모바일 Safari와 최신 Chrome에서 핵심 흐름을 확인한다.

## 15. 구현 단계

### Step 01 — 프로젝트 초기화

- Vite React TypeScript 프로젝트 생성
- 라우터, 글로벌 스타일, 디자인 토큰 구성
- 국가·도시 정적 데이터 작성
- 완료 기준: 모든 빈 페이지 URL이 정상 렌더링됨

### Step 02 — 정적 UI

- 홈, 탐색, 작성 폼, 스탬프, 상세, 지도 레이아웃 구현
- 샘플 데이터로 모바일 반응형 확인
- 완료 기준: 외부 API 없이 전체 화면 이동 가능

### Step 03 — 데이터와 CRUD

- 타입, Context/Reducer, LocalStorage 저장 모듈 구현
- 생성·상세·수정·삭제 연결
- 완료 기준: 새로고침 후에도 CRUD 결과 유지

### Step 04 — Unsplash 연동

- 서비스 모듈, 검색 훅, 로딩·오류·빈 상태 구현
- 사진 선택과 출처 표시 연결
- 완료 기준: 6개 국가의 각 1개 도시 이상에서 사진 검색 성공

### Step 05 — 컬렉션과 지도

- 필터·정렬·통계 파생값 구현
- 도시 좌표 기반 지도 마커 구현
- 완료 기준: 기록 저장 즉시 컬렉션·통계·지도 동기화

### Step 06 — 품질 개선

- 폼 검증, 삭제 확인, 토스트, 접근성, 이미지 최적화
- 오류 시나리오 테스트
- 완료 기준: 콘솔 오류 없이 테스트셋 통과

### Step 07 — 배포

- GitHub 저장소 생성, README와 `.env.example` 작성
- Vercel 환경변수 설정 및 배포
- 모바일 실기기에서 확인
- 완료 기준: 공개 URL에서 End-to-End 흐름 성공

## 16. 테스트 계획

### 핵심 테스트셋

1. 서울 사진을 검색하고 새 기록을 저장한다.
2. 리스본 기록에 종료일·평점·태그를 추가한다.
3. 교토 기록을 수정하고 새로고침 후 유지 여부를 확인한다.
4. 베이징 기록 삭제 시 취소와 확인을 각각 시험한다.
5. 트롬쇠와 레이캬비크 기록이 지도에 표시되는지 확인한다.
6. 한 국가에 여러 도시 기록이 있을 때 통계를 확인한다.
7. 필수값이 비어 있을 때 저장이 차단되는지 확인한다.
8. 종료일이 시작일보다 빠를 때 오류가 표시되는지 확인한다.
9. 잘못된 API Key, 오프라인, 429 상태의 안내를 확인한다.
10. LocalStorage가 비어 있거나 손상된 경우 앱이 중단되지 않는지 확인한다.
11. 375px 화면에서 하단 내비게이션과 2열 스탬프를 확인한다.
12. 키보드만으로 사진 선택과 폼 저장이 가능한지 확인한다.

### 평가 기준

| 항목 | 목표 |
| --- | ---: |
| 기능 정확성 | 5점 만점 중 4점 이상 |
| 화면 완성도 | 4점 이상 |
| 오류 처리 | 4점 이상 |
| 접근성 | 4점 이상 |
| 모바일 사용성 | 4점 이상 |

## 17. 완료 정의

- [ ] 주요 6개 국가와 도시 데이터가 제공된다.
- [ ] Unsplash 사진 검색·선택·출처 표시가 동작한다.
- [ ] 여행 기록 CRUD와 LocalStorage 영속화가 동작한다.
- [ ] 스탬프 컬렉션, 기록 상세, 통계, 지도가 연결된다.
- [ ] 모바일·태블릿·데스크톱에 대응한다.
- [ ] 로딩·빈 화면·오류 상태가 구현된다.
- [ ] 테스트셋을 통과하고 공개 URL에 배포된다.
- [ ] README에 설치, 환경변수, 실행, 배포 방법이 정리된다.

## 18. V2 확장 로드맵

1. Supabase 로그인·PostgreSQL·사진 업로드
2. 사용자 사진으로 스탬프 만들기
3. AI 여행기·제목·태그 생성
4. 여행 경로와 일정 타임라인
5. 공동 여행 기록과 초대
6. 공개 여행북 링크 및 이미지/PDF 내보내기
7. PWA 설치, 오프라인 작성, 다국어 지원

## 19. 바이브코딩 에이전트용 시작 프롬프트

```text
첨부된 Travel Stamp Diary 기술명세서를 기준으로 React + Vite + TypeScript 앱을 구현해줘.

우선 전체를 한 번에 만들지 말고 다음 순서로 작업해줘.
1. 현재 작업환경과 명세 확인
2. 구현 계획 및 파일 구조 제안
3. 프로젝트 초기화와 라우팅
4. 샘플 데이터 기반 정적 UI
5. LocalStorage 기반 CRUD
6. Unsplash API 연동
7. 스탬프 컬렉션과 지도
8. 오류 처리·테스트·배포 준비

각 단계마다 변경 파일, 실행 방법, 확인 결과를 알려주고 실제 빌드 오류를 해결한 뒤 다음 단계로 진행해줘.
UI 컴포넌트에서 API나 LocalStorage를 직접 호출하지 말고 service, hook, store 계층을 분리해줘.
모바일 우선으로 구현하고 Unsplash 작가 출처와 API 이용 규칙을 지켜줘.
```

## 20. 참고 자료

- Unsplash API 공식 문서: https://unsplash.com/documentation
- React 공식 문서: https://react.dev/
- Vite 공식 문서: https://vite.dev/
- React Router 공식 문서: https://reactrouter.com/
- Leaflet 공식 문서: https://leafletjs.com/

---

Developed by Jun · NextPlatform | React · Vite · TypeScript · Vercel  
Built with Cursor · SPEC with ChatGPT | Version 1.0.0 · © 2026
