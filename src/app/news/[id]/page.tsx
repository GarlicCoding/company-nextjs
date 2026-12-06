import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { getNews, newsList } from "@/data/news";

type Props = {
  params: Promise<{ id: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return newsList.map((n) => ({ id: n.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const news = getNews(id);
  if (!news) return {};
  return {
    title: `${news.title} | 홍보센터`,
    description: news.summary,
  };
}

export default async function NewsDetailPage({ params }: Props) {
  const { id } = await params;
  const news = getNews(id);
  if (!news) notFound();

  // newsList는 최신순 정렬: 이전 글 = 더 오래된 글
  const index = newsList.findIndex((n) => n.id === news.id);
  const newer = newsList[index - 1];
  const older = newsList[index + 1];

  return (
    <>
      <PageHero
        eyebrow="NEWSROOM"
        title="새 소식"
        breadcrumbs={[
          { label: "홍보센터", href: "/news" },
          { label: news.category },
        ]}
      />

      <article className="py-20">
        <div className="wrap max-w-[860px]">
          <header className="border-b border-line pb-8">
            <span className="text-sm font-bold text-brand">
              {news.category}
            </span>
            <h2 className="mt-2 text-[clamp(24px,3vw,34px)] leading-[1.4] font-black tracking-[-0.02em]">
              {news.title}
            </h2>
            <time className="mt-3 block text-sm text-muted">{news.date}</time>
          </header>

          <div className="space-y-5 py-10 text-[17px] leading-[1.9] whitespace-pre-line">
            {news.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <nav
            aria-label="이전/다음 글"
            className="divide-y divide-line border-y border-line text-[15px]"
          >
            {newer && (
              <Link
                href={`/news/${newer.id}`}
                className="flex gap-6 py-4 hover:text-brand"
              >
                <span className="w-14 shrink-0 text-muted">다음 글</span>
                <span className="truncate">{newer.title}</span>
              </Link>
            )}
            {older && (
              <Link
                href={`/news/${older.id}`}
                className="flex gap-6 py-4 hover:text-brand"
              >
                <span className="w-14 shrink-0 text-muted">이전 글</span>
                <span className="truncate">{older.title}</span>
              </Link>
            )}
          </nav>

          <div className="mt-10 text-center">
            <Link
              href="/news"
              className="inline-block rounded-[10px] bg-navy px-8 py-3.5 font-bold text-white transition hover:bg-brand"
            >
              목록으로
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
