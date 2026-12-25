"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Globe, Search } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

const NAV_ITEMS = [
  { href: "/#catalog", label: "Каталог" },
  { href: "/#categories", label: "Категории" },
  { href: "/about", label: "О проекте" },
  { href: "/contacts", label: "Контакты" },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-brand-border/80 bg-brand-bg/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <BrandLogo />

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Основная навигация">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-brand-surface text-white"
                      : "text-slate-300 hover:text-white hover:bg-brand-surface/70"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-2.5">
            <Link
              href="/#catalog"
              className="inline-flex items-center gap-2 rounded-xl border border-brand-border bg-brand-surface px-3.5 py-2 text-sm text-slate-300 hover:border-brand-violet/70 hover:text-white transition-colors"
            >
              <Search className="h-4 w-4 text-brand-cyan" />
              <span>Поиск по каталогу</span>
            </Link>
            <Link
              href="/en/about"
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                pathname === "/en/about"
                  ? "border-brand-cyan bg-brand-cyan/15 text-brand-cyan"
                  : "border-brand-border bg-brand-surface/60 text-slate-300 hover:border-slate-500 hover:text-white"
              }`}
              title="English B2B Overview"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>EN</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              href="/en/about"
              className="inline-flex items-center gap-1 rounded-lg border border-brand-border bg-brand-surface px-2.5 py-1.5 text-xs font-semibold text-slate-200"
            >
              <Globe className="h-3.5 w-3.5 text-brand-cyan" />
              EN
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex items-center justify-center rounded-lg border border-brand-border bg-brand-surface p-2 text-slate-200 hover:text-white"
              aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-brand-border bg-brand-surface px-4 py-4 space-y-1.5">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-base font-medium text-slate-200 hover:bg-brand-surfaceHover hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/en/about"
            onClick={() => setMobileOpen(false)}
            className="block rounded-lg px-3 py-2.5 text-base font-medium text-brand-cyan hover:bg-brand-surfaceHover"
          >
            English B2B About
          </Link>
        </div>
      )}
    </header>
  );
}
