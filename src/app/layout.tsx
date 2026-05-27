import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "败犬女主太多了 | 負けヒロインが多すぎる!",
  description: "《败犬女主太多了》粉丝站 — 小说阅读 · 在线看番 · 图片画廊",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="text-center text-xs text-text-light py-6 border-t border-pink/10">
          <p>败犬女主太多了 — 粉丝站</p>
          <p className="mt-1">負けヒロインが多すぎる！ © 作者</p>
        </footer>
      </body>
    </html>
  );
}
