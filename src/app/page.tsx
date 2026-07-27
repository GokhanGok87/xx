"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CityCard } from "@/components/city/CityCard";
import { Button } from "@/components/ui/Button";
import { SearchInput } from "@/components/ui/SearchInput";
import { cities } from "@/lib/mock-data/cities";
import { useLanguage } from "@/contexts/LanguageContext";
import Link from "next/link";

export default function HomePage() {
  const { t } = useLanguage();
  const featuredCities = cities.slice(0, 4);

  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-sand py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-ink mb-6">
              {t.hero.title}{" "}
              <span className="text-marigold">{t.hero.titleHighlight}</span>
            </h1>
            <p className="text-ink/70 text-lg md:text-xl max-w-2xl mx-auto mb-8">
              {t.hero.subtitle}
            </p>
            <div className="max-w-md mx-auto flex gap-2">
              <SearchInput placeholder={t.hero.searchPlaceholder} className="flex-1" />
              <Button size="lg">{t.hero.searchButton}</Button>
            </div>
          </div>
        </section>

        {/* Featured Cities */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-display text-3xl font-bold text-ink">
                {t.featuredCities.title}
              </h2>
              <Link
                href="/cities"
                className="text-marigold hover:text-marigold/80 transition-colors font-medium"
              >
                {t.featuredCities.viewAll}
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredCities.map((city) => (
                <CityCard key={city.id} city={city} />
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-16 bg-sand">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-bold text-ink text-center mb-12">
              {t.howItWorks.title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {t.howItWorks.steps.map((step: { number: string; title: string; description: string }) => (
                <div key={step.number} className="text-center">
                  <div className="w-16 h-16 bg-ink text-sand rounded-full flex items-center justify-center font-mono text-xl font-bold mx-auto mb-4">
                    {step.number}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-ink mb-2">
                    {step.title}
                  </h3>
                  <p className="text-ink/60">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Community Testimonials */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-bold text-ink text-center mb-12">
              {t.community.title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.community.testimonials.map((testimonial: { name: string; city: string; text: string; avatar: string }) => (
                <div key={testimonial.name} className="bg-sand rounded-2xl p-6">
                  <p className="text-ink/70 mb-4 italic">&ldquo;{testimonial.text}&rdquo;</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-ink text-sand rounded-full flex items-center justify-center font-medium">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <p className="font-medium text-ink">{testimonial.name}</p>
                      <p className="text-sm text-ink/60">
                        {testimonial.city} {t.communityPage.traveler}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-ink text-sand">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              {t.cta.title}
            </h2>
            <p className="text-sand/70 text-lg mb-8 max-w-2xl mx-auto">
              {t.cta.subtitle}
            </p>
            <Button variant="primary" size="lg">
              <Link href="/register">{t.cta.button}</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
