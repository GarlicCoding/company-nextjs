"use client";

import Link from "next/link";
import { useState } from "react";
import { newsCategories, newsList, type NewsCategory } from "@/data/news";

type Filter = "전체" | NewsCategory;

const filters: Filter[] = ["전체", ...newsCategories];

/** 카테고리 탭으로 걸러 보는 뉴스 목록 */
export default function NewsBoard() {
  const [filter, setFilter] = useState<Filter>("전체");

  const items =
    filter === "전체" ? newsList : newsList.filter((n) => n.category === filter);

  return (
    <div>
      <div role="tablist" aria-label="소식 분류" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full border px-5 py-2 text-sm font-medium transition ${
              filter === f
                ? "border-navy bg-navy text-white"
                : "border-line text-muted hover:border-navy hover:text-navy"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <p className="mt-8 text-sm text-muted">
        총 <b className="text-navy">{items.length}</b>건
      </p>

      <ul className="mt-3 border-t-2 border-navy">
        {items.map((n) => (
          <li key={n.id} className="border-b border-line">
            <Link
              href={`/news/${n.id}`}
              className="group grid gap-2 py-6 md:grid-cols-[110px_1fr_110px] md:items-center md:gap-6"
            >
              <span className="text-[13px] font-bold text-brand">
                {n.category}
              </span>
              <div>
                <h3 className="text-lg font-bold transition-colors group-hover:text-brand">
                  {n.title}
                </h3>
                <p className="mt-1 line-clamp-1 text-sm text-muted">
                  {n.summary}
                </p>
              </div>
              <time className="text-[13px] text-muted md:text-right">
                {n.date}
              </time>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
