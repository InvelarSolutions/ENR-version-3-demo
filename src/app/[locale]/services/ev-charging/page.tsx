import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "servicePages.evCharging" });
  return {
    title: t("meta.title"),
    description: t("meta.description"),
  };
}

export default async function EVChargingPage() {
  const t = await getTranslations("servicePages.evCharging");

  return (
    <>
      {/* Hero */}
      <section className="py-16 lg:py-24 bg-gradient-to-b from-primary-50 to-white">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-primary-100 text-primary-600 mb-6">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 10.5h.375c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125H21M4.5 10.5H18V15H4.5v-4.5zM3.75 18h15A2.25 2.25 0 0021 15.75v-6a2.25 2.25 0 00-2.25-2.25h-15A2.25 2.25 0 001.5 9.75v6A2.25 2.25 0 003.75 18z" />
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

      {/* Solutions */}
      <section className="py-16 lg:py-20 bg-white">
        <Container>
          <h2 className="text-3xl font-bold text-neutral-900 mb-12 text-center">{t("solutions.title")}</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {["reinforced", "station"].map((solution) => (
              <div key={solution} className="bg-neutral-50 p-8 rounded-2xl">
                <h3 className="text-2xl font-semibold text-neutral-900 mb-4">{t(`solutions.${solution}.title`)}</h3>
                <p className="text-neutral-600 mb-4">{t(`solutions.${solution}.description`)}</p>
                <ul className="space-y-2">
                  {[1, 2, 3].map((i) => (
                    <li key={i} className="flex items-center gap-2 text-neutral-600">
                      <svg className="w-5 h-5 text-primary-600" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      {t(`solutions.${solution}.feature${i}`)}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Key Benefits */}
      <section className="py-16 lg:py-20 bg-neutral-50">
        <Container>
          <h2 className="text-3xl font-bold text-neutral-900 mb-12 text-center">{t("benefits.title")}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {["convenience", "savings", "subsidy", "solar"].map((benefit) => (
              <div key={benefit} className="text-center p-6 rounded-2xl bg-white">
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

      {/* Subsidy Info */}
      <section className="py-16 lg:py-20 bg-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center bg-primary-50 p-8 rounded-2xl">
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">{t("subsidy.title")}</h2>
            <p className="text-4xl font-bold text-primary-600 mb-4">{t("subsidy.amount")}</p>
            <p className="text-neutral-600">{t("subsidy.description")}</p>
          </div>
        </Container>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 lg:py-20 bg-neutral-50">
        <Container>
          <h2 className="text-3xl font-bold text-neutral-900 mb-12 text-center">{t("whyUs.title")}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {["certified", "fast", "support"].map((reason) => (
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
