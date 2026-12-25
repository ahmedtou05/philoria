import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <h1>فيلوريا</h1>

      <p>لكل حكاية بداية.</p>

      <button>ابدأ القراءة</button>

      <Link href="/about">
        عن فيلوريا
      </Link>
    </main>
  );
}