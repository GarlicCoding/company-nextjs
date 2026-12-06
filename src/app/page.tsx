import Link from "next/link";
import BusinessCard from "@/components/BusinessCard";
import CountUp from "@/components/CountUp";
import CtaSection from "@/components/CtaSection";
import NewsCard from "@/components/NewsCard";
import { businesses } from "@/data/business";
import { newsList } from "@/data/news";
import { stats } from "@/data/site";

export default function HomePage() {
  const latestNews = newsList.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="hero-bg relative flex h-screen min-h-[620px] items-center text-white">
        <div className="wrap">
          <small className="text-[13px] tracking-[0.3em] opacity-75">
            INNOVATION FOR TOMORROW
          </small>
          <h1 className="mt-[18px] mb-6 text-[clamp(38px,6vw,72px)] leading-[1.15] font-black tracking-[-0.03em]">
            기술로 더 나은
            <br />
            내일을 설계합니다
          </h1>
          <p className="max-w-[540px] text-lg font-light opacity-85">
            한빛테크는 산업 자동화와 에너지 효율 솔루션으로 고객의 지속 가능한
            성장을 함께 만들어 갑니다.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/business"
              className="rounded-[10px] bg-white px-7 py-3.5 font-bold text-navy transition hover:bg-brand-light hover:text-white"
            >
              사업분야 보기
            </Link>
            <Link
              href="/contact"
              className="rounded-[10px] border border-white/50 px-7 py-3.5 font-bold transition hover:bg-white/10"
            >
              프로젝트 문의
            </Link>
          </div>
        </div>
        <a
          href="#about"
          className="absolute bottom-9 left-1/2 -translate-x-1/2 text-xs tracking-[0.2em] opacity-70 hover:opacity-100"
        >
          SCROLL ↓
        </a>
      </section>

      {/* About summary */}
      <section id="about" className="py-24 md:py-30">
        <div className="wrap grid items-center gap-10 md:grid-cols-2 md:gap-20">
          <div className="relative aspect-square rounded-3xl bg-linear-160 from-soft to-[#cfe0f7]">
            <span className="absolute bottom-7 left-7 text-[28px] font-black text-navy">
              Since 2008
            </span>
          </div>
          <div>
            <div className="eyebrow">ABOUT US</div>
            <h2 className="section-title">
              고객과 함께 성장해 온
              <br />
              18년의 기술력
            </h2>
            <p className="max-w-[600px] text-muted">
              2008년 설립 이후 제조·에너지·공공 분야의 500여 개 고객사와
              함께했습니다. 현장을 이해하는 엔지니어링으로 실질적인 변화를
              만듭니다.
            </p>
            <dl className="mt-10 grid grid-cols-3 gap-5">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="text-sm text-muted">{s.label}</dt>
                  <dd>
                    <CountUp
                      to={s.value}
                      className="block text-[clamp(30px,4vw,40px)] font-black tracking-[-0.02em] text-navy"
                    />
                  </dd>
                </div>
              ))}
            </dl>
            <Link
              href="/about"
              className="mt-10 inline-block font-bold text-navy hover:text-brand"
            >
              회사소개 더보기 →
            </Link>
          </div>
        </div>
      </section>

      {/* Business */}
      <section className="bg-soft py-24 md:py-30">
        <div className="wrap">
          <div className="eyebrow">BUSINESS</div>
          <h2 className="section-title">사업분야</h2>
          <p className="max-w-[600px] text-muted">
            핵심 기술을 바탕으로 세 가지 영역에서 통합 솔루션을 제공합니다.
          </p>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {businesses.map((b) => (
              <BusinessCard key={b.slug} business={b} />
            ))}
          </div>
        </div>
      </section>

      {/* Latest news */}
      <section className="py-24 md:py-30">
        <div className="wrap">
          <div className="flex items-end justify-between">
            <div>
              <div className="eyebrow">NEWSROOM</div>
              <h2 className="section-title mb-0">새 소식</h2>
            </div>
            <Link href="/news" className="text-muted hover:text-brand">
              더보기 +
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {latestNews.map((n) => (
              <NewsCard key={n.id} news={n} />
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
