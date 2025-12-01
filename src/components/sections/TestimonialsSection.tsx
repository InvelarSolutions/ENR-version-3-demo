"use client";

import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";

const testimonials = [
  {
    name: "Marc D.",
    location: "Luxembourg-Ville",
    rating: 5,
    text: {
      fr: "Installation impeccable et équipe très professionnelle. Mes factures d'électricité ont diminué de 70%!",
      en: "Impeccable installation and very professional team. My electricity bills have decreased by 70%!",
      de: "Tadellose Installation und sehr professionelles Team. Meine Stromrechnungen sind um 70% gesunken!",
    },
  },
  {
    name: "Sophie L.",
    location: "Esch-sur-Alzette",
    rating: 5,
    text: {
      fr: "Service excellent du début à la fin. Ils m'ont aidé avec toutes les démarches pour le Klimabonus.",
      en: "Excellent service from start to finish. They helped me with all the Klimabonus procedures.",
      de: "Exzellenter Service von Anfang bis Ende. Sie haben mir bei allen Klimabonus-Verfahren geholfen.",
    },
  },
  {
    name: "Thomas K.",
    location: "Differdange",
    rating: 5,
    text: {
      fr: "Très satisfait de ma pompe à chaleur. Confort optimal et économies substantielles.",
      en: "Very satisfied with my heat pump. Optimal comfort and substantial savings.",
      de: "Sehr zufrieden mit meiner Wärmepumpe. Optimaler Komfort und erhebliche Einsparungen.",
    },
  },
];

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      className={`w-5 h-5 ${filled ? "text-accent-500" : "text-neutral-300"}`}
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

export function TestimonialsSection() {
  const t = useTranslations("testimonials");

  return (
    <section className="py-16 lg:py-24 bg-primary-50">
      <Container>
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-4">
            {t("title")}
          </h2>
          <p className="text-lg text-neutral-600">{t("subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} filled={i < testimonial.rating} />
                ))}
              </div>
              <p className="text-neutral-700 mb-4 italic">
                &ldquo;{testimonial.text.fr}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-semibold">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-neutral-900">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-neutral-500">
                    {testimonial.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
