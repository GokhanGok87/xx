"use client";

import Link from "next/link";
import { City } from "@/lib/mock-data/cities";
import { SafetyBadge } from "./SafetyBadge";
import { useLanguage } from "@/contexts/LanguageContext";

interface CityCardProps {
  city: City;
}

export function CityCard({ city }: CityCardProps) {
  const { t } = useLanguage();

  const getCityName = (slug: string) => {
    const key = slug as keyof typeof t.cities;
    return t.cities[key]?.name || city.name;
  };

  const getCountryName = (slug: string) => {
    const key = slug as keyof typeof t.cities;
    return t.cities[key]?.country || city.country;
  };

  return (
    <Link
      href={`/cities/${city.slug}`}
      className="block bg-white rounded-2xl p-6 hover:shadow-lg transition-shadow border border-sand"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-display text-xl font-semibold text-ink">
            {getCityName(city.slug)}
          </h3>
          <p className="text-ink/60 text-sm">{getCountryName(city.slug)}</p>
        </div>
        <SafetyBadge score={city.safetyScore} isVerified={city.isVerified} />
      </div>

      <p className="text-ink/70 text-sm mb-4 line-clamp-2">{city.description}</p>

      <div className="flex flex-wrap gap-2">
        {city.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="px-2 py-1 bg-sand text-ink/70 text-xs rounded-md"
          >
            {t.tags[tag as keyof typeof t.tags] || tag}
          </span>
        ))}
      </div>
    </Link>
  );
}
