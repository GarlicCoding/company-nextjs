import Link from "next/link";
import { company, navigation } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-navy-deep py-12 text-[13px] text-white/55">
      <div className="wrap">
        <div className="flex flex-wrap items-start justify-between gap-8 border-b border-white/10 pb-8">
          <Link href="/" className="text-xl font-black text-white">
            HANBIT<span className="text-brand-light">TECH</span>
          </Link>
          <ul className="flex flex-wrap gap-x-8 gap-y-2 text-sm">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-wrap justify-between gap-4 pt-8">
          <address className="not-italic leading-6">
            <b className="text-white">{company.name}</b> · 대표이사 {company.ceo}{" "}
            · 사업자등록번호 {company.bizNumber}
            <br />
            {company.address} · TEL {company.tel} · {company.email}
          </address>
          <span>
            개인정보처리방침 · 이메일무단수집거부 · © 2026 {company.nameEn}
          </span>
        </div>
      </div>
    </footer>
  );
}
