import { ArchiveStage } from "@/features/novels/components/archive-stage";
import { galleryItems } from "@/features/novels/gallery";

export default function HomePage() {
  return (
    <main>
      <ArchiveStage items={galleryItems} />
    </main>
  );
}
