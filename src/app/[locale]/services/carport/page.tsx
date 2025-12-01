import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "servicePages.carport" });
  return {
    title: t("meta.title"),
    description: t("meta.description"),
  };
}

export default async function CarportPage() {
  const t = await getTranslations("servicePages.carport");

  return (
    <>
      {/* Hero */}
      <section className="py-16 lg:py-24 bg-gradient-to-b from-primary-50 to-white">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-primary-100 text-primary-600 mb-6">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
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
            {["protection", "energy", "savings", "durability"].map((benefit) => (
              <div key={benefit} className="text-center p-6 rounded-2xl bg-neutral-50">
                <div className="text-4xl font-bold text-primary-600 mb-2">{t(`benefits.${benefit}.stat`)}</div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">{t(`benefits.${benefit}.title`)}</h3>
                <p className="text-neutral-600">{t(`benefits.${benefit}.description`)}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Components */}
      <section className="py-16 lg:py-20 bg-neutral-50">
        <Container>
          <h2 className="text-3xl font-bold text-neutral-900 mb-12 text-center">{t("components.title")}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {["panels", "inverters", "structure", "cables", "charger"].map((component) => (
              <div key={component} className="bg-white p-6 rounded-xl shadow-sm flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <span className="font-medium text-neutral-900">{t(`components.${component}`)}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* How It Works */}
      <section className="py-16 lg:py-20 bg-white">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-neutral-900 mb-6">{t("howItWorks.title")}</h2>
              <p className="text-lg text-neutral-600 mb-6">{t("howItWorks.description")}</p>
              <ul className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <li key={i} className="flex items-center gap-3 text-neutral-600">
                    <svg className="w-5 h-5 text-primary-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    {t(`howItWorks.point${i}`)}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-neutral-100 rounded-2xl aspect-video flex items-center justify-center">
              <span className="text-neutral-400">Solar Carport</span>
            </div>
          </div>
        </Container>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 lg:py-20 bg-neutral-50">
        <Container>
          <h2 className="text-3xl font-bold text-neutral-900 mb-12 text-center">{t("whyUs.title")}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {["quality", "fast", "support"].map((reason) => (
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
