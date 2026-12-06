import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaSection from "@/components/CtaSection";
import PageHero from "@/components/PageHero";
import { businesses, getBusiness } from "@/data/business";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return businesses.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const business = getBusiness(slug);
  if (!business) return {};
  return {
    title: `${business.title} | 사업분야`,
    description: business.summary,
  };
}

export default async function BusinessDetailPage({ params }: Props) {
  const { slug } = await params;
  const business = getBusiness(slug);
  if (!business) notFound();

  const others = businesses.filter((b) => b.slug !== business.slug);

  return (
    <>
      <PageHero
        eyebrow={`${business.no} · ${business.titleEn}`}
        title={business.title}
        description={business.summary}
        breadcrumbs={[
          { label: "사업분야", href: "/business" },
          { label: business.title },
        ]}
      />

      {/* 개요 */}
      <section className="py-24 md:py-30">
        <div className="wrap grid gap-10 md:grid-cols-[300px_1fr] md:gap-16">
          <div>
            <div className="eyebrow">OVERVIEW</div>
            <h2 className="section-title">사업 개요</h2>
          </div>
          <div>
            <p className="text-lg leading-[1.9]">{business.description}</p>
            <p className="mt-6 inline-block rounded-full bg-soft px-5 py-2 text-sm font-medium text-navy">
              주요 고객 · {business.clients}
            </p>
          </div>
        </div>
      </section>

      {/* 주요 서비스 */}
      <section className="bg-soft py-24 md:py-30">
        <div className="wrap">
          <div className="eyebrow">SERVICES</div>
          <h2 className="section-title">주요 서비스</h2>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2">
            {business.features.map((f, i) => (
              <li
                key={f.title}
                className="rounded-[18px] border border-line bg-white p-8"
              >
                <span className="text-sm font-bold text-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-xl font-bold">{f.title}</h3>
                <p className="mt-2 text-muted">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 수행 절차 */}
      <section className="py-24 md:py-30">
        <div className="wrap">
          <div className="eyebrow">PROCESS</div>
          <h2 className="section-title">수행 절차</h2>
          <ol className="mt-12 grid gap-4 sm:grid-cols-5">
            {business.process.map((step, i) => (
              <li
                key={step}
                className="relative rounded-[14px] bg-navy px-5 py-6 text-center text-white"
              >
                <span className="block text-xs tracking-[0.2em] text-brand-light">
                  STEP {i + 1}
                </span>
                <b className="mt-1 block text-lg">{step}</b>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 다른 사업분야 */}
      <section className="border-t border-line py-20">
        <div className="wrap">
          <h2 className="text-xl font-bold">다른 사업분야</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {others.map((b) => (
              <Link
                key={b.slug}
                href={`/business/${b.slug}`}
                className="group flex items-center justify-between rounded-[14px] border border-line px-6 py-5 transition hover:border-brand"
              >
                <span>
                  <span className="mr-3 text-sm font-bold text-brand">
                    {b.no}
                  </span>
                  <b>{b.title}</b>
                </span>
                <span className="text-muted transition group-hover:translate-x-1 group-hover:text-brand">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title={`${business.title} 도입을 고민 중이신가요?`}
        description="현장 진단부터 도입 효과 분석까지, 담당 엔지니어가 직접 상담해 드립니다."
      />
    </>
  );
}
