import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ReviewBot — AI Review Responses for Local Businesses",
  description:
    "Respond to every Google review in seconds, not hours. ReviewBot uses AI to draft perfect, personalized replies. One click to publish.",
  keywords: "review management, AI review responses, Google review tool, local business reviews",
  openGraph: {
    title: "ReviewBot — AI Review Responses for Local Businesses",
    description: "Respond to every review in seconds with AI. Improve local SEO. Never lose a customer.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
