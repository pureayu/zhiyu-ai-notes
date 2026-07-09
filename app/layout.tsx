import type { Metadata } from "next";
import "./globals.css";

const title = "知屿 AI Notes｜把复杂的 AI 学成清晰的知识地图";
const description =
  "记录大模型、Agent、生成式 AI 与实践中的思考。没有术语堆砌，只有可以真正带走的理解。";
const siteUrl = "https://pureayu.github.io/zhiyu-ai-notes/";
const socialImage = `${siteUrl}og.png`;
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "知屿 AI Notes",
  keywords: [
    "AI 学习",
    "大模型",
    "Agent",
    "生成式 AI",
    "RAG",
    "论文笔记",
  ],
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: `${basePath}/favicon.png`,
    shortcut: `${basePath}/favicon.png`,
  },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    siteName: "知屿 AI Notes",
    title,
    description,
    url: siteUrl,
    images: [
      {
        url: socialImage,
        width: 1200,
        height: 630,
        alt: "知屿 AI Notes——把复杂的 AI 学成清晰的知识地图",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
