"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X, Info } from "lucide-react";
import type { PlatformId, PreviewCatalogItem, ProductType } from "@/domain/types";
import { STORE_CATEGORIES } from "@/data/categories";
import { ProductCard } from "@/components/ProductCard";

interface CatalogExplorerProps {
  items: PreviewCatalogItem[];
}

const PLATFORM_FILTERS: { value: PlatformId | "all"; label: string }[] = [
  { value: "all", label: "Все платформы" },
  { value: "playstation", label: "PlayStation" },
  { value: "steam", label: "Steam" },
  { value: "xbox", label: "Xbox" },
  { value: "nintendo", label: "Nintendo" },
];

const TYPE_FILTERS: { value: ProductType | "all"; label: string }[] = [
  { value: "all", label: "Все типы" },
  { value: "gift-cards", label: "Подарочные карты" },
  { value: "games-dlc", label: "Игры и DLC" },
  { value: "subscriptions", label: "Подписки" },
];

export function CatalogExplorer({ items }: CatalogExplorerProps) {
  const [query, setQuery] = useState("");
  const [platform, setPlatform] = useState<PlatformId | "all">("all");
  const [productType, setProductType] = useState<ProductType | "all">("all");

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (platform !== "all" && item.platform !== platform) return false;
      if (productType !== "all" && item.productType !== productType) return false;
      if (!q) return true;

      const haystack = [
        item.title,
        item.platformLabel,
        item.productTypeLabel,
        item.region,
        item.regionCode,
        item.denominationOrEdition,
        item.activationMethod,
        item.shortDescription,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [items, platform, productType, query]);

  const hasActiveFilters =
    query.trim().length > 0 || platform !== "all" || productType !== "all";

  const handleCategoryPick = (
    filterKind: "platform" | "productType",
    filterValue: string
  ) => {
    if (filterKind === "platform") {
      setPlatform(filterValue as PlatformId);
      setProductType("all");
    } else {
      setProductType(filterValue as ProductType);
      setPlatform("all");
    }
    const el = document.getElementById("catalog");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const resetFilters = () => {
    setQuery("");
    setPlatform("all");
    setProductType("all");
  };

  return (
    <>
      {/* Categories Section */}
      <section id="categories" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
              Категории и платформы
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Выберите платформу или формат цифрового товара, чтобы отфильтровать витрину
            </p>
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="self-start sm:self-auto text-xs font-semibold text-brand-cyan hover:text-white transition-colors"
            >
              Сбросить фильтр
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
          {STORE_CATEGORIES.map((cat) => {
            const isSelected =
              (cat.filterKind === "platform" && platform === cat.filterValue) ||
              (cat.filterKind === "productType" && productType === cat.filterValue);

            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => handleCategoryPick(cat.filterKind, cat.filterValue)}
                className={`group relative overflow-hidden rounded-2xl border p-3.5 text-left transition-all ${
                  isSelected
                    ? "border-brand-cyan bg-brand-surfaceHover ring-1 ring-brand-cyan/60"
                    : "border-brand-border bg-brand-surface hover:border-brand-violet/60 hover:bg-brand-surfaceHover"
                }`}
              >
                <div
                  className={`h-1.5 w-10 rounded-full bg-gradient-to-r ${cat.accent} mb-3`}
                />
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  {cat.badgeText}
                </span>
                <span className="mt-1 block font-display text-sm font-bold text-white group-hover:text-brand-cyan transition-colors">
                  {cat.shortTitle}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Catalog Section */}
      <section id="catalog" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-violet/40 bg-brand-violet/10 px-3 py-1 text-xs font-semibold text-brand-violetBright">
              <span>Preview-каталог · Этап 1</span>
            </div>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-white">
              Демонстрационная витрина товаров
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-400">
              Показана реальная структура карточек будущего магазина: платформа,
              регион активации, номинал или издание, способ активации и статус.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-96">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Поиск: PlayStation, Steam, US, подписка, GTA VI..."
              aria-label="Поиск по демонстрационному каталогу"
              className="w-full rounded-xl border border-brand-border bg-brand-surface py-2.5 pl-10 pr-10 text-sm text-white placeholder:text-slate-500 focus:border-brand-cyan focus:outline-none focus:ring-1 focus:ring-brand-cyan"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Очистить поиск"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Filter Controls */}
        <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-brand-border bg-brand-surface/70 p-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400 mr-1">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Платформа:
            </span>
            {PLATFORM_FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => setPlatform(f.value)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  platform === f.value
                    ? "bg-brand-violet text-white"
                    : "bg-brand-bg text-slate-300 hover:bg-brand-surfaceHover hover:text-white"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-brand-border/60 pt-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 mr-1">
              Формат:
            </span>
            {TYPE_FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => setProductType(f.value)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  productType === f.value
                    ? "bg-brand-cyan text-brand-bg"
                    : "bg-brand-bg text-slate-300 hover:bg-brand-surfaceHover hover:text-white"
                }`}
              >
                {f.label}
              </button>
            ))}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="ml-auto inline-flex items-center gap-1 rounded-lg border border-brand-border px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:border-slate-500 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
                Сбросить ({filteredItems.length})
              </button>
            )}
          </div>
        </div>

        {/* Transparent Disclaimer Strip */}
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-brand-border bg-brand-surface/50 px-4 py-3 text-xs text-slate-300">
          <Info className="h-4 w-4 text-brand-cyan shrink-0 mt-0.5" />
          <p>
            <strong className="text-white">Прозрачный статус:</strong> цены, наличие
            и кнопки оформления заказа отключены до подписания договоров с
            поставщиками и запуска приёма платежей. Мы не публикуем выдуманные
            скидки, фиктивные остатки и ненастоящие отзывы.
          </p>
        </div>

        {/* Cards Grid */}
        {filteredItems.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredItems.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-brand-border bg-brand-surface p-10 text-center">
            <p className="font-display text-lg font-bold text-white">
              По вашему запросу ничего не найдено
            </p>
            <p className="mt-2 text-sm text-slate-400">
              Попробуйте изменить поисковый запрос или сбросить фильтры по платформе и формату.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center rounded-xl bg-brand-violet px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-violetBright transition-colors"
            >
              Показать весь демо-каталог
            </button>
          </div>
        )}
      </section>
    </>
  );
}
