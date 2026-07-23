import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocPager } from "@/components/doc-pager";
import { getCompiledDoc, getAllDocSlugs } from "@/lib/docs";
import { getAdjacentDocs } from "@/lib/navigation";

type PageProps = {
  params: Promise<{ slug?: string[] }>;
};

export async function generateStaticParams() {
  return getAllDocSlugs().map((slug) => ({
    slug: slug.split("/"),
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug: slugParts } = await params;
  const slug = slugParts?.join("/") ?? "introduction";
  const doc = await getCompiledDoc(slug);

  if (!doc) {
    return { title: "Not Found" };
  }

  return {
    title: doc.frontmatter.title,
    description: doc.frontmatter.description,
  };
}

export default async function DocPage({ params }: PageProps) {
  const { slug: slugParts } = await params;
  const slug = slugParts?.join("/") ?? "introduction";
  const doc = await getCompiledDoc(slug);

  if (!doc) {
    notFound();
  }

  const { prev, next } = getAdjacentDocs(slug);

  return (
    <article className="prose mx-auto max-w-3xl">
      {doc.frontmatter.description ? (
        <p className="!mt-0 text-lg text-muted-foreground">{doc.frontmatter.description}</p>
      ) : null}
      {doc.content}
      <DocPager prev={prev} next={next} />
    </article>
  );
}
