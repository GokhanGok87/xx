"use client";

import { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/contexts/LanguageContext";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    displayName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const { t } = useLanguage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Supabase auth integration
    console.log("Register:", formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <>
      <Header />
      <main className="flex-1 flex items-center justify-center py-12">
        <div className="w-full max-w-md px-4">
          <div className="bg-white rounded-2xl p-8 border border-sand">
            <h1 className="font-display text-3xl font-bold text-ink text-center mb-8">
              {t.register.title}
            </h1>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="displayName" className="block text-sm font-medium text-ink mb-1">
                  {t.register.fullName}
                </label>
                <input
                  id="displayName"
                  name="displayName"
                  type="text"
                  value={formData.displayName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-sand border border-sand rounded-lg text-ink placeholder-ink/40 focus:outline-none focus:border-marigold focus:ring-2 focus:ring-marigold/20"
                  placeholder={t.register.fullNamePlaceholder}
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-ink mb-1">
                  {t.register.email}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-sand border border-sand rounded-lg text-ink placeholder-ink/40 focus:outline-none focus:border-marigold focus:ring-2 focus:ring-marigold/20"
                  placeholder={t.register.emailPlaceholder}
                  required
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-ink mb-1">
                  {t.register.password}
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-sand border border-sand rounded-lg text-ink placeholder-ink/40 focus:outline-none focus:border-marigold focus:ring-2 focus:ring-marigold/20"
                  placeholder={t.register.passwordPlaceholder}
                  required
                  minLength={8}
                />
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-ink mb-1">
                  {t.register.confirmPassword}
                </label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-sand border border-sand rounded-lg text-ink placeholder-ink/40 focus:outline-none focus:border-marigold focus:ring-2 focus:ring-marigold/20"
                  placeholder={t.register.passwordPlaceholder}
                  required
                  minLength={8}
                />
              </div>

              <div className="flex items-start gap-2">
                <input type="checkbox" className="mt-1 rounded border-sand text-marigold focus:ring-marigold" required />
                <span className="text-sm text-ink/70">
                  <Link href="/terms" className="text-marigold hover:text-marigold/80">
                    {t.register.termsLink}
                  </Link>{" "}
                  {t.register.terms}{" "}
                  <Link href="/privacy" className="text-marigold hover:text-marigold/80">
                    {t.register.privacyLink}
                  </Link>
                </span>
              </div>

              <Button type="submit" className="w-full" size="lg">
                {t.register.submit}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-ink/60">
                {t.register.hasAccount}{" "}
                <Link href="/login" className="text-marigold hover:text-marigold/80 font-medium">
                  {t.register.logIn}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
