import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  weight: ["200", "300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Piar Medya | Dijital Tasarım & Medya",
    template: "%s | Piar Medya",
  },
  description:
    "Minimalist yaklaşım, güçlü içerik. Dijital pazarlama, web tasarımı ve sosyal medya yönetimi alanında profesyonel çözümler.",
  keywords: [
    "dijital tasarım",
    "web tasarım",
    "sosyal medya yönetimi",
    "marka kimliği",
    "portfolyo",
  ],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: "Piar Medya",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground grain-overlay">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
