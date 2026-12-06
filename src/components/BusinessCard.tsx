import Link from "next/link";
import type { Business } from "@/data/business";

export default function BusinessCard({ business }: { business: Business }) {
  return (
    <Link
      href={`/business/${business.slug}`}
      className="group flex flex-col rounded-[18px] border border-line bg-white px-8 py-10 transition duration-200 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-24px_rgba(10,37,64,0.3)]"
    >
      <div className="text-sm font-bold text-brand">{business.no}</div>
      <h3 className="mt-3 mb-2.5 text-[22px] font-bold">{business.title}</h3>
      <p className="flex-1 text-[15px] text-muted">{business.summary}</p>
      <span className="mt-6 text-sm font-bold text-navy transition-colors group-hover:text-brand">
        자세히 보기 →
      </span>
    </Link>
  );
}
