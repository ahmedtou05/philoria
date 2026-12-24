import { notFound } from "next/navigation";
import { getCatalog } from "@/modules/catalog/public";
import { WorkCard } from "@/modules/catalog/components";

export default async function AuthorPage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  const works = (await getCatalog()).filter((work) => work.author.handle === username);
  if (!works.length) notFound();
  const { author } = works[0];
  return <div className="wrap page-space"><h1>{author.name}</h1>
    <p className="measure">{author.bio}</p>
    <div className="work-results">{works.map((work) => <WorkCard key={work.slug} work={work} />)}</div>
  </div>;
}
