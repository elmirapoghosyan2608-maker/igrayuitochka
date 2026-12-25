import type { Metadata } from "next";
import Link from "next/link";
import { Mail, FileText, ShieldAlert, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Контакты и правовая информация",
  description:
    "Статус публикации контактов, реквизитов продавца и правовых документов IGRAYUITOCHKA.",
};

export default function ContactsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>На главную</span>
      </Link>

      <div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
          Контакты и правовая информация
        </h1>
        <p className="mt-3 text-base text-slate-300 leading-relaxed">
          Магазин «ИграюИточка» (IGRAYUITOCHKA) находится на этапе подготовки к
          открытию. Приём заказов и оплат на сайте пока не ведётся.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 space-y-3">
          <Mail className="h-6 w-6 text-brand-cyan" />
          <h2 className="font-display text-lg font-bold text-white">
            Контакты поддержки и партнёров
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            Официальные каналы связи (электронная почта поддержки, форма
            обращения и B2B-контакты) будут опубликованы в этом разделе после
            подтверждения владельцем домена и запуска магазина.
          </p>
          <p className="rounded-lg border border-brand-border bg-brand-bg/70 px-3 py-2 text-xs text-slate-400">
            Статус: ожидает подтверждения владельцем перед открытием продаж.
          </p>
        </div>

        <div className="rounded-2xl border border-brand-border bg-brand-surface p-6 space-y-3">
          <FileText className="h-6 w-6 text-brand-violetBright" />
          <h2 className="font-display text-lg font-bold text-white">
            Документы и реквизиты продавца
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            До начала реальных продаж на сайте в обязательном порядке будут
            размещены:
          </p>
          <ul className="list-disc pl-5 text-xs sm:text-sm text-slate-300 space-y-1.5">
            <li>Реквизиты реального продавца</li>
            <li>Публичная оферта и условия покупки цифровых товаров</li>
            <li>Политика возврата и замены нерабочих кодов</li>
            <li>Политика обработки персональных данных</li>
          </ul>
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 text-sm text-amber-100">
        <ShieldAlert className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-white">Важно:</strong> на текущем этапе сайт
          не собирает платёжные данные, не запрашивает переводы и не принимает
          предзаказы.
        </p>
      </div>
    </div>
  );
}
