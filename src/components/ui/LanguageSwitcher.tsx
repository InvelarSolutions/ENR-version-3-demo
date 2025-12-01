"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/routing";
import { locales, type Locale } from "@/i18n/config";

const languageNames: Record<Locale, string> = {
  fr: "FR",
  en: "EN",
  de: "DE",
};

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const handleLocaleChange = (newLocale: Locale) => {
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <div className="flex items-center gap-1">
      {locales.map((loc, index) => (
        <span key={loc} className="flex items-center">
          <button
            onClick={() => handleLocaleChange(loc)}
            className={`px-2 py-1 text-sm font-medium transition-colors rounded ${
              locale === loc
                ? "text-primary-600 bg-primary-50"
                : "text-neutral-600 hover:text-primary-600 hover:bg-neutral-100"
            }`}
            aria-label={`Switch to ${languageNames[loc]}`}
            aria-current={locale === loc ? "true" : undefined}
          >
            {languageNames[loc]}
          </button>
          {index < locales.length - 1 && (
            <span className="text-neutral-300 mx-0.5">|</span>
          )}
        </span>
      ))}
    </div>
  );
}
