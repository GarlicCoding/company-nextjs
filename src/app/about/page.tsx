import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { history } from "@/data/history";
import { company, stats } from "@/data/site";

export const metadata: Metadata = {
  title: "회사소개",
  description:
    "2008년 설립된 (주)한빛테크의 CEO 인사말, 연혁, 오시는 길을 소개합니다.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT US"
        title="회사소개"
        description="현장을 이해하는 엔지니어링으로 고객의 지속 가능한 성장을 함께 만들어 갑니다."
        breadcrumbs={[{ label: "회사소개" }]}
      />

      {/* CEO 인사말 */}
      <section id="greeting" className="py-24 md:py-30">
        <div className="wrap grid gap-10 md:grid-cols-[300px_1fr] md:gap-16">
          <div>
            <div className="eyebrow">CEO MESSAGE</div>
            <h2 className="section-title">CEO 인사말</h2>
          </div>
          <div>
            <p className="text-[clamp(22px,2.6vw,30px)] leading-[1.5] font-bold tracking-[-0.02em] text-navy">
              “기술의 가치는 현장에서 증명됩니다.
              <br className="hidden sm:block" /> 고객의 내일을 함께 설계하는
              든든한 파트너가 되겠습니다.”
            </p>
            <div className="mt-8 space-y-4 text-muted">
              <p>
                안녕하십니까. (주)한빛테크 홈페이지를 찾아 주신 여러분께 진심으로
                감사드립니다.
              </p>
              <p>
                한빛테크는 2008년 작은 자동화 엔지니어링 회사로 출발해, 지금은
                스마트 팩토리·에너지 솔루션·IT 서비스를 아우르는 통합 솔루션
                기업으로 성장했습니다. 그 바탕에는 언제나 고객의 현장을 먼저
                이해하려는 태도가 있었습니다.
              </p>
              <p>
                앞으로도 우리는 검증된 기술과 책임감 있는 실행력으로 고객이
                체감할 수 있는 변화를 만들겠습니다. 변함없는 관심과 성원을
                부탁드립니다.
              </p>
            </div>
            <p className="mt-10 text-right">
              <span className="text-sm text-muted">대표이사</span>{" "}
              <b className="text-xl text-navy">{company.ceo}</b>
            </p>
          </div>
        </div>
      </section>

      {/* 연혁 */}
      <section id="history" className="bg-soft py-24 md:py-30">
        <div className="wrap grid gap-10 md:grid-cols-[300px_1fr] md:gap-16">
          <div>
            <div className="eyebrow">HISTORY</div>
            <h2 className="section-title">연혁</h2>
            <p className="text-muted">
              {stats[0].value}년간 쌓아 온 성장의
              기록입니다.
            </p>
          </div>
          <ol className="border-l-2 border-line">
            {history.map((h) => (
              <li key={h.year} className="relative pb-9 pl-9 last:pb-0">
                <span
                  aria-hidden
                  className="absolute top-2 -left-2 h-3.5 w-3.5 rounded-full border-[3px] border-brand bg-white"
                />
                <b className="text-[22px] text-navy">{h.year}</b>
                <ul className="mt-1 text-muted">
                  {h.events.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 오시는 길 */}
      <section id="location" className="py-24 md:py-30">
        <div className="wrap">
          <div className="eyebrow">LOCATION</div>
          <h2 className="section-title">오시는 길</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-[1.4fr_1fr]">
            <div
              role="img"
              aria-label="본사 위치 약도"
              className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[18px] bg-soft bg-[linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] bg-[size:40px_40px]"
            >
              <div className="absolute inset-x-0 top-1/2 h-6 -translate-y-1/2 bg-white/80" />
              <div className="absolute inset-y-0 left-[38%] w-5 bg-white/80" />
              <div className="relative flex flex-col items-center">
                <span className="rounded-full bg-navy px-4 py-1.5 text-sm font-bold text-white shadow-lg">
                  한빛타워 12층
                </span>
                <span className="mt-1 h-4 w-4 rotate-45 rounded-sm bg-brand" />
              </div>
            </div>
            <dl className="grid content-start gap-6 text-[15px]">
              <div>
                <dt className="text-sm font-bold text-brand">주소</dt>
                <dd className="mt-1">{company.address}</dd>
              </div>
              <div>
                <dt className="text-sm font-bold text-brand">대중교통</dt>
                <dd className="mt-1 text-muted">
                  지하철 O호선 OO역 3번 출구 도보 5분
                  <br />
                  간선버스 000, 000 · 지선버스 0000 OO역 하차
                </dd>
              </div>
              <div>
                <dt className="text-sm font-bold text-brand">연락처</dt>
                <dd className="mt-1">
                  TEL {company.tel} · FAX {company.fax}
                  <br />
                  {company.email}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-bold text-brand">운영시간</dt>
                <dd className="mt-1">{company.hours}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
