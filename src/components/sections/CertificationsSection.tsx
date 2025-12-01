"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";

const certifications = [
  {
    src: "/images/certification-artisan-batiment-passif.png",
    alt: "Artisan Batiment Passif",
    width: 80,
    height: 80,
  },
  {
    src: "/images/certification-nohalteg-an-dzukunft.png",
    alt: "Nohalteg an d'Zukunft",
    width: 120,
    height: 80,
  },
  {
    src: "/images/partner-logo-daikin.png",
    alt: "Daikin Stand By Me Certified Partner",
    width: 200,
    height: 50,
  },
  {
    src: "/images/promo-house-prime-luxembourg.png",
    alt: "Klima Agence",
    width: 140,
    height: 70,
  },
];

export function CertificationsSection() {
  const t = useTranslations("certifications");

  return (
    <section className="py-16 lg:py-20 bg-white">
      <Container>
        <div className="text-center mb-10">
          <h2 className="text-2xl lg:text-3xl font-bold text-neutral-900 mb-2">
            {t("title")}
          </h2>
          <p className="text-neutral-600">{t("subtitle")}</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-10 lg:gap-14">
          {certifications.map((cert) => (
            <div
              key={cert.alt}
              className="flex items-center justify-center p-2"
            >
              <Image
                src={cert.src}
                alt={cert.alt}
                width={cert.width}
                height={cert.height}
                className="w-auto object-contain max-h-36"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
