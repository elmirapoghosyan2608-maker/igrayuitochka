/**
 * IGRAYUITOCHKA — Контракт расчёта себестоимости и маржи (этап 2)
 *
 * Формула из ТЗ:
 * себестоимость в ₽ = цена поставщика × фактический курс
 *   + распределённые расходы пополнения/сети/конвертации
 *   + комиссия закупки (если не включена)
 *
 * прибыль = цена продажи − себестоимость − эквайринг − налоги − реклама − резерв возвратов
 *
 * На этапе 1 не используется для отображения цен на витрине.
 */

export interface PricingInputs {
  supplierPrice: number;
  fxRateRub: number;
  topupAndNetworkFeeRub: number;
  purchaseCommissionRub: number;
  targetMarkupPercent: number; // ориентир 5–10% на этапе тестов
  minAbsoluteProfitRub: number;
  acquiringRate: number;
  taxRate: number;
  adCostRub: number;
  refundReserveRate: number;
}

export interface PricingOutput {
  landedCostRub: number;
  recommendedSellingPriceRub: number;
  estimatedNetProfitRub: number;
  isProfitable: boolean;
}

export function calculateTargetPrice(input: PricingInputs): PricingOutput {
  const landedCostRub =
    input.supplierPrice * input.fxRateRub +
    input.topupAndNetworkFeeRub +
    input.purchaseCommissionRub;

  const baseWithMarkup = landedCostRub * (1 + input.targetMarkupPercent / 100);
  const variableDeductionRate =
    input.acquiringRate + input.taxRate + input.refundReserveRate;

  const denominator = Math.max(0.1, 1 - variableDeductionRate);
  const rawPrice = (baseWithMarkup + input.adCostRub) / denominator;
  const minProfitPrice =
    (landedCostRub + input.adCostRub + input.minAbsoluteProfitRub) / denominator;

  const recommendedSellingPriceRub = Math.ceil(Math.max(rawPrice, minProfitPrice));
  const estimatedNetProfitRub = Math.round(
    recommendedSellingPriceRub * (1 - variableDeductionRate) -
      landedCostRub -
      input.adCostRub
  );

  return {
    landedCostRub: Math.round(landedCostRub),
    recommendedSellingPriceRub,
    estimatedNetProfitRub,
    isProfitable: estimatedNetProfitRub >= input.minAbsoluteProfitRub,
  };
}
