import Link from "next/link";

type Props = {
  title?: string;
  description?: string;
};

export default function CtaSection({
  title = "프로젝트를 함께 시작해 보세요",
  description = "담당자가 확인 후 1영업일 이내에 연락드립니다.",
}: Props) {
  return (
    <section className="bg-navy py-24 text-white">
      <div className="wrap flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div>
          <div className="eyebrow text-brand-light">CONTACT</div>
          <h2 className="section-title mb-2">{title}</h2>
          <p className="text-white/70">{description}</p>
        </div>
        <Link
          href="/contact"
          className="shrink-0 rounded-[10px] bg-white px-8 py-4 font-bold text-navy transition hover:bg-brand-light hover:text-white"
        >
          문의하기 →
        </Link>
      </div>
    </section>
  );
}
