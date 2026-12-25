import type { NextConfig } from "next";

/**
 * По умолчанию используется статический экспорт (`output: "export"` → папка `out/`)
 * для минимальных расходов на Timeweb Cloud App Platform (Frontend: ~4,95 ₽ за 10 000 запросов).
 * На Этапе 2 при подключении серверных API-маршрутов и БД установите NEXT_SSR=true.
 */
const isSsrMode = process.env.NEXT_SSR === "true";

const nextConfig: NextConfig = {
  ...(isSsrMode ? {} : { output: "export" }),
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  poweredByHeader: false,
};

export default nextConfig;
