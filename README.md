# ИграюИточка (IGRAYUITOCHKA)

Независимый русскоязычный интернет-магазин цифровых игровых товаров (подарочные карты PlayStation, Steam, Xbox, Nintendo, цифровые игры, DLC и подписки).

> **Статус проекта — Этап 1 (Preview Storefront):**  
> Публичная демонстрационная витрина со структурой каталога и B2B-страницей на английском языке (`/en/about/`). Реальные цены, остатки, приём платежей и автоматические закупки намеренно отключены до подписания договоров с поставщиками и юридического оформления продаж.

---

## Стек и архитектура

- **Next.js 15 (App Router) + TypeScript + Tailwind CSS**
- По умолчанию настроен статический экспорт (`output: "export"` → `out/`) для минимальных расходов на **Timeweb Cloud App Platform (Frontend)**.
- На Этапе 2 при переходе на серверный рендеринг, API-роуты, webhook-и оплаты и PostgreSQL достаточно задать `NEXT_SSR=true`.
- Архитектурные слои:
  - `src/domain/types.ts` — доменные сущности Этапа 1 и Этапа 2 (`Product`, `Variant`, `Supplier`, `SupplierOffer`, `PriceSnapshot`, `Order`, `Payment`, `Fulfillment`, `Refund`, `AuditLog`).
  - `src/domain/suppliers/adapter.ts` — мультипоставщиковый интерфейс (`listProducts`, `getPriceStock`, `purchase`, `getOrderStatus`).
  - `src/domain/pricing/engine.ts` — расчёт себестоимости и маржи для Этапа 2.
  - `src/data/preview-catalog.ts` — демонстрационный каталог (`preview` / `anticipated`).

---

## Команды запуска и сборки

Требуется **Node.js 20+** и **npm**.

```bash
npm install
npm run dev        # локальный запуск http://localhost:3000
npm run typecheck  # проверка типов TypeScript
npm run build      # сборка статики в папку out/
```

---

## Деплой на Timeweb Cloud + домен в Beget

1. **Регистрация домена в Beget:**
   - Зарегистрируйте `igrayuitochka.ru` на свой личный аккаунт в Beget (~199 ₽ первый год, ~420 ₽ продление).
   - Включите 2FA в настройках аккаунта.
2. **Публикация в Timeweb Cloud (App Platform → Frontend):**
   - Загрузите этот репозиторий на GitHub (приватный или публичный).
   - В Timeweb Cloud выберите **Apps → Создать приложение → Frontend → Next.js**.
   - Подключите репозиторий GitHub.
   - Параметры сборки:
     - Команда сборки: `npm run build`
     - Директория сборки (Output directory): `out`
   - Включите лимит запросов в настройках тарифа для защиты от перерасхода (базовая ставка — ~4,95 ₽ за 10 000 запросов, 2 ГБ NVMe бесплатно).
3. **Привязка домена `igrayuitochka.ru` (Beget → Timeweb Cloud):**
   - В настройках приложения Timeweb Cloud добавьте свой домен `igrayuitochka.ru` (и при желании `www.igrayuitochka.ru`).
   - Timeweb Cloud покажет нужную DNS-запись (`A`-запись с IP-адресом или `CNAME`).
   - В панели **Beget → Домены и поддомены → Редактор DNS** для `igrayuitochka.ru` добавьте указанную `A`-запись (и `CNAME` для `www` → `igrayuitochka.ru`).
   - После обновления DNS (15–60 минут) Timeweb Cloud автоматически выпустит бесплатный SSL-сертификат Let's Encrypt и сайт откроется по `https://igrayuitochka.ru`.
