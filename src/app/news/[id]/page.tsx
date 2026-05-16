import { notFound } from "next/navigation";
import { getNewsContent } from "@/lib/news-content";
import NewsArticle from "./NewsArticle";

export default async function NewsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const article = getNewsContent(id);
  if (!article) notFound();

  return <NewsArticle article={article} />;
}
