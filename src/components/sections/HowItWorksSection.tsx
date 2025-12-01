"use client";

import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";

const steps = ["step1", "step2", "step3", "step4"];

export function HowItWorksSection() {
  const t = useTranslations("howItWorks");

  return (
    <section className="py-16 lg:py-24 bg-white">
      <Container>
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-4">
            {t("title")}
          </h2>
          <p className="text-lg text-neutral-600">{t("subtitle")}</p>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {steps.map((step, index) => (
              <div key={step} className="relative text-center">
                {/* Step number */}
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-600 text-white font-bold text-lg mb-4 relative z-10">
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                  {t(`${step}.title`)}
                </h3>
                <p className="text-neutral-600">{t(`${step}.description`)}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
