import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "자막 AI - 일본어 전용 자막 제작 서비스",
  description: "AI 기반 일본어 자막 추출 및 한국어 번역 서비스. 빠르고 정확한 자막 제작을 경험해보세요.",
  keywords: ["자막", "일본어", "번역", "AI", "자동자막", "동영상"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="dark">
      <body className="bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
