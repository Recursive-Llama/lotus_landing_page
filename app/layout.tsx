import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lotus Protocol Labs — exploring the architecture of intelligence",
  description:
    "An independent AI research lab investigating how intelligence can become more capable as knowledge, experience and complexity accumulate.",
  metadataBase: new URL("https://www.lotusprotocol.xyz"),
  openGraph: {
    title: "Lotus Protocol Labs — exploring the architecture of intelligence",
    description:
      "An independent AI research lab investigating how intelligence can become more capable as knowledge, experience and complexity accumulate.",
    images: [
      {
        url: "/social-card.png",
        width: 1200,
        height: 630,
        alt: "Lotus Protocol Labs",
      },
    ],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover" as const,
  themeColor: "#0a0b10",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
