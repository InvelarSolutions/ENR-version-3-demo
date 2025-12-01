import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "news" });
  return {
    title: t("title"),
    description: t("subtitle"),
  };
}

// Sample articles (in production, these would come from a CMS)
const articles = [
  {
    id: "1",
    slug: "klimabonus-2024-updates",
    category: "incentives",
    date: "2024-11-15",
    image: "/images/solar-powered-home-stockcake.jpg",
    title: {
      fr: "Klimabonus 2024: Nouvelles Subventions pour l'Énergie Solaire",
      en: "Klimabonus 2024: New Subsidies for Solar Energy",
      de: "Klimabonus 2024: Neue Förderungen für Solarenergie",
    },
    excerpt: {
      fr: "Découvrez les dernières mises à jour du programme Klimabonus et comment maximiser vos économies sur l'installation solaire.",
      en: "Discover the latest Klimabonus program updates and how to maximize your savings on solar installation.",
      de: "Entdecken Sie die neuesten Klimabonus-Programm-Updates und wie Sie Ihre Einsparungen bei der Solarinstallation maximieren können.",
    },
  },
  {
    id: "2",
    slug: "heat-pump-benefits",
    category: "heatPumps",
    date: "2024-11-10",
    image: "/images/modern-solar-powered-home-at-sunset-photo.jpg",
    title: {
      fr: "5 Avantages des Pompes à Chaleur pour Votre Maison",
      en: "5 Benefits of Heat Pumps for Your Home",
      de: "5 Vorteile von Wärmepumpen für Ihr Zuhause",
    },
    excerpt: {
      fr: "Les pompes à chaleur offrent une solution efficace pour le chauffage et la climatisation. Voici pourquoi elles sont idéales.",
      en: "Heat pumps offer an efficient solution for heating and cooling. Here's why they're ideal for your home.",
      de: "Wärmepumpen bieten eine effiziente Lösung für Heizung und Kühlung. Hier erfahren Sie, warum sie ideal sind.",
    },
  },
  {
    id: "3",
    slug: "solar-panel-maintenance",
    category: "tips",
    date: "2024-11-05",
    image: "/images/promo-house-prime-luxembourg.png",
    title: {
      fr: "Guide d'Entretien de Vos Panneaux Solaires",
      en: "Solar Panel Maintenance Guide",
      de: "Wartungsanleitung für Ihre Solaranlagen",
    },
    excerpt: {
      fr: "Conseils pratiques pour maintenir vos panneaux solaires en parfait état et maximiser leur rendement.",
      en: "Practical tips to keep your solar panels in perfect condition and maximize their output.",
      de: "Praktische Tipps, um Ihre Solaranlagen in perfektem Zustand zu halten und ihre Leistung zu maximieren.",
    },
  },
];

const categories = ["all", "solar", "heatPumps", "incentives", "tips", "news"];

function ArticleCard({ article, locale }: { article: typeof articles[0]; locale: string }) {
  const t = useTranslations("news");
  const localeKey = locale as keyof typeof article.title;

  return (
    <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group">
      <div className="relative aspect-video">
        <Image
          src={article.image}
          alt={article.title[localeKey]}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <span className="absolute top-4 left-4 px-3 py-1 bg-primary-600 text-white text-xs font-medium rounded-full">
          {t(`categories.${article.category}`)}
        </span>
      </div>
      <div className="p-6">
        <time className="text-sm text-neutral-500">{article.date}</time>
        <h3 className="text-xl font-semibold text-neutral-900 mt-2 mb-3 group-hover:text-primary-600 transition-colors">
          {article.title[localeKey]}
        </h3>
        <p className="text-neutral-600 mb-4">{article.excerpt[localeKey]}</p>
        <Button href={`/news/${article.slug}`} variant="ghost" className="text-primary-600 -ml-3">
          {t("readMore")} →
        </Button>
      </div>
    </article>
  );
}

function NewsletterSection() {
  const t = useTranslations("news.newsletter");

  return (
    <section className="py-12 bg-primary-50 rounded-2xl">
      <div className="text-center max-w-xl mx-auto px-6">
        <h3 className="text-2xl font-bold text-neutral-900 mb-2">{t("title")}</h3>
        <p className="text-neutral-600 mb-6">{t("description")}</p>
        <form className="flex gap-3">
          <input
            type="email"
            placeholder={t("placeholder")}
            className="flex-1 px-4 py-3 rounded-lg border border-neutral-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none"
          />
          <Button type="submit" variant="primary">
            {t("button")}
          </Button>
        </form>
        <p className="text-xs text-neutral-500 mt-3">{t("privacy")}</p>
      </div>
    </section>
  );
}

export default function NewsPage({
  params,
}: {
  params: { locale: string };
}) {
  const t = useTranslations("news");
  const locale = params.locale;

  return (
    <>
      {/* Hero */}
      <section className="py-12 lg:py-16 bg-gradient-to-b from-primary-50 to-white">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl lg:text-5xl font-bold text-neutral-900 mb-4">
              {t("title")}
            </h1>
            <p className="text-xl text-neutral-600">{t("subtitle")}</p>
          </div>
        </Container>
      </section>

      {/* Category Filter */}
      <section className="py-6 border-b border-neutral-200 sticky top-16 lg:top-20 bg-white z-40">
        <Container>
          <nav className="flex overflow-x-auto gap-2 -mx-4 px-4">
            {categories.map((cat) => (
              <button
                key={cat}
                className="flex-shrink-0 px-4 py-2 text-sm font-medium text-neutral-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
              >
                {t(`categories.${cat}`)}
              </button>
            ))}
          </nav>
        </Container>
      </section>

      {/* Articles Grid */}
      <section className="py-12 lg:py-16">
        <Container>
          {/* Featured Article */}
          <div className="mb-12">
            <span className="inline-block px-3 py-1 bg-accent-100 text-accent-700 text-sm font-medium rounded-full mb-4">
              {t("featured")}
            </span>
            <ArticleCard article={articles[0]} locale={locale} />
          </div>

          {/* Article Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {articles.slice(1).map((article) => (
              <ArticleCard key={article.id} article={article} locale={locale} />
            ))}
          </div>

          {/* Newsletter */}
          <NewsletterSection />
        </Container>
      </section>
    </>
  );
}
