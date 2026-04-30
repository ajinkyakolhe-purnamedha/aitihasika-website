import type { Metadata } from "next";
import { Fraunces, Inter, Noto_Serif_Devanagari } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const devanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aitihasika.com"),
  title: "AItihasika — Step into history. Talk to it. Learn from it.",
  description:
    "AI mentors and immersive scenes, built for UPSC aspirants. EdTech 3.0 — replacing passive video lectures with adventure-first learning.",
  openGraph: {
    title: "AItihasika — Step into history. Talk to it. Learn from it.",
    description:
      "AI mentors and immersive scenes, built for UPSC aspirants. EdTech 3.0 — replacing passive video lectures with adventure-first learning.",
    url: "https://aitihasika.com",
    siteName: "AItihasika",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AItihasika — Step into history. Talk to it. Learn from it.",
    description:
      "AI mentors and immersive scenes, built for UPSC aspirants. EdTech 3.0 — replacing passive video lectures with adventure-first learning.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${devanagari.variable}`}
    >
      <body className="bg-parchment text-ink font-body antialiased">
        {children}
      </body>
    </html>
  );
}
