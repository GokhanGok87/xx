"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SafetyBadge } from "@/components/city/SafetyBadge";
import { CityCard } from "@/components/city/CityCard";
import { cities, getCityBySlug } from "@/lib/mock-data/cities";
import { useLanguage } from "@/contexts/LanguageContext";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function CityDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const city = getCityBySlug(slug);
  const { t } = useLanguage();

  if (!city) {
    return (
      <>
        <Header />
        <main className="flex-1 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="font-display text-4xl font-bold text-ink">City not found</h1>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const getCityName = (citySlug: string) => {
    const key = citySlug as keyof typeof t.cities;
    return t.cities[key]?.name || city.name;
  };

  const getCountryName = (citySlug: string) => {
    const key = citySlug as keyof typeof t.cities;
    return t.cities[key]?.country || city.country;
  };

  const getNeighborhoodName = (neighborhoodSlug: string) => {
    const key = neighborhoodSlug as keyof typeof t.neighborhoods;
    return t.neighborhoods[key]?.name || neighborhoodSlug;
  };

  const getNeighborhoodDescription = (neighborhoodSlug: string) => {
    const key = neighborhoodSlug as keyof typeof t.neighborhoods;
    return t.neighborhoods[key]?.description || "";
  };

  const neighborhoodSlugMap: Record<string, string> = {
    Shibuya: "shibuya",
    Shinjuku: "shinjuku",
    Asakusa: "asakusa",
    Alfama: "alfama",
    Baixa: "baixa",
    "Bairro Alto": "bairroAlto",
    Gangnam: "gangnam",
    Hongdae: "hongdae",
    Myeongdong: "myeongdong",
    Jordaan: "jordaan",
    "De Pijp": "dePijp",
    Centrum: "centrum",
    Nyhavn: "nyhavn",
    Vesterbro: "vesterbro",
    "Indre By": "indreBy",
    "Gothic Quarter": "gothicQuarter",
    Barceloneta: "barceloneta",
    Eixample: "eixample",
  };

  const relatedCities = cities.filter((c) => c.id !== city.id).slice(0, 3);

  return (
    <>
      <Header />
      <main className="flex-1 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-8 text-sm">
            <Link href="/cities" className="text-ink/60 hover:text-ink transition-colors">
              {t.cityDetail.breadcrumb}
            </Link>
            <span className="mx-2 text-ink/40">/</span>
            <span className="text-ink">{getCityName(city.slug)}</span>
          </nav>

          {/* City Header */}
          <div className="flex flex-col md:flex-row items-start gap-8 mb-12">
            <div className="flex-1">
              <h1 className="font-display text-4xl md:text-5xl font-bold text-ink mb-2">
                {getCityName(city.slug)}
              </h1>
              <p className="text-ink/60 text-lg mb-4">{getCountryName(city.slug)}</p>
              <p className="text-ink/70 text-lg">{city.description}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {city.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-sand text-ink/70 text-sm rounded-full"
                  >
                    {t.tags[tag as keyof typeof t.tags] || tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-col items-center">
              <SafetyBadge score={city.safetyScore} isVerified={city.isVerified} size="lg" />
              <p className="mt-2 text-sm text-ink/60">{t.cityDetail.safetyScore}</p>
            </div>
          </div>

          {/* Neighborhoods */}
          <section className="mb-16">
            <h2 className="font-display text-2xl font-bold text-ink mb-6">
              {t.cityDetail.neighborhoods}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {city.neighborhoods.map((neighborhood) => {
                const nSlug = neighborhoodSlugMap[neighborhood.name] || neighborhood.name.toLowerCase();
                return (
                  <div
                    key={neighborhood.name}
                    className="bg-white rounded-2xl p-6 border border-sand"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-ink">
                          {getNeighborhoodName(nSlug)}
                        </h3>
                        <p className="text-ink/60 text-sm">
                          {getNeighborhoodDescription(nSlug)}
                        </p>
                      </div>
                      <SafetyBadge score={neighborhood.safetyScore} size="sm" />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {neighborhood.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-sand text-ink/70 text-xs rounded-md"
                        >
                          {t.neighborhoodTags[tag as keyof typeof t.neighborhoodTags] || tag}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* User Reports */}
          <section className="mb-16">
            <h2 className="font-display text-2xl font-bold text-ink mb-6">
              {t.cityDetail.userReports}
            </h2>
            <div className="bg-white rounded-2xl p-6 border border-sand">
              <p className="text-ink/60 text-center py-8">{t.cityDetail.noReports}</p>
            </div>
          </section>

          {/* Related Cities */}
          <section>
            <h2 className="font-display text-2xl font-bold text-ink mb-6">
              {t.cityDetail.relatedCities}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedCities.map((relatedCity) => (
                <CityCard key={relatedCity.id} city={relatedCity} />
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
