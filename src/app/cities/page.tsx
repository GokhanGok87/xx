"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CityCard } from "@/components/city/CityCard";
import { cities } from "@/lib/mock-data/cities";
import { useLanguage } from "@/contexts/LanguageContext";

export default function CitiesPage() {
  const { t } = useLanguage();
  const [selectedRegion, setSelectedRegion] = useState("Tümü");
  const [safetyRange, setSafetyRange] = useState<[number, number]>([0, 100]);

  const regions = [t.citiesPage.filterAll, "Asya", "Avrupa", "Güvenli", "Sahil", "Kültürel"];

  const filteredCities = cities.filter((city) => {
    const matchesRegion =
      selectedRegion === t.citiesPage.filterAll ||
      city.tags.includes(selectedRegion);
    const matchesSafety =
      city.safetyScore >= safetyRange[0] && city.safetyScore <= safetyRange[1];
    return matchesRegion && matchesSafety;
  });

  return (
    <>
      <Header />
      <main className="flex-1 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold text-ink mb-8">
            {t.citiesPage.title}
          </h1>

          {/* Filters */}
          <div className="mb-8 flex flex-wrap gap-4">
            <div className="flex flex-wrap gap-2">
              {regions.map((region) => (
                <button
                  key={region}
                  onClick={() => setSelectedRegion(region)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    selectedRegion === region
                      ? "bg-marigold text-ink"
                      : "bg-white text-ink/70 hover:bg-sand"
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <label className="text-sm text-ink/60">{t.citiesPage.filterSafety}</label>
              <select
                className="px-3 py-2 bg-white border border-sand rounded-lg text-ink"
                value={`${safetyRange[0]}-${safetyRange[1]}`}
                onChange={(e) => {
                  const [min, max] = e.target.value.split("-").map(Number);
                  setSafetyRange([min, max]);
                }}
              >
                <option value="0-100">{t.citiesPage.filterAll}</option>
                <option value="85-100">{t.citiesPage.filterHigh}</option>
                <option value="70-84">{t.citiesPage.filterMedium}</option>
                <option value="0-69">{t.citiesPage.filterLow}</option>
              </select>
            </div>
          </div>

          {/* Cities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCities.map((city) => (
              <CityCard key={city.id} city={city} />
            ))}
          </div>

          {filteredCities.length === 0 && (
            <div className="text-center py-12">
              <p className="text-ink/60 text-lg">{t.citiesPage.noResults}</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
