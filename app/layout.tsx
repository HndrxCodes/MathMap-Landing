import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import { SITE_URL, GITHUB, GSC_VERIFICATION } from "@/lib/config";
import "./globals.css";
const jak = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["700", "800"], variable: "--f-d" });
const inter = Inter({ subsets: ["latin"], variable: "--f-b" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["600"], variable: "--f-m" });
const desc = "MathMap is an AI-assisted mathematics learning platform that finds the misconceptions behind your mistakes and shows you where to begin. Made for students preparing for SAT, SNBT and school exams.";
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "MathMap AI — Math diagnostic and learning path for students",
  verification: GSC_VERIFICATION ? { google: GSC_VERIFICATION } : undefined,
  description: desc, alternates: { canonical: "/" },
  openGraph: { title: "MathMap — Diagnose · AI", description: desc, type: "website", siteName: "MathMap", url: "/",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "MathMap — Diagnose · AI", type: "image/jpeg" }] },
  twitter: { card: "summary_large_image", title: "MathMap — Diagnose · AI", description: desc, images: ["/og-image.jpg"] }, icons: { icon: "/logo/icon.svg" },
};
export const viewport: Viewport = { themeColor: "#050507", viewportFit: "cover", colorScheme: "dark" };
const ld = { "@context": "https://schema.org", "@type": "WebApplication", name: "MathMap", applicationCategory: "EducationalApplication", description: desc, url: SITE_URL, sameAs: [GITHUB] };
export default function Root({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className={`${jak.variable} ${inter.variable} ${mono.variable}`}><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />{children}</body></html>);
}
