import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Globe2, Server, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "About IGRAYUITOCHKA (B2B Overview)",
  description:
    "IGRAYUITOCHKA is an independent Russian-language digital gaming retail storefront preparing for launch.",
};

export default function EnglishAboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10" lang="en">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Russian Storefront</span>
      </Link>

      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/40 bg-brand-cyan/10 px-3 py-1 text-xs font-semibold text-brand-cyan">
          <span>B2B &amp; Wholesale Partner Information</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
          About IGRAYUITOCHKA
        </h1>
        <p className="text-base leading-relaxed text-slate-300">
          <strong className="text-white">IGRAYUITOCHKA</strong> («ИграюИточка»)
          is an independent Russian-language e-commerce storefront focused on
          digital gaming products: platform gift cards (PlayStation, Steam,
          Xbox, Nintendo), digital game keys, DLC, and gaming subscriptions.
        </p>
      </div>

      {/* Honest Launch Status */}
      <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 text-sm text-amber-100 leading-relaxed">
        <strong className="font-semibold text-white">
          Current Status — Pre-Launch Preview (Stage 1):
        </strong>{" "}
        This public URL demonstrates our storefront layout, product taxonomy,
        and regional transparency standards. Live retail sales, pricing, and
        checkout are intentionally disabled until wholesale supply agreements,
        catalog verification, and payment onboarding are finalized.
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-brand-border bg-brand-surface p-5">
          <Globe2 className="h-6 w-6 text-brand-cyan" />
          <h2 className="mt-3 font-display text-base font-bold text-white">
            Target Market &amp; Focus
          </h2>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            Direct-to-consumer retail store for Russian-speaking gamers. Every
            product card clearly specifies platform, activation region,
            denomination/edition, and redemption instructions prior to checkout.
          </p>
        </div>

        <div className="rounded-2xl border border-brand-border bg-brand-surface p-5">
          <Server className="h-6 w-6 text-brand-violetBright" />
          <h2 className="mt-3 font-display text-base font-bold text-white">
            Technical Architecture
          </h2>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            Built on Next.js &amp; TypeScript with a decoupled multi-supplier
            adapter layer, prepared for wholesale API integration, automated
            stock/price sync, idempotent order processing, and PostgreSQL
            persistence in Stage 2.
          </p>
        </div>

        <div className="rounded-2xl border border-brand-border bg-brand-surface p-5">
          <ShieldCheck className="h-6 w-6 text-brand-mint" />
          <h2 className="mt-3 font-display text-base font-bold text-white">
            Compliance &amp; Integrity
          </h2>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            Not a classifieds board or third-party marketplace clone. No fake
            reviews, no fabricated stock counts, and no unauthorized partner
            badges. Seller legal details and refund terms will be published
            before live sales begin.
          </p>
        </div>
      </div>

      <section className="rounded-2xl border border-brand-border bg-brand-surface p-6 space-y-4">
        <h2 className="font-display text-lg font-bold text-white">
          Planned Product Categories
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-300">
          {[
            "PlayStation Store Gift Cards & Subscriptions (region-labeled)",
            "Steam Wallet Gift Cards, PC Games & DLC",
            "Xbox Gift Cards & Xbox Game Pass Subscriptions",
            "Nintendo eShop Cards & Nintendo Switch Online",
          ].map((point) => (
            <li key={point} className="flex items-start gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-brand-mint shrink-0 mt-0.5" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-brand-border bg-brand-surface/70 p-6 space-y-2">
        <h2 className="font-display text-base font-bold text-white">
          Business Inquiries
        </h2>
        <p className="text-sm text-slate-400 leading-relaxed">
          Official business contact email and corporate details will be
          published here once confirmed by the store owner prior to launch.
          Wholesale partners who received this URL directly may reply via our
          existing onboarding correspondence.
        </p>
      </section>
    </div>
  );
}
