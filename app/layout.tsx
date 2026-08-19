import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");

  return {
    title: "CorePrint | 출력은 그대로, 낭비만 줄이다",
    description: "공간 패턴 기반 출력 데이터 최적화 소프트웨어 CorePrint",
    metadataBase: new URL(`${protocol}://${host}`),
    openGraph: {
      title: "CorePrint | 더 적게 쓰고, 그대로 선명하게",
      description: "기존 프린터는 그대로, 잉크와 토너 낭비만 줄이는 출력 최적화 소프트웨어",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "CorePrint 공간 패턴 기반 출력 최적화" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "CorePrint | 더 적게 쓰고, 그대로 선명하게",
      description: "기존 프린터는 그대로, 잉크와 토너 낭비만 줄이는 출력 최적화 소프트웨어",
      images: ["/og.png"],
    },
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
