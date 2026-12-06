import Link from "next/link";
import type { News } from "@/data/news";

export default function NewsCard({ news }: { news: News }) {
  return (
    <Link
      href={`/news/${news.id}`}
      className="group block border-t-2 border-navy pt-5"
    >
      <span className="text-[13px] font-bold text-brand">{news.category}</span>
      <h3 className="my-2 text-lg leading-[1.45] font-bold transition-colors group-hover:text-brand">
        {news.title}
      </h3>
      <time className="text-[13px] text-muted">{news.date}</time>
    </Link>
  );
}
