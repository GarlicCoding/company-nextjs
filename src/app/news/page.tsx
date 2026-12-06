import type { Metadata } from "next";
import NewsBoard from "@/components/NewsBoard";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "홍보센터",
  description: "한빛테크의 보도자료, 공지사항, 채용 소식을 확인하세요.",
};

export default function NewsPage() {
  return (
    <>
      <PageHero
        eyebrow="NEWSROOM"
        title="새 소식"
        description="한빛테크의 새로운 소식을 전해 드립니다."
        breadcrumbs={[{ label: "홍보센터" }]}
      />
      <section className="py-24">
        <div className="wrap">
          <NewsBoard />
        </div>
      </section>
    </>
  );
}
