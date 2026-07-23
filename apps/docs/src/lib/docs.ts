import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";
import { allDocItems } from "./navigation";
import { mdxComponents } from "@/components/mdx-components";

const DOCS_DIR = path.join(process.cwd(), "content/docs");

export type DocFrontmatter = {
  title: string;
  description?: string;
};

export function getDocFilePath(slug: string) {
  return path.join(DOCS_DIR, `${slug}.mdx`);
}

export function docExists(slug: string) {
  return fs.existsSync(getDocFilePath(slug));
}

export function getAllDocSlugs() {
  return allDocItems.map((item) => item.slug);
}

export async function getCompiledDoc(slug: string) {
  const filePath = getDocFilePath(slug);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const source = fs.readFileSync(filePath, "utf-8");
  const { content, data } = matter(source);
  const frontmatter = data as DocFrontmatter;

  const { content: mdxContent } = await compileMDX({
    source: content,
    components: mdxComponents,
    options: {
      parseFrontmatter: false,
    },
  });

  return {
    slug,
    frontmatter: {
      title: frontmatter.title ?? slug,
      description: frontmatter.description,
    },
    content: mdxContent,
  };
}

export function getSearchIndex() {
  return allDocItems.map((item) => {
    const filePath = getDocFilePath(item.slug);
    let description = item.description ?? "";

    if (fs.existsSync(filePath)) {
      const source = fs.readFileSync(filePath, "utf-8");
      const { data } = matter(source);
      description = (data.description as string | undefined) ?? description;
    }

    return {
      title: item.title,
      slug: item.slug,
      description,
      href: `/docs/${item.slug}`,
    };
  });
}
