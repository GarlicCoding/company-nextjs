import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import { company } from "@/data/site";

export const metadata: Metadata = {
  title: "문의하기",
  description:
    "스마트 팩토리, 에너지 솔루션, IT 서비스 관련 프로젝트 문의를 남겨 주세요.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="CONTACT"
        title="프로젝트 문의"
        description="담당자가 확인 후 1영업일 이내에 연락드립니다."
        breadcrumbs={[{ label: "고객지원" }, { label: "문의하기" }]}
      />

      <section className="py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[360px_1fr] lg:gap-16">
          <aside className="h-fit rounded-[18px] bg-navy p-8 text-white">
            <div className="eyebrow text-brand-light">INFORMATION</div>
            <h2 className="mt-2 text-2xl font-black">고객지원 안내</h2>
            <dl className="mt-8 grid grid-cols-[72px_1fr] gap-3 text-[15px]">
              <dt className="opacity-60">주소</dt>
              <dd>{company.address}</dd>
              <dt className="opacity-60">전화</dt>
              <dd>{company.tel}</dd>
              <dt className="opacity-60">이메일</dt>
              <dd>{company.email}</dd>
              <dt className="opacity-60">운영시간</dt>
              <dd>{company.hours}</dd>
            </dl>
          </aside>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
