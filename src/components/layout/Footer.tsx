"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Container } from "@/components/ui/Container";

const quickLinks = [
  { key: "services", href: "/services" },
  { key: "about", href: "/about" },
  { key: "calculator", href: "/calculator" },
  { key: "news", href: "/news" },
  { key: "contact", href: "/contact" },
];

const certifications = [
  { src: "/images/certification-artisan-batiment-passif.png", alt: "Artisan Batiment Passif" },
  { src: "/images/certification-nohalteg-an-dzukunft.png", alt: "Nohalteg an d'Zukunft" },
  { src: "/images/partner-logo-daikin.png", alt: "Daikin Stand By Me Certified Partner" },
  { src: "/images/promo-house-prime-luxembourg.png", alt: "Klima Agence" },
];

export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const tContact = useTranslations("contact.info");
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-900 text-white">
      <Container>
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Column 1: Logo & Tagline */}
            <div className="space-y-4">
              <div className="bg-white rounded p-2 inline-block">
                <Image
                  src="/images/enrlux-logo-footer.png"
                  alt="ENR LUX"
                  width={140}
                  height={50}
                  className="h-10 w-auto object-contain"
                />
              </div>
              <p className="text-neutral-400 text-sm">{t("tagline")}</p>
              <div className="bg-white rounded p-2 inline-block">
                <Image
                  src="/images/certification-made-in-luxembourg.png"
                  alt="Made in Luxembourg"
                  width={80}
                  height={50}
                  className="h-8 w-auto object-contain"
                />
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">
                {t("quickLinks")}
              </h3>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.key}>
                    <Link
                      href={link.href}
                      className="text-neutral-400 hover:text-white transition-colors text-sm"
                    >
                      {tNav(link.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Contact Info */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">
                {t("contact")}
              </h3>
              <ul className="space-y-2 text-sm text-neutral-400">
                <li>
                  <a
                    href={`tel:${tContact("phone").replace(/\s/g, "")}`}
                    className="hover:text-white transition-colors"
                  >
                    {tContact("phone")}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${tContact("email")}`}
                    className="hover:text-white transition-colors"
                  >
                    {tContact("email")}
                  </a>
                </li>
                <li>{t("hours")}</li>
              </ul>
            </div>

            {/* Column 4: Certifications */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">
                Certifications
              </h3>
              <div className="flex flex-wrap gap-3">
                {certifications.map((cert) => (
                  <div key={cert.alt} className="bg-white rounded p-2">
                    <Image
                      src={cert.src}
                      alt={cert.alt}
                      width={60}
                      height={60}
                      className="h-10 w-auto object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-neutral-800 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-neutral-500">
            <p>{t("copyright", { year: currentYear })}</p>
            <div className="flex items-center gap-6">
              <Link href="/privacy" className="hover:text-white transition-colors">
                {t("privacy")}
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                {t("terms")}
              </Link>
              <Link href="/cookies" className="hover:text-white transition-colors">
                {t("cookies")}
              </Link>
            </div>
          </div>
          {/* Made by Invelar */}
          <div className="flex flex-col items-center justify-center gap-1 -mt-6">
            <a
              href="https://www.invelarsolutions.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity bg-white rounded p-2 inline-block"
            >
              <Image
                src="/images/InvelarLogoBlack copy.png"
                alt="Invelar Solutions"
                width={100}
                height={30}
                className="h-6 w-auto object-contain"
              />
            </a>
            <p className="text-xs text-neutral-500">Made by Invelar</p>
          </div>
          {/* Admin login - subtle link for admins only */}
          <div className="mt-4 text-center">
            <a
              href="/admin"
              className="text-neutral-600 hover:text-neutral-400 transition-colors text-xs"
            >
              Admin
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
