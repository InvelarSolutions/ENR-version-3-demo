import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "servicePages.solar" });
  return {
    title: t("meta.title"),
    description: t("meta.description"),
  };
}

export default async function SolarPanelsPage() {
  const t = await getTranslations("servicePages.solar");

  return (
    <>
      {/* Hero */}
      <section className="py-16 lg:py-24 bg-gradient-to-b from-primary-50 to-white">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-primary-100 text-primary-600 mb-6">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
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
              <Button href="/calculator" variant="outline" size="lg">
                {t("cta.calculate")}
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
            {["savings", "autonomy", "value", "environment"].map((benefit) => (
              <div key={benefit} className="text-center p-6 rounded-2xl bg-neutral-50">
                <div className="text-4xl font-bold text-primary-600 mb-2">{t(`benefits.${benefit}.stat`)}</div>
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
          <h2 className="text-3xl font-bold text-neutral-900 mb-12 text-center">{t("howItWorks.title")}</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-600 text-white font-bold text-lg mb-4">
                  {step}
                </div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">{t(`howItWorks.step${step}.title`)}</h3>
                <p className="text-neutral-600">{t(`howItWorks.step${step}.description`)}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Technical Details */}
      <section className="py-16 lg:py-20 bg-white">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-neutral-900 mb-6">{t("technical.title")}</h2>
              <div className="space-y-4">
                {["lifespan", "efficiency", "warranty", "monitoring"].map((item) => (
                  <div key={item} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-neutral-900">{t(`technical.${item}.title`)}</h3>
                      <p className="text-neutral-600">{t(`technical.${item}.description`)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-neutral-100 rounded-2xl aspect-video flex items-center justify-center">
              <span className="text-neutral-400">Solar Panel Installation</span>
            </div>
          </div>
        </Container>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 lg:py-20 bg-neutral-50">
        <Container>
          <h2 className="text-3xl font-bold text-neutral-900 mb-12 text-center">{t("whyUs.title")}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {["certified", "local", "support"].map((reason) => (
              <div key={reason} className="bg-white p-6 rounded-2xl shadow-sm">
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
