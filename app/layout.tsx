import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

const title = "知屿 AI Notes｜把复杂的 AI 学成清晰的知识地图";
const description =
  "记录大模型、Agent、生成式 AI 与实践中的思考。没有术语堆砌，只有可以真正带走的理解。";

function firstHeaderValue(value: string | null) {
  return value?.split(",")[0]?.trim() || null;
}

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = firstHeaderValue(
    requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host"),
  );
  const forwardedProtocol = firstHeaderValue(
    requestHeaders.get("x-forwarded-proto"),
  );
  const protocol =
    forwardedProtocol ?? (host?.startsWith("localhost") ? "http" : "https");
  const siteUrl = host ? `${protocol}://${host}` : undefined;
  const socialImage = siteUrl ? `${siteUrl}/og.png` : undefined;

  return {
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
    icons: {
      icon: "/favicon.png",
      shortcut: "/favicon.png",
    },
    openGraph: {
      type: "website",
      locale: "zh_CN",
      siteName: "知屿 AI Notes",
      title,
      description,
      url: siteUrl,
      images: socialImage
        ? [
            {
              url: socialImage,
              width: 1200,
              height: 630,
              alt: "知屿 AI Notes——把复杂的 AI 学成清晰的知识地图",
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: socialImage ? [socialImage] : undefined,
    },
  };
}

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
