import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <p className="font-display text-6xl font-extrabold bg-gradient-to-r from-brand-cyan to-brand-violetBright bg-clip-text text-transparent">
        404
      </p>
      <h1 className="mt-4 font-display text-2xl font-bold text-white">
        Страница не найдена
      </h1>
      <p className="mt-2 text-sm text-slate-400">
        Возможно, ссылка устарела или раздел ещё находится в разработке.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-violet px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-violetBright transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Вернуться на витрину</span>
      </Link>
    </div>
  );
}
