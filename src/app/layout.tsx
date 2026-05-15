import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/contexts/AppContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "GeoFruct – ხილის მწარმოებელთა ასოციაცია",
    template: "%s | GeoFruct",
  },
  description:
    "GeoFruct აერთიანებს 150+ ხილის მწარმოებელს საქართველოში. ვაშლი, ყურძენი, მანდარინი, კაკალი, ალუბალი, თხილი. ვირტუალური ტური, მომწოდებლების კატალოგი.",
  keywords: ["ქართული ხილი", "GeoFruct", "Georgian fruit", "ვაშლი", "ყურძენი", "export Georgia"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ka" data-theme="light">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&family=BPG+Arial&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex flex-col min-h-full" style={{ background: "var(--bg)", color: "var(--text)" }}>
        <AppProvider>
          <Header />
          <main className="flex-1 pt-16">{children}</main>
          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}
