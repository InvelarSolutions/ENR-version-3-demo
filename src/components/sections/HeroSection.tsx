"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  const t = useTranslations("hero");

  return (
    <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/modern-solar-powered-home-at-sunset-photo.jpg"
          alt="Solar powered home"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/80 via-neutral-900/60 to-transparent" />
      </div>

      {/* Content */}
      <Container className="relative z-10">
        <div className="max-w-2xl">
          {/* Made in Luxembourg Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm mb-6">
            <Image
              src="/images/certification-made-in-lux.png"
              alt="Made in Luxembourg"
              width={24}
              height={24}
              className="h-5 w-5"
            />
            <span>Made in Luxembourg</span>
          </div>

          <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight mb-6">
            {t("title")}
          </h1>

          <p className="text-lg lg:text-xl text-neutral-200 mb-8 max-w-xl">
            {t("subtitle")}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button href="/contact" variant="primary" size="lg">
              {t("cta")}
            </Button>
            <Button href="/calculator" variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
              {t("secondaryCta")}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
