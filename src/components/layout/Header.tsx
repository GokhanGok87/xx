"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/contexts/LanguageContext";
import { Locale } from "@/lib/i18n/translations";

const navLinks = [
  { href: "/cities", key: "cities" as const },
  { href: "/community", key: "community" as const },
  { href: "/#how-it-works", key: "safetyGuide" as const },
  { href: "/about", key: "about" as const },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { locale, t, setLocale } = useLanguage();

  const handleLanguageChange = (newLocale: Locale) => {
    setLocale(newLocale);
    document.documentElement.lang = newLocale;
  };

  return (
    <header className="bg-ink text-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="font-display text-2xl font-bold text-sand">
            travela
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sand/80 hover:text-sand transition-colors"
              >
                {t.nav[link.key]}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            {/* Language Selector */}
            <div className="flex items-center gap-1 bg-ink/50 rounded-lg p-1">
              <button
                onClick={() => handleLanguageChange("en")}
                className={`px-2 py-1 text-sm rounded-md transition-colors ${
                  locale === "en"
                    ? "bg-sand text-ink"
                    : "text-sand/60 hover:text-sand"
                }`}
              >
                EN
              </button>
              <button
                onClick={() => handleLanguageChange("tr")}
                className={`px-2 py-1 text-sm rounded-md transition-colors ${
                  locale === "tr"
                    ? "bg-sand text-ink"
                    : "text-sand/60 hover:text-sand"
                }`}
              >
                TR
              </button>
            </div>

            <Link href="/login" className="text-sand/80 hover:text-sand transition-colors">
              {t.nav.login}
            </Link>
            <Button variant="primary" size="sm">
              <Link href="/register">{t.nav.register}</Link>
            </Button>
          </div>

          <button
            className="md:hidden text-sand"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-sand/20">
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sand/80 hover:text-sand transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {t.nav[link.key]}
                </Link>
              ))}
              <div className="flex flex-col gap-2 pt-4 border-t border-sand/20">
                {/* Mobile Language Selector */}
                <div className="flex items-center gap-2 mb-2">
                  <button
                    onClick={() => handleLanguageChange("en")}
                    className={`px-3 py-1 text-sm rounded-md transition-colors ${
                      locale === "en"
                        ? "bg-sand text-ink"
                        : "text-sand/60 hover:text-sand"
                    }`}
                  >
                    English
                  </button>
                  <button
                    onClick={() => handleLanguageChange("tr")}
                    className={`px-3 py-1 text-sm rounded-md transition-colors ${
                      locale === "tr"
                        ? "bg-sand text-ink"
                        : "text-sand/60 hover:text-sand"
                    }`}
                  >
                    Türkçe
                  </button>
                </div>
                <Link href="/login" className="text-sand/80 hover:text-sand transition-colors">
                  {t.nav.login}
                </Link>
                <Button variant="primary" size="sm">
                  <Link href="/register">{t.nav.register}</Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
