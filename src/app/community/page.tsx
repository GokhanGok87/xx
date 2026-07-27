"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { CommunityPost } from "@/lib/types";
import { useLanguage } from "@/contexts/LanguageContext";

const mockPosts: CommunityPost[] = [
  {
    id: "1",
    user: {
      id: "1",
      email: "elif@example.com",
      displayName: "Elif Y.",
      joinedAt: "2025-01-15",
      isActive: true,
      lastActiveAt: "2026-07-25",
    },
    content: "I spent 2 weeks in Tokyo. I felt very safe walking around Shibuya even late at night. The separate cars for women is a great practice!",
    cityId: "1",
    cityName: "Tokyo",
    tags: ["Experience", "Tokyo", "Night Safe"],
    createdAt: "2026-07-25",
    likes: 24,
    comments: 8,
  },
  {
    id: "2",
    user: {
      id: "2",
      email: "zeynep@example.com",
      displayName: "Zeynep K.",
      joinedAt: "2025-03-20",
      isActive: true,
      lastActiveAt: "2026-07-24",
    },
    content: "I want to share my experiences about bicycle rental in Lisbon. Alfama area is not very suitable for bicycles due to narrow streets, but Baixa and Chiado are beautiful. Writing details...",
    cityId: "2",
    cityName: "Lisbon",
    tags: ["Tip", "Lisbon", "Bicycle"],
    createdAt: "2026-07-24",
    likes: 18,
    comments: 5,
  },
  {
    id: "3",
    user: {
      id: "3",
      email: "ayse@example.com",
      displayName: "Ayşe M.",
      joinedAt: "2025-06-10",
      isActive: false,
      lastActiveAt: "2026-06-15",
    },
    content: "Copenhagen's Nyhavn area is really as beautiful as in the photos. A must-visit place. Thanks for the suggestions from the community!",
    cityId: "5",
    cityName: "Copenhagen",
    tags: ["Experience", "Copenhagen", "Travel"],
    createdAt: "2026-07-20",
    likes: 32,
    comments: 12,
  },
];

function getDaysSince(dateString: string): number {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - date.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

export default function CommunityPage() {
  const { t, locale } = useLanguage();

  const mockPostsTR: CommunityPost[] = [
    {
      id: "1",
      user: {
        id: "1",
        email: "elif@example.com",
        displayName: "Elif Y.",
        joinedAt: "2025-01-15",
        isActive: true,
        lastActiveAt: "2026-07-25",
      },
      content: "Tokyo'da 2 hafta geçirdim. Shibuya bölgesinde gece geç saatlere kadar çok güvenli hissettim. Özellikle kadınlar için ayrı vagonlar olması harika bir uygulama!",
      cityId: "1",
      cityName: "Tokyo",
      tags: ["Deneyim", "Tokyo", "Gece Güvenli"],
      createdAt: "2026-07-25",
      likes: 24,
      comments: 8,
    },
    {
      id: "2",
      user: {
        id: "2",
        email: "zeynep@example.com",
        displayName: "Zeynep K.",
        joinedAt: "2025-03-20",
        isActive: true,
        lastActiveAt: "2026-07-24",
      },
      content: "Lizbon'da bisiklet kiralama konusunda tecrübelerimi paylaşmak istiyorum. Alfama bölgesi dar sokaklar nedeniyle bisiklet için pek uygun değil, ama Baixa ve Chiado çok güzel. Detayları yazıyorum...",
      cityId: "2",
      cityName: "Lisbon",
      tags: ["İpucu", "Lizbon", "Bisiklet"],
      createdAt: "2026-07-24",
      likes: 18,
      comments: 5,
    },
    {
      id: "3",
      user: {
        id: "3",
        email: "ayse@example.com",
        displayName: "Ayşe M.",
        joinedAt: "2025-06-10",
        isActive: false,
        lastActiveAt: "2026-06-15",
      },
      content: "Kopenhag'ın Nyhavn bölgesi gerçekten fotoğraflardaki kadar güzel. Gidilmesi gereken bir yer. Topluluktaki öneriler için teşekkürler!",
      cityId: "5",
      cityName: "Kopenhag",
      tags: ["Deneyim", "Kopenhag", "Gezi"],
      createdAt: "2026-07-20",
      likes: 32,
      comments: 12,
    },
  ];

  const posts = locale === "tr" ? mockPostsTR : mockPosts;

  return (
    <>
      <Header />
      <main className="flex-1 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="font-display text-4xl font-bold text-ink">
              {t.communityPage.title}
            </h1>
            <Button>{t.communityPage.newPost}</Button>
          </div>

          <div className="space-y-6">
            {posts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-2xl p-6 border border-sand"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-ink text-sand rounded-full flex items-center justify-center font-medium flex-shrink-0">
                    {post.user.displayName.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-semibold text-ink">{post.user.displayName}</span>
                      {post.cityName && (
                        <span className="text-sm text-ink/60">
                          · {post.cityName} {t.communityPage.traveler}
                        </span>
                      )}
                      <span
                        className={`ml-auto px-2 py-0.5 text-xs rounded-full ${
                          post.user.isActive
                            ? "bg-teal/10 text-teal"
                            : "bg-sand text-ink/40"
                        }`}
                      >
                        {post.user.isActive
                          ? t.communityPage.active
                          : `${getDaysSince(post.user.lastActiveAt || post.user.joinedAt)} ${t.communityPage.daysInactive}`}
                      </span>
                    </div>
                    <p className="text-ink/70 mb-4">{post.content}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-sand text-ink/60 text-xs rounded-md"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-ink/60">
                      <button className="flex items-center gap-1 hover:text-ink transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                        {post.likes}
                      </button>
                      <button className="flex items-center gap-1 hover:text-ink transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                        {post.comments}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
