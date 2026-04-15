# Steam Store — 디자인 가이드

> 분석 대상: https://store.steampowered.com/?l=koreana  
> 분석 일자: 2026-04-14  
> 소스: 실제 CSS (`store.fastly.steamstatic.com/public/css/v6/store.css`)

---

## 1. 색상 팔레트 (Color Palette)

### 1.1 기본 팔레트

| 역할 | 색상명 | Hex | 설명 |
|------|--------|-----|------|
| 페이지 배경 | Dark Navy | `#1b2838` | 메인 배경색 |
| 헤더/푸터 배경 | Deep Black | `#171a21` | 최상단·하단 영역 |
| 카드 배경 | Charcoal | `#2c2d34` | 게임 카드 내부 |
| 태그 배경 | Slate | `#384959` | 태그, 뱃지 영역 |
| 할인 가격 배경 | Dark Teal | `#344654` | 할인 블록 우측 |
| 검색창 배경 | Ocean | `#316282` | 검색 인풋 |
| 할인율 배경 | Dark Green | `#4c6b22` | 퍼센트 배지 배경 |
| 카드 그라데이션 시작 | Mid Slate | `#3D4856` | 캡슐 카드 그라데이션 |
| 카드 그라데이션 끝 | Dark Blue-Gray | `#283645` | 캡슐 카드 그라데이션 |

### 1.2 텍스트 팔레트

| 역할 | Hex | 설명 |
|------|-----|------|
| 기본 텍스트 | `#c6d4df` / `#c7d5e0` | 본문, 게임명 |
| 링크 기본 | `#ffffff` | 기본 링크 |
| 링크 호버 | `#66c0f4` / `#67c1f5` | 호버 상태 링크 |
| 강조 텍스트 | `#1a9fff` | 주요 강조 |
| 서브 텍스트 | `#61686D` | 설명, 부제목 |
| 푸터 링크 | `#C6D4DF` | 푸터 내 링크 |
| 네비게이션 | `#d9dadd` | 탭 레이블 |

### 1.3 상태 색상 (State Colors)

| 역할 | Hex | 설명 |
|------|-----|------|
| 할인율 텍스트 | `#BEEE11` | 라임 그린, 할인 % |
| 할인 최종가 | `#BEEE11` | 할인된 가격 |
| 원가 취소선 | `#626366` | 스트라이크 가격 |
| 위시리스트 버튼 | `rgba(255,255,255,0.4)` | 회색 계열 |
| 카트 버튼 | `rgba(164,208,7,0.4)` | 녹색 계열 |
| 이벤트 강조 | `rgb(255,212,26)` | 황금색 (이벤트) |
| 이벤트 배경 | `rgb(168,28,28)` | 빨간색 (이벤트) |

### 1.4 오버레이 & 그림자

```css
/* 카드 오버레이 */
background: rgba(0, 0, 0, 0.2);       /* 탭 아이템 기본 */
background: rgba(0, 0, 0, 0.4);       /* 탭 아이템 호버 */
background-color: #000000AA;          /* 모바일 드로워 오버레이 */

/* 박스 섀도 */
box-shadow: 0 0 3px rgba(0,0,0,0.4);  /* 네비게이션 바 */
box-shadow: 1px 1px 0px rgba(255,255,255,0.2); /* 검색창 하이라이트 */
```

---

## 2. 타이포그래피 (Typography)

### 2.1 폰트 패밀리

```css
/* 주력 폰트 */
font-family: "Motiva Sans", Arial, Helvetica, sans-serif;

/* 푸터 전용 */
font-family: Arial, Helvetica, sans-serif;
```

> **Motiva Sans** — Valve 자체 제작 커스텀 산세리프 폰트. Arial을 폴백으로 사용.

### 2.2 크기 체계

| 요소 | 크기 | 굵기 | 설명 |
|------|------|------|------|
| 페이지 헤더 (h1) | `34px` | `700` | 섹션 대제목 |
| 섹션 헤더 (h2) | `14px` | `700` | 소제목 |
| 서브 헤더 (h3) | `22px` | 기본 | 중간 제목 |
| 모바일 헤더 | `24px` | `700` | 600px 이하 |
| 게임명 카드 | `13px` | 기본 | 캡슐 카드 제목 |
| 탭 아이템명 | `1.25em` | 기본 | 리스트 게임명 |
| 네비게이션 탭 | `13px` | `bold` | 상단 메뉴 |
| 헤더 버튼 | `11px` | 기본 | 액션 버튼 레이블 |
| 본문 | `12px` | 기본 | 일반 텍스트 |
| 푸터 링크 | `13px` | 기본 | 푸터 내 링크 |

### 2.3 행간 & 간격

```css
line-height: 18px;    /* 게임명 리스트 */
line-height: 16px;    /* 할인 가격 */
line-height: 20px;    /* 헤더 버튼 */
line-height: 33px;    /* 네비게이션 탭 */
line-height: 35px;    /* 네비게이션 바 높이 */
```

---

## 3. 레이아웃 (Layout)

### 3.1 컨테이너

```css
/* 메인 페이지 컨텐츠 */
body.v6 .page_content {
  max-width: 940px;
  width: auto;
  margin: 0 auto;
}

/* 푸터 컨텐츠 */
body.v6 #footer .footer_content {
  width: 940px;
  margin: 0 auto;
  padding-top: 16px;
}
```

> 기본 컨테이너 너비: **940px** (고정폭 레거시 스타일)

### 3.2 2단 그리드 (좌/우 컬럼)

```css
div.leftcol {
  width: 65%;
  float: left;
}
div.leftcol.large {
  width: 73%;
}
div.rightcol {
  width: 308px;
  margin-left: 14px;
  float: right;
}
div.rightcol.small {
  min-width: 220px;
  width: calc(27% - 14px);
}
```

### 3.3 클러스터(Cluster) 레이아웃

```css
/* 2개짜리 대형 클러스터 */
.large_cluster_content_twoup {
  position: relative;
  width: 940px;
  height: 254px;
  overflow: hidden;
  margin-top: 15px;
  margin-bottom: 20px;
}

/* 대형 캡슐 카드 */
.large_cap {
  width: 467px;
  height: 252px;
  border: 1px solid #4D4B49;
}
```

### 3.4 반응형 브레이크포인트

| 구간 | 픽셀 | 변화 |
|------|------|------|
| 데스크톱 | > 910px | 2컬럼 고정폭 |
| 태블릿 | ≤ 910px | 1컬럼, margin: 0 2% |
| 모바일 | ≤ 600px | h2 24px 축소, 탭 자동 너비 |

```css
@media screen and (max-width: 910px) {
  html.responsive .leftcol,
  html.responsive .rightcol {
    float: none;
    width: auto;
    margin-left: 0;
  }
  /* 캐러셀 → 수평 스크롤 전환 */
  html.responsive .carousel_items:not(.no_paging) {
    display: flex;
    flex-wrap: nowrap;
    overflow-x: scroll;
    padding-bottom: 21px;
  }
  /* 헤더 숨김 → 모바일 오버레이 전환 */
  html.responsive #store_header { display: none; }
}
```

---

## 4. 섹션 구성 (Section Architecture)

```
┌──────────────────────────────────────────────────────┐
│  GLOBAL HEADER  (#171a21)                            │
│  - Steam 로고 + 메인 메뉴 + 검색 + 로그인 버튼        │
├──────────────────────────────────────────────────────┤
│  STORE NAV BAR  (그라데이션 #3e6796 → #0f216e)       │
│  - 홈 / 맞춤 대기열 / 신규 출시 / 인기 / 할인 탭       │
├──────────────────────────────────────────────────────┤
│  HERO / FEATURED CAROUSEL  (#1b2838)                 │
│  - 피처드 게임 대형 배너 + 오른쪽 서브 게임 목록        │
├──────────────────────────────────────────────────────┤
│  MAIN CONTENT (max-width: 940px)                     │
│  ┌────────────────────────┐  ┌────────────────────┐  │
│  │  LEFT COL (65% / 73%) │  │  RIGHT COL (308px) │  │
│  │  - 추천 섹션 클러스터   │  │  - 큐레이션 목록   │  │
│  │  - 게임 카드 그리드     │  │  - 특별 행사       │  │
│  │  - 카테고리 탭 슬라이더 │  │  - 뉴스/업데이트   │  │
│  └────────────────────────┘  └────────────────────┘  │
├──────────────────────────────────────────────────────┤
│  CATEGORY SECTIONS  (반복 패턴)                       │
│  - 섹션 헤더 + "전체 보기" 링크                       │
│  - 가로 스크롤 캡슐 카드 목록                         │
├──────────────────────────────────────────────────────┤
│  FOOTER  (#171a21)                                   │
│  - Valve 로고 + 법적 고지 + 링크 목록 (flex)          │
└──────────────────────────────────────────────────────┘
```

### 4.1 네비게이션 바

```css
#store_nav_area {
  position: absolute;
  left: 0; right: 0;
  top: 24px;
  height: 49px;
}
.store_nav_bg {
  height: 35px;
  margin: 7px 0;
  background: linear-gradient(90deg,
    rgba(62,103,150,0.919) 11.38%,
    rgba(58,120,177,0.8) 25.23%,
    rgb(15,33,110) 100%);
  box-shadow: 0 0 3px rgba(0,0,0,0.4);
}
```

### 4.2 피처드 히어로 (Featured Carousel)

- 대형 가로 슬라이더
- 자동 재생 + 수동 전환 (좌우 화살표)
- 우측에 5개 내외 서브 게임 리스트

### 4.3 카테고리 섹션

- 섹션 헤더: 대문자 레이블 + 우측 "전체 보기" 링크
- `.store_capsule` 카드 가로 나열 (229px × N개)
- 카드 우측 8px 간격

---

## 5. 컴포넌트 패턴 (Component Patterns)

### 5.1 캡슐 카드 (Store Capsule)

```css
.store_capsule {
  display: inline-block;
  position: relative;
  vertical-align: top;
  width: 229px;
  background: radial-gradient(62.67% 62.67% at 62.67% 100%,
              #3D4856 0%, #283645 100%);
  margin-right: 8px;
}
.store_capsule:hover {
  background: radial-gradient(62.67% 62.67% at 62.67% 100%,
              #6B737D 0%, #3B4955 100%);
}
.store_capsule .title {
  color: #c7d5e0;
  font-size: 13px;
  padding: 3px;
}
```

**구조:**
```
┌─────────────────────┐
│   커버 이미지 (헤더)  │  460×215px (capsule_image)
├─────────────────────┤
│  게임 타이틀          │  13px, #c7d5e0
│  태그 목록            │  인라인 배지
│  ┌──────┬──────────┐│
│  │ -30% │ ₩22,000 ││  할인 블록
│  └──────┴──────────┘│
└─────────────────────┘
```

### 5.2 탭 아이템 (Tab Item — 리스트형)

```css
.tab_item {
  display: block;
  background: rgba(0,0,0,0.2);
  height: 69px;
  margin-bottom: 5px;
  padding-left: 198px;    /* 썸네일 너비 */
}
.tab_item:hover { background: rgba(0,0,0,0.4); }

.tab_item_name {
  color: #c7d5e0;
  font-size: 1.25em;
  line-height: 18px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 0.25s;
}
```

**구조:**
```
┌────────────────────────────────────────────────────┐
│ [썸네일 198px] 게임명                  -30%  ₩9,800 │
│               태그1  태그2                          │
└────────────────────────────────────────────────────┘
```

### 5.3 할인 블록 (Discount Block)

```css
.discount_block {
  display: flex;
}
.discount_prices {
  display: flex;
  background: #344654;
  flex-direction: column;
  align-items: flex-end;
  justify-content: center;
  padding-left: 4px;
}
.discount_pct {
  font-weight: 500;
  color: #BEEE11;
  background: #4c6b22;
}
.discount_original_price {
  text-decoration: line-through;
  color: #626366;
}
.discount_final_price {
  color: #BEEE11;
  font-size: 15px;
  line-height: 16px;
}
```

**시각 패턴:**
```
┌───────┬──────────────┐
│ -30%  │  ~~₩32,000~~ │   배지: #4c6b22 배경 / #BEEE11 텍스트
│       │   ₩22,400    │   가격: #344654 배경 / #BEEE11 텍스트
└───────┴──────────────┘
```

### 5.4 버튼

#### 헤더 버튼 (위시리스트 / 카트)
```css
div.store_header_btn {
  height: 20px;
  border-radius: 1px;
  float: left;
}
a.store_header_btn_content {
  padding: 0 25px;
  line-height: 20px;
  font-size: 11px;
}

/* 회색 버튼 (위시리스트) */
.store_header_btn_gray {
  background-color: rgba(255,255,255,0.4);
}
.store_header_btn_gray a:hover {
  background: linear-gradient(135deg, #ffffff 0%, #919aa3 100%);
  color: #111111;
}

/* 녹색 버튼 (카트 추가) */
.store_header_btn_green {
  background-color: rgba(164,208,7,0.4);
}
.store_header_btn_green a:hover {
  background-color: rgba(164,208,7,0.50);
  color: #111111;
}
```

### 5.5 네비게이션 탭

```css
.store_nav .tab > span {
  font-size: 13px;
  font-weight: bold;
  color: #d9dadd;
  line-height: 33px;
  padding: 0 15px;
}
.store_nav .tab:hover > span,
.store_nav .tab.focus > span {
  color: #ffffff;
  background: linear-gradient(135deg, #67c1f5 0%, #417a9b 100%);
}
```

### 5.6 검색창

```css
.searchbox {
  background-color: #316282;
  border-radius: 3px;
  border: 1px solid rgba(0,0,0,0.3);
  box-shadow: 1px 1px 0 rgba(255,255,255,0.2);
  color: #fff;
  height: 27px;
  padding: 0 6px;
}
.searchbox:hover {
  border: 1px solid #4c9acc;
}
```

### 5.7 푸터

```css
body.v6 #footer {
  font-family: Arial, Helvetica, sans-serif;
  position: absolute;
  left: 0; right: 0; bottom: 0;
  padding: 16px 0 60px 0;
  background: #171a21;
}
.valve_links {
  margin-top: 8px;
  font-size: 13px;
  color: #61686D;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-evenly;
  align-items: center;
}
.valve_links a { color: #C6D4DF; }
.valve_links a:hover { color: #ffffff; }
```

---

## 6. 애니메이션 & 트랜지션

### 6.1 링크 & 아이템 트랜지션

```css
a { text-decoration: none; color: #ffffff; }
a:hover { color: #66c0f4; }

.tab_item_name { transition: color 0.25s; }
.tab_item_cap  { transition: opacity 0.25s; }
```

### 6.2 스크린샷 슬라이드쇼 (호버)

```css
.hover_screenshots .screenshot {
  opacity: 0;
  transition: opacity 300ms;
  animation: screenshot_hover_fadein 4s linear infinite;
}
@keyframes screenshot_hover_fadein {
  0%  { opacity: 0; }
  3%  { opacity: 1; }
  28% { opacity: 1; }
  31% { opacity: 0; }
}
```

### 6.3 이벤트 흔들기 애니메이션

```css
.additional_cart_discount {
  transform: rotateZ(20deg);
  animation: animatePrice20deg 1s ease-in-out infinite;
}
@keyframes animatePrice20deg {
  0%   { transform: rotateZ(20deg); }
  50%  { transform: rotateZ(-10deg); }
  100% { transform: rotateZ(20deg); }
}
```

### 6.4 반짝임(Sparkle) 효과

```css
.sparkleStar {
  animation: sparkle01 6s linear infinite;
}
@keyframes sparkle01 {
  0%   { opacity: 0; transform: rotateZ(0deg) scale(0.3); }
  20%  { opacity: 1; transform: rotateZ(360deg) scale(1); }
  40%  { opacity: 0; transform: rotateZ(720deg) scale(0.3); }
  100% { opacity: 0; transform: rotateZ(720deg) scale(0.3); }
}
```

---

## 7. 디자인 토큰 요약 (Design Tokens)

```css
:root {
  /* === 색상 === */
  --color-bg-page:       #1b2838;
  --color-bg-header:     #171a21;
  --color-bg-card:       #2c2d34;
  --color-bg-tag:        #384959;
  --color-bg-discount:   #344654;
  --color-bg-search:     #316282;
  --color-bg-sale-pct:   #4c6b22;

  --color-text-primary:  #c6d4df;
  --color-text-link:     #ffffff;
  --color-text-hover:    #66c0f4;
  --color-text-muted:    #61686D;
  --color-text-nav:      #d9dadd;

  --color-sale-lime:     #BEEE11;
  --color-sale-strike:   #626366;

  /* === 타이포그래피 === */
  --font-family:         "Motiva Sans", Arial, Helvetica, sans-serif;
  --font-size-base:      12px;
  --font-size-sm:        11px;
  --font-size-md:        13px;
  --font-size-lg:        22px;
  --font-size-xl:        34px;

  /* === 레이아웃 === */
  --container-width:     940px;
  --card-width:          229px;
  --card-gap:            8px;
  --right-col-width:     308px;
  --border-radius-sm:    1px;
  --border-radius-md:    3px;

  /* === 반응형 === */
  --bp-tablet:           910px;
  --bp-mobile:           600px;
}
```

---

## 8. 핵심 디자인 원칙

| 원칙 | 설명 |
|------|------|
| **다크 테마 우선** | 모든 배경이 어두운 네이비/그레이 계열. 밝은 텍스트로 대비 |
| **파란색 강조** | `#66c0f4`, `#67c1f5` — 링크, 호버, 그라데이션에 일관 사용 |
| **라임 그린 = 세일** | `#BEEE11`은 할인 정보에만 사용. 강한 시각 신호 |
| **미세한 그라데이션** | 네비, 카드, 버튼에 그라데이션으로 깊이감 부여 |
| **고정폭 레거시** | 940px 컨테이너 — 반응형은 선택적으로만 적용 |
| **기능 중심 UI** | 장식보다 정보 밀도 우선. 이미지가 콘텐츠를 주도 |
| **호버 피드백** | 모든 클릭 가능 요소에 명확한 호버 색상/배경 변화 |
| **커스텀 폰트** | Motiva Sans (Valve 전용) — 브랜드 일관성 |
