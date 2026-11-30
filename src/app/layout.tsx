import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#F7F6F2",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Prabhu Satwika — Software Engineer & AI Engineer",
  description:
    "Portfolio of Machavarapu Prabhu Satwika — Computer Science Engineering student building AI systems, RAG applications, and full-stack software.",
  keywords: [
    "Machavarapu Prabhu Satwika",
    "Prabhu Satwika",
    "Software Engineer",
    "AI Engineer",
    "Full-Stack Developer",
    "Git-Analyzer",
    "Next.js 15",
    "Hyderabad",
  ],
  authors: [{ name: "Machavarapu Prabhu Satwika" }],
  creator: "Machavarapu Prabhu Satwika",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Prabhu Satwika — Software Engineer & AI Engineer",
    description:
      "Building intelligent software for real-world problems.",
    siteName: "Prabhu Satwika",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500;600&family=Manrope:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#F7F6F2] text-[#191919] antialiased">
        {children}
      </body>
    </html>
  );
}
