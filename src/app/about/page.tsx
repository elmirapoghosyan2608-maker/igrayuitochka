import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Layers, Shield, Workflow, Globe } from "lucide-react";

export const metadata: Metadata = {
  title: "О проекте",
  description:
    "О проекте ИграюИточка (IGRAYUITOCHKA) — концепция, ассортимент, архитектура и статус запуска.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-brand-violet/40 bg-brand-violet/10 px-3 py-1 text-xs font-semibold text-brand-violetBright">
          <span>О проекте · IGRAYUITOCHKA</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
          ИграюИточка — независимый магазин цифровых игровых товаров
        </h1>
        <p className="text-base leading-relaxed text-slate-300">
          «ИграюИточка» (IGRAYUITOCHKA) создаётся как современный
          русскоязычный интернет-магазин цифровых игровых товаров: подарочных
          карт пополнения PlayStation, Steam, Xbox и Nintendo, цифровых изданий
          игр, дополнений (DLC) и игровых подписок.
        </p>
      </div>

      <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 text-sm text-amber-100 leading-relaxed">
        <strong className="font-semibold text-white">Текущий этап:</strong>{" "}
        публичная демонстрационная витрина (Этап 1). Мы не имитируем
        действующие продажи до подписания договоров с поставщиками, проверки
        реальных цен и подключения платёжной инфраструктуры.
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-brand-border bg-brand-surface p-5">
          <Workflow className="h-6 w-6 text-brand-cyan" />
          <h2 className="mt-3 font-display text-base font-bold text-white">
            Автоматизация и скорость
          </h2>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            Архитектура проекта изначально проектируется под API-интеграцию с
            оптовыми поставщиками, автоматический расчёт цен, проверку наличия
            до оплаты и быструю цифровую доставку кодов.
          </p>
        </div>

        <div className="rounded-2xl border border-brand-border bg-brand-surface p-5">
          <Layers className="h-6 w-6 text-brand-violetBright" />
          <h2 className="mt-3 font-display text-base font-bold text-white">
            Проверенный ассортимент
          </h2>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            Запуск начнётся с тщательно отобранных и проверенных позиций с
            последовательным расширением каталога без слепого импорта
            недоступных товаров.
          </p>
        </div>

        <div className="rounded-2xl border border-brand-border bg-brand-surface p-5">
          <Shield className="h-6 w-6 text-brand-mint" />
          <h2 className="mt-3 font-display text-base font-bold text-white">
            Безопасность и прозрачность
          </h2>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            Серверное хранение секретов, защита от повторной выдачи,
            идемпотентность заказов и отсутствие хранения данных банковских
            карт на стороне магазина.
          </p>
        </div>

        <div className="rounded-2xl border border-brand-border bg-brand-surface p-5">
          <Globe className="h-6 w-6 text-brand-coral" />
          <h2 className="mt-3 font-display text-base font-bold text-white">
            B2B-информация для партнёров
          </h2>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            Для международных оптовых поставщиков и партнёров подготовлена
            отдельная страница с описанием проекта на английском языке.
          </p>
          <Link
            href="/en/about"
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-cyan hover:text-white transition-colors"
          >
            <span>Open English B2B Page</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        <Link
          href="/#catalog"
          className="inline-flex items-center gap-2 rounded-xl bg-brand-violet px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-violetBright transition-colors"
        >
          <span>Перейти к демо-каталогу</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/contacts"
          className="inline-flex items-center gap-2 rounded-xl border border-brand-border bg-brand-surface px-5 py-2.5 text-sm font-semibold text-slate-200 hover:text-white transition-colors"
        >
          Контакты и правовая информация
        </Link>
      </div>
    </div>
  );
}
