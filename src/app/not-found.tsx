import Link from "next/link";

export default function NotFound() {
  return (
    <section className="hero-bg flex min-h-[80vh] items-center pt-20 text-white">
      <div className="wrap text-center">
        <small className="text-[13px] tracking-[0.3em] opacity-75">
          404 NOT FOUND
        </small>
        <h1 className="mt-4 text-[clamp(28px,4vw,44px)] font-black">
          페이지를 찾을 수 없습니다
        </h1>
        <p className="mt-4 opacity-80">
          주소가 잘못되었거나 페이지가 이동·삭제되었습니다.
        </p>
        <Link
          href="/"
          className="mt-10 inline-block rounded-[10px] bg-white px-8 py-3.5 font-bold text-navy"
        >
          홈으로
        </Link>
      </div>
    </section>
  );
}
