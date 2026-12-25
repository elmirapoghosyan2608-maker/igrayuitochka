import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Globe2,
  KeyRound,
  Layers,
  Lock,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import { PREVIEW_CATALOG, getPreviewItemBySlug } from "@/data/preview-catalog";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PREVIEW_CATALOG.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getPreviewItemBySlug(slug);
  if (!item) {
    return { title: "Товар не найден" };
  }
  return {
    title: `${item.title} (${item.denominationOrEdition}) — Preview`,
    description: item.shortDescription,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const item = getPreviewItemBySlug(slug);

  if (!item) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Link
        href="/#catalog"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Вернуться к демонстрационному каталогу</span>
      </Link>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Main Card Column */}
        <div className="lg:col-span-3 space-y-6">
          <div
            className="rounded-3xl p-6 sm:p-8 text-white shadow-card"
            style={{
              background: `linear-gradient(135deg, ${item.accentFrom} 0%, ${item.accentTo} 100%)`,
            }}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-black/35 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
                {item.platformLabel}
              </span>
              <span className="rounded-lg bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
                {item.productTypeLabel}
              </span>
              <span className="rounded-lg bg-black/25 px-3 py-1 text-xs font-semibold">
                {item.statusLabel}
              </span>
            </div>

            <h1 className="mt-5 font-display text-2xl sm:text-3xl font-extrabold leading-tight">
              {item.title}
            </h1>
            <p className="mt-2 inline-flex rounded-lg bg-black/25 px-3 py-1 text-sm font-semibold">
              {item.denominationOrEdition}
            </p>
            <p className="mt-4 text-sm sm:text-base text-white/90 leading-relaxed">
              {item.shortDescription}
            </p>
          </div>

          {/* Regional Warning */}
          <div className="rounded-2xl border border-brand-cyan/35 bg-brand-cyan/10 p-5">
            <div className="flex items-start gap-3">
              <Globe2 className="h-5 w-5 text-brand-cyan shrink-0 mt-0.5" />
              <div>
                <h2 className="text-sm font-bold text-white">
                  Регион активации: {item.region}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {item.regionNotice}
                </p>
              </div>
            </div>
          </div>

          {/* Activation Instructions Preview */}
          <div className="rounded-2xl border border-brand-border bg-brand-surface p-6">
            <h2 className="font-display text-lg font-bold text-white">
              Порядок активации (ознакомительно)
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Способ: {item.activationMethod}
            </p>
            <ol className="mt-4 space-y-3">
              {item.activationSteps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-violet/20 text-xs font-bold text-brand-cyan">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Side Summary & Pre-Launch Purchase Box */}
        <aside className="lg:col-span-2">
          <div className="sticky top-24 rounded-2xl border border-brand-border bg-brand-surface p-6 shadow-card space-y-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Статус позиции
              </span>
              <div className="mt-1 flex items-baseline justify-between gap-2">
                <span className="font-display text-xl font-extrabold text-brand-cyan">
                  {item.priceLabel}
                </span>
                <span className="rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[11px] font-semibold text-amber-200">
                  Preview
                </span>
              </div>
            </div>

            <dl className="space-y-3 border-y border-brand-border/80 py-4 text-sm">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-slate-400 flex items-center gap-1.5">
                  <Layers className="h-4 w-4 text-brand-violetBright" />
                  Платформа
                </dt>
                <dd className="font-medium text-white text-right">
                  {item.platformLabel}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-slate-400 flex items-center gap-1.5">
                  <Globe2 className="h-4 w-4 text-brand-cyan" />
                  Регион
                </dt>
                <dd className="font-medium text-white text-right">{item.region}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-slate-400 flex items-center gap-1.5">
                  <KeyRound className="h-4 w-4 text-brand-coral" />
                  Формат
                </dt>
                <dd className="font-medium text-white text-right">
                  Цифровой код
                </dd>
              </div>
            </dl>

            {item.disclaimer && (
              <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                <p>{item.disclaimer}</p>
              </div>
            )}

            <button
              type="button"
              disabled
              aria-disabled="true"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-brand-border bg-brand-bg px-4 py-3 text-sm font-semibold text-slate-400 cursor-not-allowed"
            >
              <Lock className="h-4 w-4" />
              <span>Магазин готовится к открытию</span>
            </button>

            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-brand-mint shrink-0 mt-0.5" />
                <span>Прямая оплата заказа без обязательного внутреннего кошелька (после запуска).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-brand-mint shrink-0 mt-0.5" />
                <span>Актуальные цены и наличие появятся после подключения поставщиков.</span>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
