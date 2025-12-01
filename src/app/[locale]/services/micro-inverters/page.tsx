import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "servicePages.microInverter" });
  return {
    title: t("meta.title"),
    description: t("meta.description"),
  };
}

export default async function MicroInvertersPage() {
  const t = await getTranslations("servicePages.microInverter");

  return (
    <>
      {/* Hero */}
      <section className="py-16 lg:py-24 bg-gradient-to-b from-primary-50 to-white">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-primary-100 text-primary-600 mb-6">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
              </svg>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-neutral-900 mb-4">
              {t("title")}
            </h1>
            <p className="text-xl text-neutral-600 mb-8">{t("subtitle")}</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button href="/contact" variant="primary" size="lg">
                {t("cta.quote")}
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Key Benefits */}
      <section className="py-16 lg:py-20 bg-white">
        <Container>
          <h2 className="text-3xl font-bold text-neutral-900 mb-12 text-center">{t("benefits.title")}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {["safety", "performance", "monitoring", "reliability"].map((benefit) => (
              <div key={benefit} className="text-center p-6 rounded-2xl bg-neutral-50">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">{t(`benefits.${benefit}.title`)}</h3>
                <p className="text-neutral-600">{t(`benefits.${benefit}.description`)}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* How It Works */}
      <section className="py-16 lg:py-20 bg-neutral-50">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-neutral-900 mb-6">{t("howItWorks.title")}</h2>
              <p className="text-lg text-neutral-600 mb-6">{t("howItWorks.description")}</p>
              <div className="space-y-4">
                {["convert", "optimize", "monitor"].map((item) => (
                  <div key={item} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center text-sm font-bold">
                      {item === "convert" ? "1" : item === "optimize" ? "2" : "3"}
                    </div>
                    <div>
                      <h3 className="font-semibold text-neutral-900">{t(`howItWorks.${item}.title`)}</h3>
                      <p className="text-neutral-600">{t(`howItWorks.${item}.description`)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-neutral-100 rounded-2xl aspect-video flex items-center justify-center">
              <span className="text-neutral-400">Micro-Inverter System</span>
            </div>
          </div>
        </Container>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 lg:py-20 bg-white">
        <Container>
          <h2 className="text-3xl font-bold text-neutral-900 mb-12 text-center">{t("whyUs.title")}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {["expert", "quality", "support"].map((reason) => (
              <div key={reason} className="bg-neutral-50 p-6 rounded-2xl">
                <h3 className="text-xl font-semibold text-neutral-900 mb-3">{t(`whyUs.${reason}.title`)}</h3>
                <p className="text-neutral-600">{t(`whyUs.${reason}.description`)}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20 bg-primary-600">
        <Container>
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white mb-4">{t("finalCta.title")}</h2>
            <p className="text-xl text-primary-100 mb-8">{t("finalCta.subtitle")}</p>
            <Button href="/contact" variant="primary" size="lg" className="bg-accent-500 hover:bg-accent-600 text-white">
              {t("finalCta.button")}
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
