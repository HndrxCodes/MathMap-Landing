import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono, IBM_Plex_Sans } from "next/font/google";
import { SITE_URL, GITHUB, GSC_VERIFICATION } from "@/lib/config";
import "./globals.css";
const jak = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["700", "800"], variable: "--f-d" });
const inter = Inter({ subsets: ["latin"], variable: "--f-b" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["600"], variable: "--f-m" });
const plex = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--f-c" });
const desc = "Struggling with math even after studying? MathMap runs a short adaptive diagnostic, traces your mistakes to the weak foundation skill behind them, and builds a learning path that starts there. For SAT, SNBT and school exams.";
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "MathMap — Find the root cause of your math struggles",
  verification: GSC_VERIFICATION ? { google: GSC_VERIFICATION } : undefined,
  description: desc, alternates: { canonical: "/" },
  openGraph: { title: "MathMap — Find the root cause of your math struggles", description: desc, type: "website", siteName: "MathMap", url: "/",
    images: [{ url: "/og-image.jpg?v=2", width: 1200, height: 630, alt: "MathMap — You’re not bad at math. Something earlier never clicked.", type: "image/jpeg" }] },
  twitter: { card: "summary_large_image", title: "MathMap — Find the root cause of your math struggles", description: desc, images: ["/og-image.jpg?v=2"] }, icons: { icon: "/logo/icon.svg" },
};
export const viewport: Viewport = { themeColor: "#050507", viewportFit: "cover", colorScheme: "dark" };
const ld = { "@context": "https://schema.org", "@type": "WebApplication", name: "MathMap", applicationCategory: "EducationalApplication", description: desc, url: SITE_URL, sameAs: [GITHUB] };
export default function Root({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className={`${jak.variable} ${inter.variable} ${mono.variable} ${plex.variable}`}><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />{children}</body></html>);
}
