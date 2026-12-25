import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-brand-border bg-brand-surface/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-4">
            <BrandLogo />
            <p className="max-w-md text-sm leading-relaxed text-slate-400">
              «ИграюИточка» (IGRAYUITOCHKA) — независимый русскоязычный
              интернет-магазин цифровых игровых товаров. Подарочные карты, игры,
              дополнения и подписки с понятным указанием региона активации.
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs text-amber-200">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span>Статус: подготовка к открытию (демо-витрина, продажи не ведутся)</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Разделы
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/#catalog" className="hover:text-white transition-colors">
                  Демонстрационный каталог
                </Link>
              </li>
              <li>
                <Link href="/#categories" className="hover:text-white transition-colors">
                  Категории платформ
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  О проекте
                </Link>
              </li>
              <li>
                <Link href="/en/about" className="hover:text-brand-cyan transition-colors">
                  About (English · B2B)
                </Link>
              </li>
              <li>
                <Link href="/contacts" className="hover:text-white transition-colors">
                  Контакты и документы
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Transparency Column */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Правовая информация
            </h3>
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              Публичная оферта, политика возврата, политика конфиденциальности,
              реквизиты продавца и официальные контакты поддержки будут
              опубликованы на сайте до старта приёма платежей.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              Все упомянутые названия платформ и товарные знаки принадлежат их
              правообладателям и используются исключительно для обозначения
              совместимости цифровых товаров.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-brand-border/80 pt-6 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} IGRAYUITOCHKA («ИграюИточка»). Независимая игровая витрина.</p>
          <p>Этап 1 · Preview Storefront</p>
        </div>
      </div>
    </footer>
  );
}
