export type HistoryItem = {
  year: string;
  events: string[];
};

export const history: HistoryItem[] = [
  { year: "2026", events: ["해외 법인(베트남) 설립", "매출 500억 달성"] },
  { year: "2022", events: ["기업부설연구소 설립", "스마트공장 공급기업 선정"] },
  { year: "2017", events: ["에너지 솔루션 사업부 신설", "ISO 9001 인증"] },
  { year: "2012", events: ["본사 사옥 이전", "벤처기업 인증"] },
  { year: "2008", events: ["(주)한빛테크 설립"] },
];
