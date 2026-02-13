import { Mood } from "./types";

// PRD F3. 기분별 추천 로직 (Mood-Keyword Mapping)
export const MOODS: Mood[] = [
  {
    id: "stress",
    emoji: "🔥",
    label: "스트레스 만땅",
    keywords: [
      "매운", "떡볶이", "마라탕", "짬뽕", "불닭",
      "닭볶음탕", "마라샹궈", "낙곱새", "쭈꾸미",
      "고추장찌개", "양꼬치", "닭갈비", "부대찌개",
    ],
    chefComment: "화끈한 맛으로 스트레스를 날려버리시죠.",
  },
  {
    id: "hearty",
    emoji: "🍚",
    label: "든든한 밥심",
    keywords: [
      "백반", "한정식", "찌개", "생선구이",
      "제육볶음", "김치찌개", "된장찌개", "불고기",
      "비빔밥", "갈비탕", "설렁탕", "칼국수",
      "삼겹살", "덮밥",
    ],
    chefComment: "한국인은 밥심이죠. 정갈한 한 끼 드세요.",
  },
  {
    id: "hangover",
    emoji: "😵",
    label: "살려줘 해장",
    keywords: [
      "순대국", "해장국", "쌀국수", "북엇국",
      "콩나물국밥", "뼈해장국", "선지국", "감자탕",
      "국밥", "우동", "물냉면", "라멘",
    ],
    chefComment: "속부터 달래셔야죠. 시원한 국물 대령했습니다.",
  },
  {
    id: "greasy",
    emoji: "🍔",
    label: "오늘은 기름칠",
    keywords: [
      "버거", "파스타", "피자", "돈까스",
      "치킨", "탕수육", "떡갈비", "스테이크",
      "족발", "보쌈", "감바스", "리조또",
      "곱창", "짜장면",
    ],
    chefComment: "가끔은 칼로리 생각 말고 즐기세요!",
  },
  {
    id: "light",
    emoji: "🥗",
    label: "가볍게 관리",
    keywords: [
      "샐러드", "포케", "샌드위치", "키토",
      "두부", "월남쌈", "소바", "베이글",
      "아사이볼", "김밥", "유부초밥",
    ],
    chefComment: "오후 업무를 위해 속이 편안한 메뉴입니다.",
  },
  {
    id: "random",
    emoji: "🎲",
    label: "아무거나",
    keywords: [], // getAllKeywords()로 동적으로 채워짐
    chefComment: "오늘은 제가 골라드릴게요!",
  },
];

// ID로 기분 데이터를 찾는 헬퍼 함수
export function getMoodById(id: string): Mood | undefined {
  return MOODS.find((mood) => mood.id === id);
}

// 모든 기분의 키워드를 합쳐서 반환 (아무거나용)
export function getAllKeywords(): string[] {
  const allKeywords: string[] = [];
  // 아무거나를 제외한 모든 기분의 키워드 수집
  MOODS.filter((mood) => mood.id !== "random").forEach((mood) => {
    allKeywords.push(...mood.keywords);
  });
  return allKeywords;
}

// 기분에 해당하는 랜덤 키워드 반환
export function getRandomKeyword(mood: Mood): string {
  // 아무거나인 경우 모든 키워드에서 선택
  if (mood.id === "random") {
    const allKeywords = getAllKeywords();
    const randomIndex = Math.floor(Math.random() * allKeywords.length);
    return allKeywords[randomIndex];
  }
  
  // 일반 기분인 경우 해당 기분의 키워드에서 선택
  const randomIndex = Math.floor(Math.random() * mood.keywords.length);
  return mood.keywords[randomIndex];
}
