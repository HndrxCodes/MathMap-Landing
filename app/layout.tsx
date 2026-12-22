import type { Metadata, Viewport } from "next";
import { SITE_URL, GITHUB, GSC_VERIFICATION } from "@/lib/config";
import "./globals.css";
import "@fontsource/plus-jakarta-sans/latin-600.css";
import "@fontsource/plus-jakarta-sans/latin-700.css";
import "@fontsource/plus-jakarta-sans/latin-800.css";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/inter/latin-700.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "@fontsource/jetbrains-mono/latin-600.css";
import "@fontsource/ibm-plex-sans/latin-400.css";
import "@fontsource/ibm-plex-sans/latin-500.css";
import "@fontsource/ibm-plex-sans/latin-600.css";
const desc = "Struggling with math even after studying? MathMap runs a short adaptive diagnostic, traces your mistakes to the weak foundation skill behind them, and builds a learning path that starts there. For SAT, SNBT and school exams.";
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "MathMap — Find the root cause of your math struggles",
  verification: GSC_VERIFICATION ? { google: GSC_VERIFICATION } : undefined,
  description: desc, alternates: { canonical: "/" },
  openGraph: { title: "MathMap — Find the root cause of your math struggles", description: desc, type: "website", siteName: "MathMap", url: "/",
    images: [{ url: "/og-image.jpg?v=3", width: 1200, height: 630, alt: "MathMap — You’re not bad at math. Something earlier never clicked.", type: "image/jpeg" }] },
  twitter: { card: "summary_large_image", title: "MathMap — Find the root cause of your math struggles", description: desc, images: ["/og-image.jpg?v=3"] }, icons: { icon: "/logo/icon.svg" },
};
export const viewport: Viewport = { themeColor: "#050507", viewportFit: "cover", colorScheme: "dark" };
const ld = { "@context": "https://schema.org", "@type": "WebApplication", name: "MathMap", applicationCategory: "EducationalApplication", description: desc, url: SITE_URL, sameAs: [GITHUB] };
export default function Root({ children }: { children: React.ReactNode }) {
  return (<html lang="en" ><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />{children}</body></html>);
}
