import type { Metadata, Viewport } from "next";
import { Geist_Mono, Instrument_Sans } from "next/font/google";
import { Header } from "@/components/header";
import { profile } from "@/lib/content";
import "./globals.css";

const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

const title = `${profile.name} · ${profile.role}`;
const description =
  "AI engineer in Kerala, India, building multi-agent systems, retrieval pipelines and the evaluations that keep them reliable.";

// Change this one line when a custom domain is connected.
const siteUrl = "https://rahulchandran-ai.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title,
  description,
  openGraph: { title, description, type: "profile", url: "/", images: [{ url: "/rahul.jpg", width: 800, height: 800, alt: profile.name }] },
  twitter: { card: "summary" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only z-50 rounded-md bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Header />
        {children}
      </body>
    </html>
  );
}
