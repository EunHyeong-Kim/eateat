import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "직딩이 점심 | 기분 기반 점심 추천",
  description:
    "오늘 점심, 뭐 먹지? 기분에 맞는 점심 추천 서비스.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className="font-sans antialiased bg-gradient-to-b from-pink-100 via-pink-50 to-pink-100 min-h-screen"
      >
        {children}
      </body>
    </html>
  );
}
