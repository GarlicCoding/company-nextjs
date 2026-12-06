import Link from "next/link";

type Crumb = { label: string; href?: string };

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  breadcrumbs?: Crumb[];
};

/** 서브 페이지 상단 배너 */
export default function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs = [],
}: Props) {
  return (
    <section className="hero-bg pt-40 pb-20 text-white md:pt-48 md:pb-24">
      <div className="wrap">
        <nav aria-label="현재 위치" className="mb-6 text-[13px] text-white/60">
          <ol className="flex flex-wrap gap-2">
            <li>
              <Link href="/" className="hover:text-white">
                홈
              </Link>
            </li>
            {breadcrumbs.map((c) => (
              <li key={c.label} className="flex gap-2">
                <span aria-hidden>/</span>
                {c.href ? (
                  <Link href={c.href} className="hover:text-white">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-white/90">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <small className="text-[13px] tracking-[0.3em] opacity-75">
          {eyebrow}
        </small>
        <h1 className="mt-3 text-[clamp(32px,5vw,56px)] leading-[1.2] font-black tracking-[-0.03em]">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-[600px] text-lg font-light opacity-85">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
