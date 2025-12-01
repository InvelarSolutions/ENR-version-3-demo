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
  const t = await getTranslations({ locale, namespace: "services" });
  return {
    title: t("title"),
    description: t("subtitle"),
  };
}

const services = [
  {
    id: "solar",
    href: "/services/solar",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    ),
  },
  {
    id: "heatPump",
    href: "/services/heat-pump",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
      </svg>
    ),
  },
  {
    id: "microInverter",
    href: "/services/micro-inverters",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  {
    id: "waterHeater",
    href: "/services/water-heater",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    id: "evCharging",
    href: "/services/ev-charging",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 10.5h.375c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125H21M4.5 10.5H18V15H4.5v-4.5z" />
      </svg>
    ),
  },
  {
    id: "carport",
    href: "/services/carport",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25" />
      </svg>
    ),
  },
  {
    id: "insulation",
    href: "/services/insulation",
    icon: (
      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75" />
      </svg>
    ),
  },
];

function ServiceCard({ id, href, icon, t }: { id: string; href: string; icon: React.ReactNode; t: ReturnType<typeof useTranslations> }) {
  return (
    <section id={id} className="scroll-mt-24 py-12 border-b border-neutral-200 last:border-0">
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div>
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-primary-100 text-primary-600 mb-4">
            {icon}
          </div>
          <h2 className="text-2xl lg:text-3xl font-bold text-neutral-900 mb-4">
            {t(`${id}.title`)}
          </h2>
          <p className="text-lg text-neutral-600 mb-6">
            {t(`${id}.description`)}
          </p>
          <div className="flex flex-wrap gap-4">
            <Button href={href} variant="outline">
              {t("learnMore")} →
            </Button>
            <Button href="/contact" variant="primary">
              {t("getQuote")}
            </Button>
          </div>
        </div>
        <div className="bg-neutral-100 rounded-2xl aspect-video flex items-center justify-center">
          <span className="text-neutral-400">Image placeholder</span>
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const t = useTranslations("contact.faq");

  const faqs = [
    { q: t("q1"), a: t("a1") },
    { q: t("q2"), a: t("a2") },
    { q: t("q3"), a: t("a3") },
  ];

  return (
    <section className="py-16 bg-neutral-50">
      <Container>
        <h2 className="text-2xl lg:text-3xl font-bold text-neutral-900 mb-8 text-center">
          {t("title")}
        </h2>
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="group bg-white rounded-xl border border-neutral-200 overflow-hidden"
            >
              <summary className="flex items-center justify-between p-5 cursor-pointer font-medium text-neutral-900 hover:bg-neutral-50">
                {faq.q}
                <svg
                  className="w-5 h-5 text-neutral-500 group-open:rotate-180 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-5 pb-5 text-neutral-600">{faq.a}</div>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default function ServicesPage() {
  const t = useTranslations("services");

  return (
    <>
      {/* Hero */}
      <section className="py-16 lg:py-24 bg-gradient-to-b from-primary-50 to-white">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl lg:text-5xl font-bold text-neutral-900 mb-4">
              {t("title")}
            </h1>
            <p className="text-xl text-neutral-600">{t("subtitle")}</p>
          </div>
        </Container>
      </section>

      {/* Services Navigation */}
      <section className="sticky top-16 lg:top-20 z-40 bg-white border-b border-neutral-200 shadow-sm">
        <Container>
          <nav className="flex overflow-x-auto gap-2 py-3 -mx-4 px-4 scrollbar-hide">
            {services.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="flex-shrink-0 px-4 py-2 text-sm font-medium text-neutral-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
              >
                {t(`${service.id}.title`)}
              </a>
            ))}
          </nav>
        </Container>
      </section>

      {/* Service Details */}
      <Container>
        {services.map((service) => (
          <ServiceCard key={service.id} id={service.id} href={service.href} icon={service.icon} t={t} />
        ))}
      </Container>

      {/* FAQ */}
      <FAQSection />

      {/* Bottom CTA */}
      <section className="py-16 bg-primary-600">
        <Container>
          <div className="text-center">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
              Not Sure Which Service You Need?
            </h2>
            <Button href="/contact" variant="primary" size="lg" className="bg-accent-500 hover:bg-accent-600">
              Get Free Consultation
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
