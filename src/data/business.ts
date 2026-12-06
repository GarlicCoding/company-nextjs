export type Business = {
  slug: string;
  no: string;
  title: string;
  titleEn: string;
  summary: string;
  description: string;
  features: { title: string; text: string }[];
  process: string[];
  clients: string;
};

export const businesses: Business[] = [
  {
    slug: "smart-factory",
    no: "01",
    title: "스마트 팩토리",
    titleEn: "SMART FACTORY",
    summary:
      "설비 모니터링, 공정 자동화, 품질 데이터 분석까지 생산 현장의 디지털 전환을 지원합니다.",
    description:
      "한빛테크의 스마트 팩토리 솔루션은 현장 설비에서 수집한 데이터를 실시간으로 시각화하고, 공정 병목과 품질 이상을 조기에 찾아냅니다. 중소·중견 제조기업의 환경에 맞춘 단계별 도입으로 투자 부담은 줄이고 효과는 빠르게 확인할 수 있습니다.",
    features: [
      {
        title: "설비 모니터링",
        text: "PLC·센서 데이터를 수집해 가동률, 비가동 원인, 설비 상태를 한 화면에서 확인합니다.",
      },
      {
        title: "공정 자동화",
        text: "MES 연동과 자동 작업지시로 수작업을 줄이고 생산 리드타임을 단축합니다.",
      },
      {
        title: "품질 데이터 분석",
        text: "공정 변수와 불량 데이터를 연결 분석해 불량 원인을 추적하고 재발을 방지합니다.",
      },
      {
        title: "예지 보전",
        text: "진동·온도 패턴을 학습해 고장 징후를 사전에 알리고 정비 일정을 최적화합니다.",
      },
    ],
    process: ["현장 진단", "도입 설계", "구축·연동", "안정화", "고도화"],
    clients: "자동차 부품, 전자, 식품, 화학 등 제조 고객사 200여 곳",
  },
  {
    slug: "energy",
    no: "02",
    title: "에너지 솔루션",
    titleEn: "ENERGY SOLUTION",
    summary: "건물·공장의 에너지 사용을 분석하고 절감 방안을 설계·시공합니다.",
    description:
      "에너지 사용 현황을 정밀하게 계측하고 분석해 낭비 요소를 찾아냅니다. 고효율 설비 교체, 신재생 에너지 연계, 에너지관리시스템(EMS) 구축까지 설계부터 시공, 사후 관리를 한 번에 제공합니다.",
    features: [
      {
        title: "에너지 진단",
        text: "전력·가스·열 사용 패턴을 분석해 절감 잠재량과 우선 개선 과제를 도출합니다.",
      },
      {
        title: "EMS 구축",
        text: "실시간 계측과 원격 제어로 피크 전력을 관리하고 운영 비용을 낮춥니다.",
      },
      {
        title: "고효율 설비 전환",
        text: "공조·조명·동력 설비를 고효율 제품으로 교체하고 절감 효과를 검증합니다.",
      },
      {
        title: "신재생 에너지 연계",
        text: "태양광·ESS 연계 설계로 탄소 배출을 줄이고 에너지 자립도를 높입니다.",
      },
    ],
    process: ["에너지 진단", "절감 설계", "시공", "성과 검증", "운영 관리"],
    clients: "공공기관, 대형 건물, 산업단지 등 고객사 150여 곳",
  },
  {
    slug: "it-service",
    no: "03",
    title: "IT 서비스",
    titleEn: "IT SERVICE",
    summary: "클라우드 인프라 구축과 업무 시스템 개발, 유지보수를 제공합니다.",
    description:
      "기업 업무 환경에 맞는 클라우드 인프라를 설계하고, 사내 업무 시스템과 데이터 플랫폼을 개발합니다. 구축 이후에도 전담 운영 조직이 안정적인 서비스 운영과 지속적인 개선을 책임집니다.",
    features: [
      {
        title: "클라우드 인프라",
        text: "온프레미스 환경의 클라우드 전환과 하이브리드 인프라 설계·구축을 지원합니다.",
      },
      {
        title: "업무 시스템 개발",
        text: "ERP·그룹웨어 연동, 맞춤형 업무 시스템을 요구사항에 맞춰 개발합니다.",
      },
      {
        title: "데이터 플랫폼",
        text: "흩어진 데이터를 통합하고 대시보드로 시각화해 의사결정을 돕습니다.",
      },
      {
        title: "운영·유지보수",
        text: "24시간 모니터링과 정기 점검으로 시스템을 안정적으로 운영합니다.",
      },
    ],
    process: ["요구 분석", "설계", "개발·구축", "테스트·이관", "운영 지원"],
    clients: "제조, 유통, 공공 분야 고객사 170여 곳",
  },
];

export function getBusiness(slug: string): Business | undefined {
  return businesses.find((b) => b.slug === slug);
}
