import { useLanguage } from "../i18n";

export default function LanguageToggle() {
  const { locale, setLocale } = useLanguage();

  return (
    <div className="inline-flex h-8 flex-shrink-0 items-center rounded-md border border-neutral-300 bg-white p-0.5 whitespace-nowrap">
      {(["ko", "en"] as const).map((option) => {
        const isActive = locale === option;

        return (
          <button
            key={option}
            type="button"
            onClick={() => setLocale(option)}
            className={`inline-flex h-6 min-w-9 items-center justify-center rounded px-2.5 text-xs font-medium leading-none transition-colors ${
              isActive
                ? "bg-neutral-900 text-white"
                : "text-neutral-600 hover:bg-neutral-100"
            }`}
            aria-pressed={isActive}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
