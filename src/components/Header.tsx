"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { navigation } from "@/data/site";

const SCROLL_THRESHOLD = 40;

function subscribeScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

function useScrolled() {
  return useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY > SCROLL_THRESHOLD,
    () => false,
  );
}

export default function Header() {
  const scrolled = useScrolled();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  const solid = scrolled || menuOpen;

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const closeMenu = () => {
    setMenuOpen(false);
    setExpanded(null);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-300 ${
        solid
          ? "bg-white text-ink shadow-[0_1px_0_var(--color-line)]"
          : "bg-transparent text-white"
      }`}
    >
      <div className="wrap flex h-20 items-center gap-12">
        <Link
          href="/"
          className="text-[22px] font-black tracking-[-0.02em]"
          onClick={closeMenu}
        >
          HANBIT
          <span className={solid ? "text-brand" : "text-brand-light"}>
            TECH
          </span>
        </Link>

        {/* 데스크톱 GNB */}
        <nav aria-label="주 메뉴" className="hidden lg:block">
          <ul className="flex gap-11 font-medium">
            {navigation.map((item) => (
              <li key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className={`block leading-[80px] transition-colors ${
                    isActive(item.href)
                      ? solid
                        ? "text-brand"
                        : "text-brand-light"
                      : ""
                  }`}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="invisible absolute top-[72px] left-1/2 min-w-[160px] -translate-x-1/2 translate-y-2 rounded-lg bg-white py-2.5 text-sm text-ink opacity-0 shadow-[0_12px_30px_rgba(10,37,64,0.15)] transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    {item.children.map((child) => (
                      <li key={child.href + child.label}>
                        <Link
                          href={child.href}
                          className="block px-5 py-[7px] whitespace-nowrap hover:text-brand"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <span className="ml-auto hidden text-[13px] opacity-80 lg:inline">
          KOR | ENG
        </span>

        {/* 모바일 햄버거 버튼 */}
        <button
          type="button"
          className="ml-auto flex h-10 w-10 flex-col items-center justify-center gap-[5px] lg:hidden"
          aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
        >
          <span
            className={`h-0.5 w-6 bg-current transition-transform ${
              menuOpen ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-current transition-opacity ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-current transition-transform ${
              menuOpen ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* 모바일 메뉴 패널 */}
      <nav
        id="mobile-menu"
        aria-label="모바일 메뉴"
        className={`overflow-y-auto border-t border-line bg-white text-ink lg:hidden ${
          menuOpen ? "block h-[calc(100dvh-80px)]" : "hidden"
        }`}
      >
        <ul className="wrap py-4">
          {navigation.map((item) => {
            const open = expanded === item.label;
            return (
              <li key={item.href} className="border-b border-line">
                <button
                  type="button"
                  className="flex w-full items-center justify-between py-4 text-left text-lg font-bold"
                  aria-expanded={open}
                  onClick={() => setExpanded(open ? null : item.label)}
                >
                  {item.label}
                  <span
                    className={`text-brand transition-transform ${
                      open ? "rotate-45" : ""
                    }`}
                    aria-hidden
                  >
                    +
                  </span>
                </button>
                {open && (
                  <ul className="pb-4">
                    <li>
                      <Link
                        href={item.href}
                        className="block py-2 pl-3 text-muted hover:text-brand"
                        onClick={closeMenu}
                      >
                        {item.label} 전체
                      </Link>
                    </li>
                    {item.children?.map((child) => (
                      <li key={child.href + child.label}>
                        <Link
                          href={child.href}
                          className="block py-2 pl-3 text-muted hover:text-brand"
                          onClick={closeMenu}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
