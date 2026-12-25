import Link from "next/link";

interface BrandLogoProps {
  compact?: boolean;
}

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan rounded-lg"
      aria-label="ИграюИточка — на главную"
    >
      <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-violet via-indigo-500 to-brand-coral shadow-glow shrink-0">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Stylized geometric play mark + period dot */}
          <path
            d="M6.5 5.6C6.5 4.78 7.41 4.28 8.1 4.72L16.85 10.32C17.49 10.73 17.49 11.67 16.85 12.08L8.1 17.68C7.41 18.12 6.5 17.62 6.5 16.8V5.6Z"
            fill="#FFFFFF"
          />
          <circle cx="18.2" cy="17.2" r="2.6" fill="#00D4FF" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-base sm:text-lg font-bold tracking-tight text-white group-hover:text-brand-cyan transition-colors">
          ИграюИточка
        </span>
        {!compact && (
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400 mt-1">
            IGRAYUITOCHKA
          </span>
        )}
      </span>
    </Link>
  );
}
