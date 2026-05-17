import type { Metadata, Viewport } from "next";
import "./globals.css";
import { BottomNav } from "@/components/bottom-nav";
import { Nav } from "@/components/nav";
import { Providers } from "@/components/providers";

export const metadata: Metadata = {
  title: {
    default: "GlowCart - AI Beauty Marketplace",
    template: "%s | GlowCart"
  },
  description: "Shop beauty products, book services, follow creators, and join live shopping drops on GlowCart.",
  keywords: ["beauty marketplace", "cosmetics", "skincare", "AI beauty", "creator commerce", "beauty services"],
  openGraph: {
    title: "GlowCart",
    description: "AI-powered beauty commerce, services, and creator storefronts.",
    type: "website"
  }
};

export const viewport: Viewport = {
  themeColor: "#fff1f4",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <Providers>
          <Nav />
          <main className="pb-24 md:pb-0">{children}</main>
          <BottomNav />
        </Providers>
      </body>
    </html>
  );
}
