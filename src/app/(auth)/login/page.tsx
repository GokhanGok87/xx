"use client";

import { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/contexts/LanguageContext";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { t } = useLanguage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Supabase auth integration
    console.log("Login:", { email, password });
  };

  return (
    <>
      <Header />
      <main className="flex-1 flex items-center justify-center py-12">
        <div className="w-full max-w-md px-4">
          <div className="bg-white rounded-2xl p-8 border border-sand">
            <h1 className="font-display text-3xl font-bold text-ink text-center mb-8">
              {t.login.title}
            </h1>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-ink mb-1">
                  {t.login.email}
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-sand border border-sand rounded-lg text-ink placeholder-ink/40 focus:outline-none focus:border-marigold focus:ring-2 focus:ring-marigold/20"
                  placeholder={t.login.emailPlaceholder}
                  required
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-ink mb-1">
                  {t.login.password}
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-sand border border-sand rounded-lg text-ink placeholder-ink/40 focus:outline-none focus:border-marigold focus:ring-2 focus:ring-marigold/20"
                  placeholder={t.login.passwordPlaceholder}
                  required
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded border-sand text-marigold focus:ring-marigold" />
                  <span className="text-ink/70">{t.login.rememberMe}</span>
                </label>
                <a href="#" className="text-marigold hover:text-marigold/80">
                  {t.login.forgotPassword}
                </a>
              </div>

              <Button type="submit" className="w-full" size="lg">
                {t.login.submit}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-ink/60">
                {t.login.noAccount}{" "}
                <Link href="/register" className="text-marigold hover:text-marigold/80 font-medium">
                  {t.login.signUp}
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
