import Link from "next/link";
import {
  ArrowRight,
  Globe2,
  ShieldCheck,
  Zap,
  FileCheck2,
  Sparkles,
} from "lucide-react";
import { PREVIEW_CATALOG } from "@/data/preview-catalog";
import { CatalogExplorer } from "@/components/CatalogExplorer";

const STORE_PRINCIPLES = [
  {
    icon: Globe2,
    title: "Регион виден до оплаты",
    description:
      "В каждой карточке заранее указан регион активации и требования к учётной записи — без скрытых условий.",
  },
  {
    icon: Zap,
    title: "Автоматическая выдача",
    description:
      "Архитектура витрины проектируется под прямую интеграцию с поставщиками и оперативную доставку цифровых кодов после оплаты.",
  },
  {
    icon: ShieldCheck,
    title: "Проверенные источники",
    description:
      "Работа с оптовыми дистрибьюторами и мультипоставщиковая модель позволят отбирать надёжные SKU и актуальные условия.",
  },
  {
    icon: FileCheck2,
    title: "Честный запуск продаж",
    description:
      "До старта приёма платежей на сайте будут размещены реквизиты продавца, оферта, политика возврата и электронные чеки.",
  },
];

export default function HomePage() {
  return (
    <div className="pb-8">
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        <div className="relative overflow-hidden rounded-3xl border border-brand-border bg-brand-surface shadow-card">
          {/* Background Generated Illustration */}
          <div className="absolute inset-0">
            <img
              src="/images/hero-banner.jpg"
              alt="Игровая витрина ИграюИточка — контроллер и цифровые подарочные карты"
              className="h-full w-full object-cover object-center sm:object-right opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B0E17] via-[#0B0E17]/90 to-[#0B0E17]/35" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E17]/80 via-transparent to-transparent sm:hidden" />
          </div>

          <div className="relative z-10 px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/40 bg-brand-bg/75 px-3.5 py-1.5 text-xs font-semibold text-brand-cyan backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-brand-cyan" />
              <span>IGRAYUITOCHKA · Подготовка к открытию</span>
            </div>

            <h1 className="mt-5 font-display text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.15] tracking-tight text-white">
              Цифровые игры, карты пополнения и подписки —{" "}
              <span className="bg-gradient-to-r from-brand-cyan via-brand-violetBright to-brand-coral bg-clip-text text-transparent">
                быстро и прозрачно
              </span>
            </h1>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
              «ИграюИточка» — самостоятельный русскоязычный магазин цифровых
              игровых товаров для PlayStation, Steam, Xbox и Nintendo. Сейчас
              открыта публичная демонстрационная витрина каталога; продажи
              начнутся после подключения поставщиков и платёжного контура.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-violet to-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-glow hover:from-brand-violetBright hover:to-indigo-400 transition-all"
              >
                <span>Смотреть демо-каталог</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-xl border border-brand-border bg-brand-bg/75 px-5 py-3 text-sm font-semibold text-slate-100 backdrop-blur-sm hover:border-slate-500 hover:bg-brand-surface transition-colors"
              >
                О проекте
              </Link>
              <Link
                href="/en/about"
                className="inline-flex items-center gap-1.5 rounded-xl border border-brand-cyan/35 bg-brand-cyan/10 px-4 py-3 text-sm font-semibold text-brand-cyan hover:bg-brand-cyan/20 transition-colors"
              >
                B2B Info (EN)
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Categories & Demo Catalog */}
      <CatalogExplorer items={PREVIEW_CATALOG} />

      {/* Flagship Anticipated Release Banner (GTA VI) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16">
        <div className="relative overflow-hidden rounded-3xl border border-brand-border bg-brand-surface shadow-card">
          <div className="absolute inset-0">
            <img
              src="/images/gta-showcase.jpg"
              alt="Ожидаемый игровой релиз — неоновый тропический постер"
              className="h-full w-full object-cover object-center sm:object-right opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B0E17] via-[#0B0E17]/88 to-[#0B0E17]/30" />
          </div>

          <div className="relative z-10 px-6 py-9 sm:px-10 sm:py-12 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-brand-coral/50 bg-brand-coral/15 px-3 py-1 text-xs font-semibold text-orange-200 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-brand-coral" />
              <span>Потенциальный флагман каталога</span>
            </div>

            <h2 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold text-white">
              Grand Theft Auto VI (GTA VI)
            </h2>

            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-200">
              Крупнейшие мировые релизы и удобные способы пополнения консольных
              аккаунтов — ключевой фокус будущего ассортимента IGRAYUITOCHKA.
            </p>

            <p className="mt-3 rounded-xl border border-amber-400/30 bg-brand-bg/75 px-3.5 py-2.5 text-xs leading-relaxed text-amber-200 backdrop-blur-sm">
              Обратите внимание: это не предзаказ. Мы не обещаем дату релиза,
              наличие конкретных изданий или стоимость до официального выхода
              игры и подтверждения условий от поставщиков.
            </p>

            <div className="mt-5">
              <Link
                href="/catalog/gta-vi-anticipated-showcase"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20 transition-colors"
              >
                <span>Открыть демо-карточку</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Storefront Standards */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16">
        <div className="mb-6">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
            Как строится магазин ИграюИточка
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Архитектура и принципы, заложенные с первого дня разработки
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STORE_PRINCIPLES.map((principle) => {
            const Icon = principle.icon;
            return (
              <div
                key={principle.title}
                className="rounded-2xl border border-brand-border bg-brand-surface p-5"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-violet/15 text-brand-cyan">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-white">
                  {principle.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-400">
                  {principle.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
