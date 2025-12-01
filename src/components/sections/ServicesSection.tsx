"use client";

import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

const serviceIcons = {
  solar: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
    </svg>
  ),
  heatPump: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z" />
    </svg>
  ),
  microInverter: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
  ),
  waterHeater: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  evCharging: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 10.5h.375c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125H21M4.5 10.5H18V15H4.5v-4.5zM3.75 18h15A2.25 2.25 0 0021 15.75v-6a2.25 2.25 0 00-2.25-2.25h-15A2.25 2.25 0 001.5 9.75v6A2.25 2.25 0 003.75 18z" />
    </svg>
  ),
  carport: (
    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
    </svg>
  ),
};

const services = [
  { key: "solar", icon: serviceIcons.solar, href: "/services/solar", primary: true },
  { key: "heatPump", icon: serviceIcons.heatPump, href: "/services/heat-pump" },
  { key: "microInverter", icon: serviceIcons.microInverter, href: "/services/micro-inverters" },
  { key: "waterHeater", icon: serviceIcons.waterHeater, href: "/services/water-heater" },
  { key: "evCharging", icon: serviceIcons.evCharging, href: "/services/ev-charging" },
  { key: "carport", icon: serviceIcons.carport, href: "/services/carport" },
];

export function ServicesSection() {
  const t = useTranslations("services");

  return (
    <section className="py-16 lg:py-24 bg-neutral-50 relative overflow-hidden">
      {/* Subtle line pattern background */}
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage: `linear-gradient(to right, #9ca3af 1px, transparent 1px), linear-gradient(to bottom, #9ca3af 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />
      <Container className="relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-4">
            {t("title")}
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.key}
              className={`group p-6 rounded-2xl bg-white border-2 transition-all hover:shadow-lg ${
                service.primary
                  ? "border-primary-200 hover:border-primary-400"
                  : "border-transparent hover:border-neutral-200"
              }`}
            >
              <div
                className={`inline-flex items-center justify-center w-14 h-14 rounded-xl mb-4 ${
                  service.primary
                    ? "bg-primary-100 text-primary-600"
                    : "bg-neutral-100 text-neutral-600 group-hover:bg-primary-100 group-hover:text-primary-600"
                } transition-colors`}
              >
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                {t(`${service.key}.title`)}
              </h3>
              <p className="text-neutral-600 mb-4">
                {t(`${service.key}.description`)}
              </p>
              <Button
                href={service.href}
                variant="ghost"
                size="sm"
                className="text-primary-600 hover:text-primary-700 -ml-3"
              >
                {t("learnMore")} →
              </Button>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
