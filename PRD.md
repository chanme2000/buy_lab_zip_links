이전 답변의 마크다운에도 7번과 8번 항목으로 포함되어 있었지만, 전체 내용을 한눈에 확인하시기 편하도록 누락 없이 전체 8단계 기획안을 하나의 마크다운 블록으로 다시 깔끔하게 정리해 드립니다.

복사해서 바로 깃허브 README나 노션에 붙여넣어 활용하시면 됩니다.

```markdown
# PRD: 바이랩(buy_lab.zip) 커스텀 랜딩 페이지

## 1. 프로젝트 개요 (Project Overview)
* **목적:** 쿠팡 파트너스 수익 창출 및 트래픽 전환에 최적화된 커스텀 다중 링크 프로필 웹페이지 구축.
* **핵심 방향:** 기존 기성 링크 서비스(링크트리, 리틀리 등)의 텍스트 위주 UI를 탈피. 상단에는 채널의 정체성을 보여주는 소개 영역을 배치하고, 메인 콘텐츠 영역은 상품 정보가 직관적으로 노출되는 '카드(Card) 형식'으로 구성하여 유저의 시각적 피로도를 낮추고 클릭을 유도.

## 2. 사용자 시나리오 (User Scenario)
* **유입:** 인스타그램 릴스, 유튜브 쇼츠, 스레드 콘텐츠를 시청한 유저가 본문의 "프로필 링크 확인" CTA를 거쳐 랜딩 페이지에 접속.
* **탐색:** 최상단 프로필 소개글을 통해 채널에 대한 신뢰감을 얻은 뒤, 영상에서 봤던 제품을 아래 카드 리스트에서 썸네일과 정보를 통해 빠르게 발견.
* **전환:** 해당 상품 카드를 클릭하면 쿠팡 파트너스 전용 구매 페이지로 지연 없이 즉시 이동.

## 3. 핵심 기능 (Core Features)
* **프로필 헤더:** 상단 로고(아바타 이미지), 채널명(`@buy_lab.zip`), 신뢰감을 주는 한 줄 소개글, 3대 소셜 미디어 아이콘 노출.
* **상품 검색 및 필터링 (Search & Filter):** 리스트 상단에 검색창(Input)을 배치하여, 유저가 입력한 키워드에 따라 상품명(`title`)이나 태그(`tags`)가 실시간으로 필터링되어 화면에 렌더링됨.
* **상품 카드 리스트:** 직관적인 제품 썸네일, 제품명, 시선을 끄는 훅(Hook) 문구, 가격, 카테고리 태그 정보가 포함된 카드 렌더링.
* **상단 이동 플로팅 버튼 (Scroll-to-Top FAB):** 화면을 일정 높이 이상 스크롤했을 때 우측 하단에 위쪽 화살표(↑) 모양의 버튼이 나타나며, 클릭 시 최상단으로 부드럽게 이동(Smooth scroll).
* **외부 링크 리다이렉션:** 카드 클릭 시 설정된 쿠팡 파트너스 간편 링크가 새 창(`target="_blank"`)으로 열림.
* **푸터 (Footer):** 하단에 공정거래위원회 대가성 표준 문구 고정 노출.

## 4. 기술 스택 및 인프라 (Tech Stack & Infra)
* **Frontend:** React (Vite 기반), TypeScript, Tailwind CSS, shadcn/ui
* **Data Management:** 초기 GitHub Repository 내 `data.json` 파일로 상품 리스트 관리 (규모 확장 시 Supabase DB로 마이그레이션 예정)
* **Deployment & Hosting:** Vercel (GitHub 연동을 통한 CI/CD 자동 배포 파이프라인 구축)
* **Domain:** 가비아(Gabia) 커스텀 도메인 연결

## 5. 화면 구성 (Screen Layout)
* **전체 프레임:** 모바일 환경 유입에 최적화된 모바일 퍼스트(Mobile-First) 레이아웃 적용. PC 접속 시에도 모바일 화면 너비(max-width)로 중앙 정렬.
* **헤더 영역:** 최상단 아바타(채널 로고), ID, 소개글 및 SNS 바로가기 아이콘 배치.
* **검색 영역:** 프로필 헤더 하단, 상품 리스트 시작 직전에 가로로 꽉 차는 깔끔한 검색바(Search Bar) 배치.
* **콘텐츠 영역:** 시각적 인지력을 높이는 1단 카드 리스트(1-Column) 형태. 카드 내 좌측 또는 상단에 썸네일을 배치하고 텍스트(소구점, 상품명, 가격) 정렬.
* **우측 하단 (고정 영역):** 스크롤 시 화면 우측 하단 모서리에 상단 이동 플로팅 버튼 고정(Fixed) 배치.
* **푸터 영역:** 화면 스크롤 최하단에 회색의 작은 텍스트로 공정위 대가성 문구 배치.

## 6. 상세 명세 (Data Spec)
GitHub에 저장되어 화면을 렌더링할 핵심 데이터인 `data.json`의 구조입니다.

```json
{
  "profile": {
    "id": "@buy_lab.zip",
    "avatarUrl": "/images/avatar.png",
    "description": "실패 없는 소비를 위한 실용주의 실험실",
    "socials": {
      "instagram": "[https://www.instagram.com/buy_lab.zip](https://www.instagram.com/buy_lab.zip)",
      "threads": "[https://www.threads.net/@buy_lab.zip](https://www.threads.net/@buy_lab.zip)",
      "youtube": "[https://www.youtube.com/@buy_lab_zip](https://www.youtube.com/@buy_lab_zip)"
    }
  },
  "links": [
    {
      "id": 1,
      "title": "텔레신 맥세이프 넥 마운트",
      "hook": "유튜버들이 1인칭 시점 찍을 때 몰래 쓰는 바로 그 장비",
      "price": "25,900원",
      "imageUrl": "/images/item-1.jpg",
      "coupangUrl": "https://link.coupang.com/a/eCVRkqUWFU",
      "tags": ["#유튜브장비", "#촬영꿀팁", "#꿀템연구록", "#품절주의"]
    }
  ]
}

```

## 7. 디자인 가이드 (Design Guide)

* **Aesthetic:** 모던 미니멀리스트 및 SaaS 스타일의 깔끔한 레이아웃을 적용하여 시각적 피로도를 최소화.
* **Typography:** 가독성과 전문성을 높여주는 **Pretendard** 폰트를 기본 글꼴로 세팅.
* **Color Palette:** 배경은 밝은 회색톤(`#F9FAFB`), 카드는 흰색(`#FFFFFF` 및 옅은 그림자 `shadow-sm`), 기본 텍스트는 어두운 무채색(`#111827`) 사용. 버튼 등 클릭 요소에만 포인트 컬러(예: Blue 또는 Red 계열) 적용.

## 8. 제약 사항 및 고려 사항 (Constraints & Considerations)

* **퍼포먼스:** Vercel 배포 환경에서 로딩 지연을 막기 위해, `imageUrl`에 사용되는 썸네일 이미지는 WebP 포맷으로 변환하거나 용량을 최적화하여 업로드 필수.
* **법적 고지:** 쿠팡 파트너스 승인 조건을 위해 최하단에 "이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다." 문구 반드시 유지.
* **UX 제약:** 기존 랜딩 페이지 이탈 방지를 위해 모든 외부(쿠팡) 링크는 필히 `target="_blank"` 속성 적용.
