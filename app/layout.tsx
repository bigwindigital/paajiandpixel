import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Paaji & Pixels | Desi roots. Digital moves.",
  description: "A creative digital growth studio blending strategy, creativity and performance to help ambitious brands grow online.",
  metadataBase: new URL("https://paajiandpixels.com"),
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg"
  },
  openGraph: {
    title: "Paaji & Pixels — Desi roots. Digital moves.",
    description: "Creative thinking. Digital growth. Full-on Paaji energy.",
    type: "website",
    images: ["/paaji-pixels-logo.svg"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Paaji & Pixels — Desi roots. Digital moves.",
    description: "Creative thinking. Digital growth. Full-on Paaji energy.",
    images: ["/paaji-pixels-logo.svg"]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
