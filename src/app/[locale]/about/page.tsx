import Image from "next/image";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return {
    title: t("title"),
    description: t("subtitle"),
  };
}

const whyUsItems = [
  {
    key: "local",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
  },
  {
    key: "certified",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
      </svg>
    ),
  },
  {
    key: "personal",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
      </svg>
    ),
  },
  {
    key: "support",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
];

const certifications = [
  { src: "/images/certification-artisan-batiment-passif.png", alt: "Artisan Batiment Passif", width: 80, height: 80 },
  { src: "/images/certification-nohalteg-an-dzukunft.png", alt: "Nohalteg an d'Zukunft", width: 120, height: 80 },
  { src: "/images/partner-logo-daikin.png", alt: "Daikin Stand By Me Certified Partner", width: 200, height: 50 },
  { src: "/images/promo-house-prime-luxembourg.png", alt: "Klima Agence", width: 140, height: 70 },
];

export default function AboutPage() {
  const t = useTranslations("about");

  return (
    <>
      {/* Hero */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/Solar-panels.png')" }}
        />

        <Container className="relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-6">
                Trusted Energy Partner
              </span>
              <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
                {t("title")}
              </h1>
              <p className="text-xl text-neutral-200 mb-8 leading-relaxed drop-shadow-md">{t("subtitle")}</p>
              <div className="flex flex-wrap gap-4">
                <Button href="/contact" variant="primary" size="lg">
                  Get in Touch
                </Button>
                <Button href="/services" variant="primary" size="lg" className="bg-primary-600 hover:bg-primary-700">
                  Our Services
                </Button>
              </div>
            </div>
            <div className="relative flex items-center justify-center">
              {/* Background decoration for logo */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-100 to-primary-50 rounded-3xl transform rotate-3" />
              <div className="relative bg-white rounded-3xl shadow-xl p-12 transform -rotate-1 hover:rotate-0 transition-transform duration-300">
                <Image
                  src="/images/Made-in-luxembourg.png"
                  alt="Made in Luxembourg"
                  width={280}
                  height={200}
                  className="object-contain"
                />
                <p className="text-center text-neutral-500 text-sm mt-4 font-medium">Proudly Luxembourg-based</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Mission */}
      <section className="py-20 lg:py-28 bg-white relative">
        <Container>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block w-16 h-1 bg-primary-500 rounded-full mb-6" />
              <h2 className="text-3xl lg:text-5xl font-bold text-neutral-900 mb-6">
                {t("mission.title")}
              </h2>
            </div>
            <div className="bg-gradient-to-br from-primary-50 to-white rounded-3xl p-8 lg:p-12 shadow-sm border border-primary-100">
              <p className="text-lg lg:text-xl text-neutral-700 leading-relaxed text-center">
                {t("mission.content")}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 lg:py-24 bg-neutral-50">
        <Container>
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-12 text-center">
            {t("whyUs.title")}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyUsItems.map((item) => (
              <div
                key={item.key}
                className="bg-white rounded-2xl p-6 text-center hover:shadow-lg transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-100 text-primary-600 mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                  {t(`whyUs.${item.key}.title`)}
                </h3>
                <p className="text-neutral-600">
                  {t(`whyUs.${item.key}.description`)}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Certifications */}
      <section className="py-16 lg:py-24 bg-white">
        <Container>
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-12 text-center">
            Certifications & Partners
          </h2>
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

      {/* Commitment */}
      <section className="py-16 lg:py-24 bg-primary-600">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-8">
              {t("commitment.title")}
            </h2>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white/10 rounded-xl p-6">
                <p className="text-white font-medium">{t("commitment.environmental")}</p>
              </div>
              <div className="bg-white/10 rounded-xl p-6">
                <p className="text-white font-medium">{t("commitment.satisfaction")}</p>
              </div>
              <div className="bg-white/10 rounded-xl p-6">
                <p className="text-white font-medium">{t("commitment.quality")}</p>
              </div>
            </div>
            <Button href="/contact" variant="primary" size="lg" className="bg-accent-500 hover:bg-accent-600">
              Work With Us
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
