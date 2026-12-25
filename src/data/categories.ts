import type { CategorySlug } from "@/domain/types";

export interface StoreCategory {
  slug: CategorySlug;
  title: string;
  shortTitle: string;
  description: string;
  accent: string;
  badgeText: string;
  filterKind: "platform" | "productType";
  filterValue: string;
}

export const STORE_CATEGORIES: StoreCategory[] = [
  {
    slug: "playstation",
    title: "PlayStation",
    shortTitle: "PlayStation",
    description: "Карты пополнения PS Store, игры и подписки PS Plus по регионам",
    accent: "from-blue-600 to-indigo-600",
    badgeText: "PS4 / PS5",
    filterKind: "platform",
    filterValue: "playstation",
  },
  {
    slug: "steam",
    title: "Steam",
    shortTitle: "Steam",
    description: "Подарочные карты кошелька Steam, ключи игр и дополнений для ПК",
    accent: "from-sky-500 to-blue-700",
    badgeText: "PC / Steam",
    filterKind: "platform",
    filterValue: "steam",
  },
  {
    slug: "xbox",
    title: "Xbox",
    shortTitle: "Xbox",
    description: "Пополнение баланса, игры и подписки Xbox Game Pass",
    accent: "from-emerald-500 to-green-700",
    badgeText: "Xbox / PC",
    filterKind: "platform",
    filterValue: "xbox",
  },
  {
    slug: "nintendo",
    title: "Nintendo",
    shortTitle: "Nintendo",
    description: "Карты пополнения Nintendo eShop, цифровые издания и подписки",
    accent: "from-rose-500 to-red-600",
    badgeText: "Switch",
    filterKind: "platform",
    filterValue: "nintendo",
  },
  {
    slug: "gift-cards",
    title: "Подарочные карты",
    shortTitle: "Карты пополнения",
    description: "Цифровые коды пополнения игровых кошельков с указанием региона",
    accent: "from-violet-600 to-fuchsia-600",
    badgeText: "Коды",
    filterKind: "productType",
    filterValue: "gift-cards",
  },
  {
    slug: "games-dlc",
    title: "Игры и DLC",
    shortTitle: "Игры и DLC",
    description: "Цифровые издания игр, сезонные пропуска и сюжетные дополнения",
    accent: "from-orange-500 to-rose-600",
    badgeText: "Релизы",
    filterKind: "productType",
    filterValue: "games-dlc",
  },
  {
    slug: "subscriptions",
    title: "Подписки",
    shortTitle: "Подписки",
    description: "Игровые подписки с прозрачными условиями региональной активации",
    accent: "from-cyan-500 to-teal-600",
    badgeText: "Сервисы",
    filterKind: "productType",
    filterValue: "subscriptions",
  },
];
