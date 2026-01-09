import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import Footer from "@/components/ui/Footer";
import { auth } from "@/lib/auth";
import SessionProvider from "@/components/SessionProvider";
import "./globals.scss";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "800"],
});

const baseUrl = process.env.NEXTAUTH_URL || process.env.NEXT_PUBLIC_BASE_URL || "https://superfit-iota.vercel.app";

export const metadata: Metadata = {
  title: "Superfit",
  description: "Reach the next level with your personal AI Fitness Coach",
  keywords: ["fitness", "ai", "coach", "personal", "workout", "nutrition"],
  metadataBase: new URL(baseUrl),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: baseUrl,
    title: "Superfit",
    description: "Reach the next level with your personal AI Fitness Coach",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  return (
    <html lang="en">
      <SessionProvider session={session}>
        <body className={manrope.className}>
          {children}
          <Footer />
        </body>
      </SessionProvider>
    </html>
  );
}
