import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Inter, Unbounded } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const unbounded = Unbounded({
  subsets: ["latin", "cyrillic"],
  variable: "--font-unbounded",
  weight: ["600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://igrayuitochka.ru"
  ),
  title: {
    default: "ИграюИточка (IGRAYUITOCHKA) — Цифровые игровые товары",
    template: "%s | ИграюИточка (IGRAYUITOCHKA)",
  },
  description:
    "ИграюИточка (IGRAYUITOCHKA) — независимый интернет-магазин цифровых игровых товаров: карты пополнения PlayStation, Steam, Xbox, Nintendo, игры, DLC и подписки. Магазин готовится к открытию.",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "ИграюИточка (IGRAYUITOCHKA)",
    title: "ИграюИточка (IGRAYUITOCHKA) — Цифровые игровые товары",
    description:
      "Независимый интернет-магазин цифровых игровых товаров: PlayStation, Steam, Xbox, Nintendo, подарочные карты, игры и подписки. Магазин готовится к открытию.",
    images: [{ url: "/images/hero-banner.jpg", width: 1376, height: 768 }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0E17",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${inter.variable} ${unbounded.variable}`}>
      <body className="min-h-screen flex flex-col bg-brand-bg text-slate-100 font-sans selection:bg-brand-violet/40 selection:text-white">
        {/* Transparent Pre-Launch Status Bar */}
        <div className="bg-gradient-to-r from-brand-violet/25 via-brand-surface to-brand-coral/20 border-b border-brand-border/80">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
            <div className="flex items-center gap-2 text-slate-200">
              <span className="inline-flex h-2 w-2 rounded-full bg-amber-400 shrink-0" />
              <span>
                <strong className="font-semibold text-white">
                  Магазин готовится к открытию.
                </strong>{" "}
                <span className="text-slate-300">
                  Представлена демонстрационная витрина структуры каталога — продажи пока не открыты.
                </span>
              </span>
            </div>
            <Link
              href="/en/about"
              className="text-xs font-medium text-brand-cyan hover:text-white transition-colors underline underline-offset-4 shrink-0"
            >
              EN · B2B About
            </Link>
          </div>
        </div>

        <SiteHeader />

        <main className="flex-1">{children}</main>

        <SiteFooter />
      </body>
    </html>
  );
}
