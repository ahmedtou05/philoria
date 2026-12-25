import { ArchiveStage } from "@/features/novels/components/archive-stage";
import { featuredNovel } from "@/features/novels/featured";

export default function HomePage() {
  return (
    <main>
      <ArchiveStage novel={featuredNovel} />
    </main>
  );
}
