import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import SmoothScroller from "@/components/SmoothScroller";
import Header from "@/components/Header";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Strata Build Co. | Custom Construction, Built to Last",
  description:
    "Strata Build Co. designs and builds custom homes, additions, and commercial spaces from the foundation up — engineered with precision, delivered on schedule.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${oswald.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-paper text-ink" suppressHydrationWarning>
        <Header />
        <SmoothScroller>{children}</SmoothScroller>
      </body>
    </html>
  );
}
