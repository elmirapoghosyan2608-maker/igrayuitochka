/**
 * IGRAYUITOCHKA — Мультипоставщиковый контракт адаптера (этап 2)
 *
 * Архитектура не привязана к одному поставщику (Rokky, Kinguin и др.).
 * Точные HTTP endpoints, схемы авторизации и форматы ответов добавляются
 * строго после получения официальной API-документации и подписания договора.
 */

export interface SupplierProductRecord {
  externalId: string;
  title: string;
  platform: string;
  regionCode: string;
  currency: "USD" | "EUR" | "USDT";
}

export interface SupplierPriceStockResult {
  externalId: string;
  unitPrice: number;
  currency: "USD" | "EUR" | "USDT";
  inStock: boolean;
  checkedAt: string;
}

export interface SupplierPurchaseRequest {
  idempotencyKey: string;
  externalProductId: string;
  quantity: number;
  maxAcceptableUnitPrice: number;
}

export interface SupplierPurchaseResult {
  externalOrderId: string;
  status: "accepted" | "fulfilled" | "manual_review" | "failed";
}

export interface SupplierOrderStatusResult {
  externalOrderId: string;
  status: "pending" | "fulfilled" | "failed" | "refunded";
  updatedAt: string;
}

export interface SupplierAdapter {
  readonly supplierCode: string;
  listProducts(): Promise<SupplierProductRecord[]>;
  getPriceStock(externalProductIds: string[]): Promise<SupplierPriceStockResult[]>;
  purchase(request: SupplierPurchaseRequest): Promise<SupplierPurchaseResult>;
  getOrderStatus(externalOrderId: string): Promise<SupplierOrderStatusResult>;
}
