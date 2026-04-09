import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "2026 Masters Predictions | Top 10 Expert Picks",
  description:
    "Expert predictions for the 2026 Masters Tournament at Augusta National. Detailed stats, analysis, and reasoning for each pick. Make your own predictions and compare with the community.",
  openGraph: {
    title: "2026 Masters Predictions | Top 10 Expert Picks",
    description:
      "Expert predictions for the 2026 Masters at Augusta National. Stats, analysis, and community picks.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
