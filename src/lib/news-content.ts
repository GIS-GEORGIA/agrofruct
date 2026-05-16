import fs from "fs";
import path from "path";
import matter from "gray-matter";

const CONTENT_DIR = path.join(process.cwd(), "content", "news");

export type NewsContent = {
  id: string;
  title: string;
  titleKa: string;
  date: string;
  category: string;
  categoryKa: string;
  excerpt: string;
  excerptKa: string;
  content: string; // raw markdown
};

export function getNewsContent(id: string): NewsContent | null {
  const filePath = path.join(CONTENT_DIR, `${id}.md`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  return {
    id: data.id ?? id,
    title: data.title ?? "",
    titleKa: data.titleKa ?? "",
    date: data.date ?? "",
    category: data.category ?? "",
    categoryKa: data.categoryKa ?? "",
    excerpt: data.excerpt ?? "",
    excerptKa: data.excerptKa ?? "",
    content,
  };
}

export function getAllNewsIds(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(".md", ""));
}
