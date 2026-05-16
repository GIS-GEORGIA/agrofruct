"use client";

import { useApp } from "@/contexts/AppContext";
import type { NewsContent } from "@/lib/news-content";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ReactMarkdown from "react-markdown";

// Facebook embed component
function FacebookEmbed({ url }: { url: string }) {
  const encodedUrl = encodeURIComponent(url);
  return (
    <div className="my-6 flex justify-center">
      <iframe
        src={`https://www.facebook.com/plugins/post.php?href=${encodedUrl}&show_text=true&width=500`}
        width="500"
        height="200"
        style={{ border: "none", overflow: "hidden", maxWidth: "100%" }}
        scrolling="no"
        allowFullScreen
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
      />
    </div>
  );
}

// Parse ::facebook[url] directives from markdown content
function parseContent(raw: string): Array<{ type: "md" | "facebook"; value: string }> {
  const parts: Array<{ type: "md" | "facebook"; value: string }> = [];
  const regex = /::facebook\[([^\]]+)\]/g;
  let last = 0;
  let match;

  while ((match = regex.exec(raw)) !== null) {
    if (match.index > last) {
      parts.push({ type: "md", value: raw.slice(last, match.index) });
    }
    parts.push({ type: "facebook", value: match[1] });
    last = match.index + match[0].length;
  }
  if (last < raw.length) {
    parts.push({ type: "md", value: raw.slice(last) });
  }
  return parts;
}

export default function NewsArticle({ article }: { article: NewsContent }) {
  const { lang } = useApp();

  const title    = lang === "ka" ? article.titleKa    : article.title;
  const category = lang === "ka" ? article.categoryKa : article.category;
  const parts    = parseContent(article.content);

  const date = new Date(article.date).toLocaleDateString(
    lang === "ka" ? "ka-GE" : "en-GB",
    { day: "2-digit", month: "long", year: "numeric" }
  );

  return (
    <div className="min-h-screen" style={{ background: "var(--bg)" }}>
      <div className="max-w-3xl mx-auto px-6 py-16">
        {/* Back */}
        <Link
          href="/news"
          className="inline-flex items-center gap-2 text-sm mb-10 hover:opacity-70 transition-opacity"
          style={{ color: "var(--green)" }}
        >
          <ArrowLeft className="w-4 h-4" />
          {lang === "ka" ? "სიახლეებზე დაბრუნება" : "Back to News"}
        </Link>

        {/* Meta */}
        <div className="flex items-center gap-3 mb-4">
          <span
            className="text-xs font-medium px-3 py-1 rounded-full border"
            style={{
              background: "var(--green-bg)",
              color: "var(--green)",
              borderColor: "var(--green-border)",
            }}
          >
            {category}
          </span>
          <span className="text-sm" style={{ color: "var(--text-muted)" }}>{date}</span>
        </div>

        {/* Title */}
        <h1
          className="text-4xl font-bold mb-10 leading-tight"
          style={{ fontFamily: "Montserrat, sans-serif", color: "var(--text)" }}
        >
          {title}
        </h1>

        {/* Content */}
        <div className="prose prose-lg max-w-none" style={{ color: "var(--text-2)" }}>
          {parts.map((part, i) =>
            part.type === "facebook" ? (
              <FacebookEmbed key={i} url={part.value} />
            ) : (
              <ReactMarkdown key={i}>{part.value}</ReactMarkdown>
            )
          )}
        </div>
      </div>
    </div>
  );
}
