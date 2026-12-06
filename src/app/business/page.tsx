import type { Metadata } from "next";
import BusinessCard from "@/components/BusinessCard";
import CtaSection from "@/components/CtaSection";
import PageHero from "@/components/PageHero";
import { businesses } from "@/data/business";

export const metadata: Metadata = {
  title: "사업분야",
  description:
    "스마트 팩토리, 에너지 솔루션, IT 서비스 — 한빛테크의 세 가지 사업분야를 소개합니다.",
};

export default function BusinessPage() {
  return (
    <>
      <PageHero
        eyebrow="BUSINESS"
        title="사업분야"
        description="핵심 기술을 바탕으로 세 가지 영역에서 통합 솔루션을 제공합니다."
        breadcrumbs={[{ label: "사업분야" }]}
      />

      <section className="bg-soft py-24 md:py-30">
        <div className="wrap grid gap-6 md:grid-cols-3">
          {businesses.map((b) => (
            <BusinessCard key={b.slug} business={b} />
          ))}
        </div>
      </section>

      <section className="py-24 md:py-30">
        <div className="wrap">
          <div className="eyebrow">WHY HANBIT</div>
          <h2 className="section-title">한빛테크와 함께해야 하는 이유</h2>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                t: "현장 중심 엔지니어링",
                d: "도입 전 현장 진단으로 실제 문제를 정의하고, 현장에 맞는 해법을 설계합니다.",
              },
              {
                t: "원스톱 통합 솔루션",
                d: "설계부터 구축, 운영까지 한 팀이 책임지고 수행해 커뮤니케이션 비용을 줄입니다.",
              },
              {
                t: "검증된 성과",
                d: "520여 고객사, 재계약률 96%로 증명된 품질과 사후 관리를 제공합니다.",
              },
            ].map((item, i) => (
              <li key={item.t} className="border-t-2 border-navy pt-6">
                <span className="text-sm font-bold text-brand">
                  0{i + 1}
                </span>
                <h3 className="mt-2 text-xl font-bold">{item.t}</h3>
                <p className="mt-2 text-muted">{item.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
