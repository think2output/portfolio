// 사이트에 보이는 글은 모두 이 파일과 cases.ts 에 있습니다.
// 숫자와 경험은 실제로 있었던 것만 적습니다. 모르는 값은 비워 둡니다.

export const profile = {
  name: "우현",
  role: "PM / PO",
  headline: "디자인과 운영 현장에서\n고객 불편을 숫자로 줄여 온 PM",
  github: "https://github.com/think2output",
};

export const strengths = [
  {
    title: "고객의 목소리로 문제 정의",
    proof:
      "핀테크 기업에서 외국인 사용자의 인증서 발급 문의를 직접 세어 원인을 찾았습니다. 절차를 고친 뒤 관련 문의가 약 90% 줄었습니다.",
  },
  {
    title: "이해관계자 조율",
    proof:
      "광고 플랫폼에서 광고주 약 160곳이 쓰는 판매 절차를 고쳤습니다. 구좌 확정 안내가 5일에서 당일로 줄었습니다.",
  },
  {
    title: "빠른 실행력",
    proof:
      "모의 스미싱 훈련 서비스 돈터치링크를 3주 만에 출시했습니다. 약 60명이 실제로 썼습니다.",
  },
];

export const career = [
  {
    company: "광고 플랫폼",
    period: "2024 – 2025",
    role: "광고 서비스 운영",
    result:
      "광고와 쇼핑 연계 상품의 판매 절차를 고쳤습니다. 구좌 확정 안내 5일 → 당일, 중복 구좌 클레임 약 20건 → 0건.",
  },
  {
    company: "핀테크 기업",
    period: "2023 – 2024",
    role: "인증팀 / 공공플랫폼팀",
    result:
      "외국인 사용자의 인증서 발급 절차를 고쳤습니다. 관련 고객 문의 약 90% 감소.",
  },
  {
    company: "이커머스 플랫폼",
    period: "2021 – 2023",
    role: "모바일 선물하기 서비스 UX/UI 디자인",
    result:
      "유저 참여형 기획전의 화면을 디자인했습니다. 기획전 거래액이 전년보다 58% 성장하는 데 기여했습니다.",
  },
  {
    company: "은행",
    period: "2020 – 2021",
    role: "모바일 뱅킹 앱 운영과 UX/UI 디자인",
    result: "낮은 별점 리뷰 약 1,000건을 읽고 분류해 개선 과제를 뽑았습니다.",
  },
];

export const about = {
  paragraphs: [
    "디자이너로 시작해 운영을 맡았고 지금은 PM을 준비합니다. 화면을 그릴 때는 고객이 어디서 막히는지 보였고, 운영을 할 때는 그 불편이 문의와 클레임 숫자로 쌓이는 것을 봤습니다. 그래서 문제를 정할 때 고객이 남긴 말과 숫자를 먼저 봅니다.",
    "AI에게는 초안과 판단 근거 정리를 맡깁니다. 무엇을 만들고 무엇을 뺄지는 제가 정합니다. AI가 쓴 숫자는 설문 원본이나 기록과 대조한 뒤에 씁니다.",
  ],
  tools: [
    { label: "기획과 협업", items: "Figma / Notion / Jira / Slack" },
    { label: "데이터", items: "SQL / Excel" },
    { label: "AI", items: "Claude Code / Codex / ChatGPT / Higgsfield / ComfyUI" },
  ],
};
