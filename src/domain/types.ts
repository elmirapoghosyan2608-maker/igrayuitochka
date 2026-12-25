/**
 * IGRAYUITOCHKA (ИграюИточка) — Domain Entities & Contracts
 *
 * Этап 1: используется демонстрационный каталог (catalogStatus: "preview") без реальных цен,
 * остатков, оплат и автоматических закупок.
 * Этап 2+: эти же доменные сущности станут основой для PostgreSQL, платежного контура и
 * мультипоставщиковых адаптеров.
 */

export type PlatformId = "playstation" | "steam" | "xbox" | "nintendo";

export type CategorySlug =
  | "playstation"
  | "steam"
  | "xbox"
  | "nintendo"
  | "gift-cards"
  | "games-dlc"
  | "subscriptions";

export type ProductType = "gift-cards" | "games-dlc" | "subscriptions";

export type CatalogItemStatus = "preview" | "anticipated";

export type OrderStatus =
  | "pending_payment"
  | "paid"
  | "purchasing"
  | "delivered"
  | "manual_review"
  | "failed"
  | "refunded";

/**
 * Демонстрационная карточка витрины этапа 1.
 * Явно помечена как preview; не содержит фиктивных цен, скидок, остатков или отзывов.
 */
export interface PreviewCatalogItem {
  id: string;
  slug: string;
  catalogStatus: CatalogItemStatus;
  title: string;
  shortDescription: string;
  platform: PlatformId;
  platformLabel: string;
  productType: ProductType;
  productTypeLabel: string;
  region: string;
  regionCode: string;
  regionNotice: string;
  denominationOrEdition: string;
  activationMethod: string;
  activationSteps: string[];
  priceLabel: "Скоро" | "Цена после открытия";
  statusLabel: string;
  accentFrom: string;
  accentTo: string;
  isFlagshipAnticipated?: boolean;
  disclaimer?: string;
}

// ============================================================================
// Stage 2+ Core Commerce & Automation Entities (Architecture Blueprint)
// ============================================================================

export interface Product {
  id: string;
  slug: string;
  title: string;
  platform: PlatformId;
  productType: ProductType;
  description: string;
  activationInstructions: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Variant {
  id: string;
  productId: string;
  sku: string;
  regionCode: string;
  denominationOrEdition: string;
  isAvailableForSale: boolean;
}

export interface Supplier {
  id: string;
  code: string; // e.g., "rokky", "kinguin" — configured after contract
  name: string;
  isEnabled: boolean;
  settlementCurrency: "USD" | "EUR" | "USDT";
  priority: number;
}

export interface SupplierOffer {
  id: string;
  supplierId: string;
  variantId: string;
  externalProductId: string;
  wholesalePrice: number;
  currency: "USD" | "EUR" | "USDT";
  inStock: boolean;
  isAllowedForResale: boolean;
  updatedAt: string;
}

export interface PriceSnapshot {
  id: string;
  variantId: string;
  supplierOfferId: string;
  fxRateRub: number;
  landedCostRub: number;
  sellingPriceRub: number;
  estimatedMarginRub: number;
  calculatedAt: string;
}

export interface Order {
  id: string;
  idempotencyKey: string;
  customerEmail: string;
  variantId: string;
  quantity: number;
  priceSnapshotId: string;
  totalAmountRub: number;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
}

export interface Payment {
  id: string;
  orderId: string;
  provider: string; // e.g., "yookassa"
  externalPaymentId: string;
  amountRub: number;
  status: "pending" | "succeeded" | "canceled" | "refunded";
  webhookReceivedAt?: string;
}

export interface Fulfillment {
  id: string;
  orderId: string;
  supplierId: string;
  externalOrderId?: string;
  mode: "auto" | "manual";
  /** Коды в БД хранятся только в зашифрованном виде на сервере */
  encryptedPayloadRef?: string;
  deliveredAt?: string;
}

export interface Refund {
  id: string;
  orderId: string;
  paymentId: string;
  amountRub: number;
  reason: string;
  status: "requested" | "processing" | "completed" | "rejected";
  createdAt: string;
}

export interface AuditLog {
  id: string;
  actorType: "system" | "admin" | "webhook";
  actorId?: string;
  action: string;
  entityType: string;
  entityId: string;
  /** Маскированные метаданные без секретов, ключей и платежных данных */
  metadata: Record<string, string | number | boolean | null>;
  createdAt: string;
}
