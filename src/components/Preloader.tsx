interface PreloaderProps {
  progress: number;
  visible: boolean;
}

export function Preloader({ progress, visible }: PreloaderProps) {
  if (!visible) return null;

  const clamped = Math.min(100, Math.max(0, Math.round(progress)));

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading NOIRÉ experience, ${clamped} percent`}
      className={`fixed inset-0 z-50 bg-[#111110] text-[#F6F3EC] flex flex-col items-center justify-center px-6 transition-opacity duration-500 ${
        clamped >= 100 ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center text-center">
        <span className="font-editorial text-3xl sm:text-4xl tracking-[0.28em] text-[#F6F3EC]">
          NOIRÉ
        </span>

        {/* Minimalist Champagne Gold Ring Spinner */}
        <div className="relative mt-8 w-11 h-11 flex items-center justify-center">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-white/15"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-transparent border-t-[#C9AE7E] motion-safe:animate-spin"
          />
        </div>

        <p className="mt-5 tabular-figures text-xs tracking-[0.22em] uppercase text-[#C9AE7E]">
          {clamped}%
        </p>
        <p className="mt-2 text-xs tracking-[0.14em] text-[#9C968A]">
          Preparing the table
        </p>
      </div>
    </div>
  );
}
