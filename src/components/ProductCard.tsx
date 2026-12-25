import Link from "next/link";
import {
  Globe2,
  KeyRound,
  Layers,
  Lock,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import type { PreviewCatalogItem } from "@/domain/types";

interface ProductCardProps {
  item: PreviewCatalogItem;
}

export function ProductCard({ item }: ProductCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-brand-border bg-brand-surface shadow-card transition-all duration-200 hover:border-brand-violet/60">
      {/* Visual Header */}
      <div
        className="relative p-4 sm:p-5 text-white"
        style={{
          background: `linear-gradient(135deg, ${item.accentFrom} 0%, ${item.accentTo} 100%)`,
        }}
      >
        <div className="flex items-start justify-between gap-2">
          <span className="inline-flex items-center rounded-lg bg-black/35 px-2.5 py-1 text-xs font-semibold backdrop-blur-sm">
            {item.platformLabel}
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm">
            {item.isFlagshipAnticipated && <Sparkles className="h-3 w-3" />}
            {item.statusLabel}
          </span>
        </div>

        <div className="mt-5">
          <p className="text-[11px] font-medium uppercase tracking-wider text-white/80">
            {item.productTypeLabel}
          </p>
          <h3 className="mt-1 font-display text-base sm:text-lg font-bold leading-snug text-white">
            <Link
              href={`/catalog/${item.slug}`}
              className="hover:underline underline-offset-4 focus:outline-none"
            >
              {item.title}
            </Link>
          </h3>
          <p className="mt-1.5 inline-flex items-center rounded-md bg-black/25 px-2 py-0.5 text-xs font-semibold text-white/95">
            {item.denominationOrEdition}
          </p>
        </div>
      </div>

      {/* Structured Specs Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <dl className="space-y-2.5 text-xs sm:text-sm">
          <div className="flex items-start gap-2.5">
            <Globe2 className="h-4 w-4 text-brand-cyan shrink-0 mt-0.5" />
            <div>
              <dt className="text-[11px] uppercase tracking-wider text-slate-400">
                Регион активации
              </dt>
              <dd className="font-medium text-slate-100">{item.region}</dd>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Layers className="h-4 w-4 text-brand-violetBright shrink-0 mt-0.5" />
            <div>
              <dt className="text-[11px] uppercase tracking-wider text-slate-400">
                Номинал / Издание
              </dt>
              <dd className="font-medium text-slate-200">{item.denominationOrEdition}</dd>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <KeyRound className="h-4 w-4 text-brand-coral shrink-0 mt-0.5" />
            <div>
              <dt className="text-[11px] uppercase tracking-wider text-slate-400">
                Способ активации
              </dt>
              <dd className="text-slate-300 leading-snug">{item.activationMethod}</dd>
            </div>
          </div>
        </dl>

        {item.disclaimer && (
          <p className="mt-3 rounded-lg border border-amber-500/25 bg-amber-500/10 px-2.5 py-2 text-[11px] leading-relaxed text-amber-200">
            {item.disclaimer}
          </p>
        )}

        {/* Footer: Honest Price Slot & Disabled Purchase Button */}
        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between border-t border-brand-border/80 pt-4">
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-slate-400">
                Стоимость
              </span>
              <span className="font-display text-sm sm:text-base font-bold text-brand-cyan">
                {item.priceLabel}
              </span>
            </div>
            <Link
              href={`/catalog/${item.slug}`}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-white transition-colors"
            >
              Подробнее
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <button
            type="button"
            disabled
            aria-disabled="true"
            title="Продажи откроются после запуска магазина и подключения поставщиков"
            className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-xl border border-brand-border bg-brand-bg/80 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-400 cursor-not-allowed"
          >
            <Lock className="h-3.5 w-3.5 shrink-0" />
            <span>Магазин готовится к открытию</span>
          </button>
        </div>
      </div>
    </article>
  );
}
