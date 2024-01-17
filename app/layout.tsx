import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "800"],
});

export const metadata: Metadata = {
  title: "Superfit",
  description: "Reach the next level with your personal AI Fitness Coach",
  keywords: ["fitness", "ai", "coach", "personal", "workout", "nutrition"],
  metadataBase: new URL("https://superfit-iota.vercel.app/"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://superfit-iota.vercel.app",
    title: "Superfit",
    description: "Reach the next level with your personal AI Fitness Coach",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={manrope.className}>{children}</body>
    </html>
  );
}
