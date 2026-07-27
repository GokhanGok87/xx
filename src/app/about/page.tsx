"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/contexts/LanguageContext";

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <>
      <Header />
      <main className="flex-1 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold text-ink mb-8">
            {t.aboutPage.title}
          </h1>

          <div className="prose prose-lg max-w-none">
            <section className="mb-12">
              <h2 className="font-display text-2xl font-bold text-ink mb-4">
                {t.aboutPage.mission.title}
              </h2>
              <p className="text-ink/70 mb-4">{t.aboutPage.mission.p1}</p>
              <p className="text-ink/70">{t.aboutPage.mission.p2}</p>
            </section>

            <section className="mb-12">
              <h2 className="font-display text-2xl font-bold text-ink mb-4">
                {t.aboutPage.why.title}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-sand rounded-2xl p-6">
                  <h3 className="font-display text-lg font-semibold text-ink mb-2">
                    {t.aboutPage.why.community.title}
                  </h3>
                  <p className="text-ink/70">{t.aboutPage.why.community.description}</p>
                </div>
                <div className="bg-sand rounded-2xl p-6">
                  <h3 className="font-display text-lg font-semibold text-ink mb-2">
                    {t.aboutPage.why.safety.title}
                  </h3>
                  <p className="text-ink/70">{t.aboutPage.why.safety.description}</p>
                </div>
                <div className="bg-sand rounded-2xl p-6">
                  <h3 className="font-display text-lg font-semibold text-ink mb-2">
                    {t.aboutPage.why.womenFocused.title}
                  </h3>
                  <p className="text-ink/70">{t.aboutPage.why.womenFocused.description}</p>
                </div>
                <div className="bg-sand rounded-2xl p-6">
                  <h3 className="font-display text-lg font-semibold text-ink mb-2">
                    {t.aboutPage.why.verified.title}
                  </h3>
                  <p className="text-ink/70">{t.aboutPage.why.verified.description}</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink mb-4">
                {t.aboutPage.values.title}
              </h2>
              <ul className="space-y-3 text-ink/70">
                <li className="flex items-start gap-3">
                  <span className="text-marigold mt-1">•</span>
                  <span>
                    <strong>{t.aboutPage.values.safety.label}</strong>{" "}
                    {t.aboutPage.values.safety.description}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-marigold mt-1">•</span>
                  <span>
                    <strong>{t.aboutPage.values.community.label}</strong>{" "}
                    {t.aboutPage.values.community.description}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-marigold mt-1">•</span>
                  <span>
                    <strong>{t.aboutPage.values.transparency.label}</strong>{" "}
                    {t.aboutPage.values.transparency.description}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-marigold mt-1">•</span>
                  <span>
                    <strong>{t.aboutPage.values.accessibility.label}</strong>{" "}
                    {t.aboutPage.values.accessibility.description}
                  </span>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
