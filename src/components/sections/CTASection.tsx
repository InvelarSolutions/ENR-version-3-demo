"use client";

import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function CTASection() {
  const t = useTranslations("cta");

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-primary-600 to-primary-700">
      <Container>
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            {t("title")}
          </h2>
          <p className="text-lg text-primary-100 mb-8">{t("subtitle")}</p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              href="/calculator"
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white/10 w-full sm:w-auto"
            >
              {t("calculator")}
            </Button>
            <Button
              href="/contact"
              variant="primary"
              size="lg"
              className="bg-accent-500 hover:bg-accent-600 w-full sm:w-auto"
            >
              {t("quote")}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
