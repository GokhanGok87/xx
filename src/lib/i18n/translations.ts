export type Locale = "en" | "tr";

// Use a recursive type that allows any string values for translations
type TranslationValue = string | number | TranslationValue[] | { [key: string]: TranslationValue };

export const translations: Record<Locale, Record<string, TranslationValue>> = {
  en: {
    // Header
    nav: {
      cities: "Cities",
      community: "Community",
      safetyGuide: "Safety Guide",
      about: "About Us",
      login: "Log In",
      register: "Sign Up",
    },
    // Home
    hero: {
      title: "Wherever you go, travel",
      titleHighlight: "safely",
      subtitle:
        "City-based safety information and community platform for solo women travelers. Safety data backed by real user experiences.",
      searchPlaceholder: "Search cities...",
      searchButton: "Search",
    },
    featuredCities: {
      title: "Featured Cities",
      viewAll: "View All →",
    },
    howItWorks: {
      title: "How It Works?",
      steps: [
        {
          number: "01",
          title: "Choose a City",
          description:
            "Search for the city you want to visit or choose from featured cities.",
        },
        {
          number: "02",
          title: "Read Safety Info",
          description:
            "Review neighborhood safety scores, tags, and real user reports.",
        },
        {
          number: "03",
          title: "Connect with Community",
          description:
            "Share experiences with other women travelers, ask questions and get tips.",
        },
      ],
    },
    community: {
      title: "Voices from the Community",
      testimonials: [
        {
          name: "Elif Y.",
          city: "Tokyo",
          text: "Thanks to Travela, I walked around Tokyo even late at night with peace of mind. The neighborhood safety information was very useful.",
          avatar: "E",
        },
        {
          name: "Zeynep K.",
          city: "Lisbon",
          text: "I had a wonderful vacation in Lisbon with the tips I got from the community section. Definitely an indispensable platform for solo women travelers.",
          avatar: "Z",
        },
        {
          name: "Ayşe M.",
          city: "Copenhagen",
          text: "The tips on bicycle rental and night walks were invaluable. Travela is a platform every woman should use.",
          avatar: "A",
        },
      ],
    },
    cta: {
      title: "Join our community for safe travels",
      subtitle:
        "Like thousands of women travelers, travel safely, share your experiences and benefit from other travelers' experiences.",
      button: "Sign Up Free",
    },
    // Cities Page
    citiesPage: {
      title: "Cities",
      filterAll: "All",
      filterSafety: "Safety:",
      filterHigh: "High (85+)",
      filterMedium: "Medium (70-84)",
      filterLow: "Low (0-69)",
      noResults: "No cities found matching the selected filters.",
    },
    // City Detail
    cityDetail: {
      breadcrumb: "Cities",
      safetyScore: "Overall Safety Score",
      neighborhoods: "Neighborhoods",
      userReports: "User Reports",
      noReports: "No reports yet. Be the first to write!",
      relatedCities: "Related Cities",
    },
    // Community Page
    communityPage: {
      title: "Community",
      newPost: "New Post",
      active: "Active",
      daysInactive: "days ago",
      traveler: "traveler",
    },
    // About Page
    aboutPage: {
      title: "About Us",
      mission: {
        title: "Our Mission",
        p1: "Travela is a platform designed to ensure solo women travelers can travel safely. We help women plan their travels by providing safety data backed by real user experiences.",
        p2: "We believe every woman has the right to explore the world. But we also know how important safety is when traveling. That's where Travela comes in.",
      },
      why: {
        title: "Why Travela?",
        community: {
          title: "Community Support",
          description:
            "Benefit from the experiences of thousands of women travelers. Plan your trip with real user reports and tips.",
        },
        safety: {
          title: "Safety Data",
          description:
            "Know where to go with neighborhood-based safety scores and detailed information.",
        },
        womenFocused: {
          title: "Women-Focused",
          description:
            "A platform designed specifically considering the needs of women travelers.",
        },
        verified: {
          title: "Verified Information",
          description:
            "Reliable information sources verified by the community.",
        },
      },
      values: {
        title: "Our Values",
        safety: {
          label: "Safety:",
          description: "Every woman has the right to travel safely.",
        },
        community: {
          label: "Community:",
          description:
            "We are stronger together, helping each other by sharing our experiences.",
        },
        transparency: {
          label: "Transparency:",
          description:
            "All our information is verified by the community and transparent.",
        },
        accessibility: {
          label: "Accessibility:",
          description: "Our platform should be accessible to everyone.",
        },
      },
    },
    // Auth Pages
    login: {
      title: "Log In",
      email: "Email",
      emailPlaceholder: "example@email.com",
      password: "Password",
      passwordPlaceholder: "••••••••",
      rememberMe: "Remember me",
      forgotPassword: "Forgot my password",
      submit: "Log In",
      noAccount: "Don't have an account?",
      signUp: "Sign Up",
    },
    register: {
      title: "Sign Up",
      fullName: "Full Name",
      fullNamePlaceholder: "Your Name Surname",
      email: "Email",
      emailPlaceholder: "example@email.com",
      password: "Password",
      passwordPlaceholder: "••••••••",
      confirmPassword: "Confirm Password",
      terms: "I have read and accept the",
      termsLink: "Terms of Use",
      privacyLink: "Privacy Policy",
      submit: "Sign Up",
      hasAccount: "Already have an account?",
      logIn: "Log In",
    },
    // Footer
    footer: {
      description: "Safety information and community platform for solo women travelers.",
      platform: "Platform",
      company: "Company",
      legal: "Legal",
      cities: "Cities",
      community: "Community",
      blog: "Blog",
      aboutUs: "About Us",
      contact: "Contact",
      careers: "Careers",
      privacy: "Privacy",
      terms: "Terms of Use",
      moderation: "Moderation Policy",
      copyright: "© 2026 Travela. All rights reserved.",
    },
    // Common
    common: {
      verified: "Verified",
      safe: "Safe",
      warning: "Warning",
    },
    // City Names & Tags
    cities: {
      tokyo: { name: "Tokyo", country: "Japan" },
      lisbon: { name: "Lisbon", country: "Portugal" },
      seoul: { name: "Seoul", country: "South Korea" },
      amsterdam: { name: "Amsterdam", country: "Netherlands" },
      copenhagen: { name: "Copenhagen", country: "Denmark" },
      barcelona: { name: "Barcelona", country: "Spain" },
    },
    tags: {
      "Night Safe": "Night Safe",
      "Public Transport": "Public Transport",
      "Women Friendly": "Women Friendly",
      "Beach": "Beach",
      "Budget Friendly": "Budget Friendly",
      "Cultural": "Cultural",
      Technology: "Technology",
      "Nightlife": "Nightlife",
      Safe: "Safe",
      Bicycle: "Bicycle",
      Ecological: "Ecological",
      Diverse: "Diverse",
      Warning: "Warning",
      Lively: "Lively",
      Crowded: "Crowded",
      Entertainment: "Entertainment",
      Historic: "Historic",
      StreetMusic: "Street Music",
      Central: "Central",
      Shopping: "Shopping",
      NightlifeCenter: "Nightlife Center",
      Youth: "Youth",
      Culture: "Culture",
      Tourist: "Tourist",
      Modern: "Modern",
      Waterfront: "Waterfront",
      HistoricDistrict: "Historic District",
      NarrowStreets: "Narrow Streets",
      Plazza: "Plaza",
      Relaxed: "Relaxed",
      Canal: "Canal",
      Food: "Food",
      Luxury: "Luxury",
    },
    neighborhoods: {
      shibuya: {
        name: "Shibuya",
        description: "Popular with young people, active until late hours.",
      },
      shinjuku: {
        name: "Shinjuku",
        description: "Entertainment center, some areas more active at night.",
      },
      asakusa: {
        name: "Asakusa",
        description: "Traditional area, very safe for tourists.",
      },
      alfama: {
        name: "Alfama",
        description: "Narrow streets, Fado music, be careful at night.",
      },
      baixa: {
        name: "Baixa",
        description: "City center, well-lit and safe.",
      },
      bairroAlto: {
        name: "Bairro Alto",
        description: "Center of nightlife, lively until late hours.",
      },
      gangnam: {
        name: "Gangnam",
        description: "Modern face of the city, safe and well-lit.",
      },
      hongdae: {
        name: "Hongdae",
        description: "University district, lively and safe.",
      },
      myeongdong: {
        name: "Myeongdong",
        description: "Shopping paradise, very tourist-friendly.",
      },
      jordaan: {
        name: "Jordaan",
        description: "Charming canals and cafes, very peaceful.",
      },
      dePijp: {
        name: "De Pijp",
        description: "Multicultural and delicious food.",
      },
      centrum: {
        name: "Centrum",
        description: "High tourist density, be careful.",
      },
      nyhavn: {
        name: "Nyhavn",
        description: "Colorful buildings, very safe and photogenic.",
      },
      vesterbro: {
        name: "Vesterbro",
        description: "Fashion and culture meet in modern district.",
      },
      indreBy: {
        name: "Indre By",
        description: "City center, safe and lively.",
      },
      gothicQuarter: {
        name: "Gothic Quarter",
        description: "Historic narrow streets, be careful at night.",
      },
      barceloneta: {
        name: "Barceloneta",
        description: "Beach area, safe during the day, deserted at night.",
      },
      eixample: {
        name: "Eixample",
        description: "Wide streets, safer area.",
      },
    },
    cityDescriptions: {
      tokyo:
        "One of the safest capitals in the world. Can be walked comfortably even late at night.",
      lisbon:
        "One of Europe's safest capitals. Hospitable people and beautiful streets.",
      seoul:
        "Safe even at late hours, modern and women-friendly city.",
      amsterdam:
        "Bicycle-friendly, culturally rich and generally safe city.",
      copenhagen:
        "One of the most livable cities in the world. Bicycle-friendly and very safe.",
      barcelona:
        "Beautiful beaches and architecture, but be careful due to theft risk.",
    },
    neighborhoodTags: {
      lively: "Lively",
      safe: "Safe",
      crowded: "Crowded",
      entertainment: "Entertainment",
      cultural: "Cultural",
      historic: "Historic",
      streetMusic: "Street Music",
      central: "Central",
      shopping: "Shopping",
      nightlife: "Nightlife",
      youth: "Youth",
      culture: "Culture",
      tourist: "Tourist",
      modern: "Modern",
      luxury: "Luxury",
      relaxing: "Relaxing",
      canal: "Canal",
      food: "Food",
      waterfront: "Waterfront",
      beach: "Beach",
      wideStreets: "Wide Streets",
    },
  },
  tr: {
    // Header
    nav: {
      cities: "Şehirler",
      community: "Topluluk",
      safetyGuide: "Güvenlik Rehberi",
      about: "Hakkımızda",
      login: "Giriş Yap",
      register: "Üye Ol",
    },
    // Home
    hero: {
      title: "Nereye gidersen git,",
      titleHighlight: "güvenle git",
      subtitle:
        "Solo kadın gezginler için şehir bazlı güvenlik bilgisi ve topluluk platformu. Gerçek kullanıcı deneyimleriyle desteklenen güvenlik verileri.",
      searchPlaceholder: "Şehir ara...",
      searchButton: "Ara",
    },
    featuredCities: {
      title: "Öne Çıkan Şehirler",
      viewAll: "Tümünü Gör →",
    },
    howItWorks: {
      title: "Nasıl Çalışır?",
      steps: [
        {
          number: "01",
          title: "Şehir Seç",
          description:
            "Gitmek istediğin şehri ara veya öne çıkan şehirler arasından seçim yap.",
        },
        {
          number: "02",
          title: "Güvenlik Bilgisini Oku",
          description:
            "Mahalle bazlı güvenlik skorlarını, etiketleri ve gerçek kullanıcı raporlarını incele.",
        },
        {
          number: "03",
          title: "Toplulukla Bağlan",
          description:
            "Diğer kadın gezginlerle tecrübe paylaş, sorularını sor ve ipuçları al.",
        },
      ],
    },
    community: {
      title: "Topluluktan Sesler",
      testimonials: [
        {
          name: "Elif Y.",
          city: "Tokyo",
          text: "Travela sayesinde Tokyo'da gece geç saatlerde bile rahatça dolaştım. Mahalle güvenliği bilgileri çok işime yaradı.",
          avatar: "E",
        },
        {
          name: "Zeynep K.",
          city: "Lizbon",
          text: "Topluluk bölümünden aldığım ipuçlarıyla Lizbon'da harika bir tatil geçirdim. Kesinlikle solo seyahat eden kadınlar için vazgeçilmez.",
          avatar: "Z",
        },
        {
          name: "Ayşe M.",
          city: "Kopenhag",
          text: "Bisiklet kiralama ve gece dolaşma konusundaki öneriler paha biçilemez. Travela her kadının kullanması gereken bir platform.",
          avatar: "A",
        },
      ],
    },
    cta: {
      title: "Güvenli seyahatler için topluluğumuza katıl",
      subtitle:
        "Binlerce kadın gezgin gibi sen de güvenle seyahat et, tecrübelerini paylaş ve diğer gezginlerin deneyimlerinden faydalan.",
      button: "Ücretsiz Üye Ol",
    },
    // Cities Page
    citiesPage: {
      title: "Şehirler",
      filterAll: "Tümü",
      filterSafety: "Güvenlik:",
      filterHigh: "Yüksek (85+)",
      filterMedium: "Orta (70-84)",
      filterLow: "Düşük (0-69)",
      noResults: "Seçilen filtrelere uygun şehir bulunamadı.",
    },
    // City Detail
    cityDetail: {
      breadcrumb: "Şehirler",
      safetyScore: "Genel Güvenlik Skoru",
      neighborhoods: "Mahalleler",
      userReports: "Kullanıcı Raporları",
      noReports: "Henüz rapor bulunmuyor. İlk raporu sen yaz!",
      relatedCities: "İlgili Şehirler",
    },
    // Community Page
    communityPage: {
      title: "Topluluk",
      newPost: "Yeni Gönderi",
      active: "Aktif",
      daysInactive: "gün önce",
      traveler: "gezgini",
    },
    // About Page
    aboutPage: {
      title: "Hakkımızda",
      mission: {
        title: "Misyonumuz",
        p1: "Travela, solo kadın gezginlerin güvenle seyahat etmelerini sağlamak için tasarlanmış bir platformdur. Gerçek kullanıcı deneyimleriyle desteklenen güvenlik verileri sunarak, kadınların seyahat planlamasına yardımcı oluyoruz.",
        p2: "Her kadının mundo keşfetme hakkına sahip olduğuna inanıyoruz. Ancak seyahat ederken güvenliğin ne kadar önemli olduğunu da biliyoruz. İşte tam bu noktada Travela devreye giriyor.",
      },
      why: {
        title: "Neden Travela?",
        community: {
          title: "Topluluk Desteği",
          description:
            "Binlerce kadın gezginin deneyimlerinden faydalanın. Gerçek kullanıcı raporları ve ipuçları ile seyahatinizi planlayın.",
        },
        safety: {
          title: "Güvenlik Verileri",
          description:
            "Mahalle bazlı güvenlik skorları ve detaylı bilgilerle nereye gideceğinizi bilin.",
        },
        womenFocused: {
          title: "Kadın Odaklı",
          description:
            "Sadece kadın gezginlerin ihtiyaçları düşünülerek tasarlanmış bir platform.",
        },
        verified: {
          title: "Doğrulanmış Bilgi",
          description:
            "Topluluk tarafından doğrulanmış güvenilir bilgi kaynakları.",
        },
      },
      values: {
        title: "Değerlerimiz",
        safety: {
          label: "Güvenlik:",
          description: "Her kadının güvenli seyahat etme hakkı vardır.",
        },
        community: {
          label: "Topluluk:",
          description:
            "Birlikte daha güçlüyüz, tecrübelerimizi paylaşarak birbirimize yardım ediyoruz.",
        },
        transparency: {
          label: "Şeffaflık:",
          description:
            "Tüm bilgilerimiz topluluk tarafından doğrulanmış ve şeffaftır.",
        },
        accessibility: {
          label: "Erişilebilirlik:",
          description: "Platformumuz herkes için erişilebilir olmalıdır.",
        },
      },
    },
    // Auth Pages
    login: {
      title: "Giriş Yap",
      email: "E-posta",
      emailPlaceholder: "ornek@email.com",
      password: "Şifre",
      passwordPlaceholder: "••••••••",
      rememberMe: "Beni hatırla",
      forgotPassword: "Şifremi unuttum",
      submit: "Giriş Yap",
      noAccount: "Hesabın yok mu?",
      signUp: "Üye Ol",
    },
    register: {
      title: "Üye Ol",
      fullName: "Ad Soyad",
      fullNamePlaceholder: "Adınız Soyadınız",
      email: "E-posta",
      emailPlaceholder: "ornek@email.com",
      password: "Şifre",
      passwordPlaceholder: "••••••••",
      confirmPassword: "Şifre Tekrar",
      terms: "Okudum, kabul ediyorum.",
      termsLink: "Kullanım Şartları",
      privacyLink: "Gizlilik Politikası",
      submit: "Üye Ol",
      hasAccount: "Zaten hesabın var mı?",
      logIn: "Giriş Yap",
    },
    // Footer
    footer: {
      description: "Solo kadın gezginler için güvenlik bilgisi ve topluluk platformu.",
      platform: "Platform",
      company: "Şirket",
      legal: "Yasal",
      cities: "Şehirler",
      community: "Topluluk",
      blog: "Blog",
      aboutUs: "Hakkımızda",
      contact: "İletişim",
      careers: "Kariyer",
      privacy: "Gizlilik",
      terms: "Kullanım Şartları",
      moderation: "Moderasyon Politikası",
      copyright: "© 2026 Travela. Tüm hakları saklıdır.",
    },
    // Common
    common: {
      verified: "Doğrulanmış",
      safe: "Güvenli",
      warning: "Uyarı",
    },
    // City Names & Tags
    cities: {
      tokyo: { name: "Tokyo", country: "Japonya" },
      lisbon: { name: "Lizbon", country: "Portekiz" },
      seoul: { name: "Seul", country: "Güney Kore" },
      amsterdam: { name: "Amsterdam", country: "Hollanda" },
      copenhagen: { name: "Kopenhag", country: "Danimarka" },
      barcelona: { name: "Barcelona", country: "İspanya" },
    },
    tags: {
      "Night Safe": "Gece Güvenli",
      "Public Transport": "Toplu Taşıma",
      "Women Friendly": "Kadın Dostu",
      Beach: "Sahil",
      "Budget Friendly": "Ekonomik",
      Cultural: "Kültürel",
      Technology: "Teknoloji",
      Nightlife: "Gece Hayatı",
      Safe: "Güvenli",
      Bicycle: "Bisiklet",
      Ecological: "Ekolojik",
      Diverse: "Çeşitli",
      Warning: "Uyarı",
      Lively: "Canlı",
      Crowded: "Kalabalık",
      Entertainment: "Eğlence",
      Historic: "Tarihi",
      StreetMusic: "Sokak Müziği",
      Central: "Merkezi",
      Shopping: "Alışveriş",
      NightlifeCenter: "Gece Hayatı Merkezi",
      Youth: "Gençlik",
      Culture: "Kültür",
      Tourist: "Turistik",
      Modern: "Modern",
      Waterfront: "Sahil",
      "Historic District": "Tarihi Bölge",
      "Narrow Streets": "Dar Sokaklar",
      Plazza: "Meydan",
      Relaxed: "Sakin",
      Canal: "Kanal",
      Food: "Yemek",
      Luxury: "Lüks",
    },
    neighborhoods: {
      shibuya: {
        name: "Shibuya",
        description: "Gençlerin uğrak noktası, gece geç saatlere kadar aktif.",
      },
      shinjuku: {
        name: "Shinjuku",
        description: "Eğlence merkezi, bazı bölgeleri gece daha hareketli.",
      },
      asakusa: {
        name: "Asakusa",
        description: "Geleneksel bölge, turistler için çok güvenli.",
      },
      alfama: {
        name: "Alfama",
        description: "Dar sokaklar, Fado müzikleri, gece dikkatli olunmalı.",
      },
      baixa: {
        name: "Baixa",
        description: "Şehir merkezi, iyi aydınlatılmış ve güvenli.",
      },
      bairroAlto: {
        name: "Bairro Alto",
        description: "Gece hayatının merkezi, geç saatlere kadar canlı.",
      },
      gangnam: {
        name: "Gangnam",
        description: "Şehrin modern yüzü, güvenli ve iyi aydınlatılmış.",
      },
      hongdae: {
        name: "Hongdae",
        description: "Üniversite bölgesi, canlı ve güvenli.",
      },
      myeongdong: {
        name: "Myeongdong",
        description: "Alışveriş cenneti, çok turist dostu.",
      },
      jordaan: {
        name: "Jordaan",
        description: "Şirin kanallar ve kafeler, çok huzurlu.",
      },
      dePijp: {
        name: "De Pijp",
        description: "Çok kültürlü ve lezzetli yemekler.",
      },
      centrum: {
        name: "Centrum",
        description: "Turist yoğunluğu fazla, dikkatli olunmalı.",
      },
      nyhavn: {
        name: "Nyhavn",
        description: "Rengarenk binalar, çok güvenli ve fotoğraf çekilecek yer.",
      },
      vesterbro: {
        name: "Vesterbro",
        description: "Moda ve kültürün buluştuğu modern bölge.",
      },
      indreBy: {
        name: "Indre By",
        description: "Şehir merkezi, güvenli ve canlı.",
      },
      gothicQuarter: {
        name: "Gothic Quarter",
        description: "Tarihi dar sokaklar, gece dikkatli olunmalı.",
      },
      barceloneta: {
        name: "Barceloneta",
        description: "Plaj bölgesi, gündüz güvenli, gece tenha.",
      },
      eixample: {
        name: "Eixample",
        description: "Geniş caddeler, daha güvenli bir bölge.",
      },
    },
    cityDescriptions: {
      tokyo:
        "Dünyanın en güvenli başkentlerinden biri. Gece geç saatlerde bile rahatça dolaşılabilir.",
      lisbon:
        "Avrupa'nın en güvenli başkentlerinden. Konuksever insanlar ve güzel sokaklar.",
      seoul:
        "Gece geç saatlere kadar güvenli, modern ve kadın dostu bir şehir.",
      amsterdam:
        "Bisiklet dostu, kültürel olarak zengin ve genel olarak güvenli bir şehir.",
      copenhagen:
        "Dünyanın en yaşanabilir şehirlerinden biri. Bisiklet dostu ve çok güvenli.",
      barcelona:
        "Güzel plajlar ve mimari, ancak hırsızlık riski nedeniyle dikkatli olunmalı.",
    },
    neighborhoodTags: {
      lively: "Canlı",
      safe: "Güvenli",
      crowded: "Kalabalık",
      entertainment: "Eğlence",
      cultural: "Kültürel",
      historic: "Tarihi",
      streetMusic: "Sokak Müziği",
      central: "Merkezi",
      shopping: "Alışveriş",
      nightlife: "Gece Hayatı",
      youth: "Gençlik",
      culture: "Kültür",
      tourist: "Turistik",
      modern: "Modern",
      luxury: "Lüks",
      relaxing: "Sakin",
      canal: "Kanal",
      food: "Yemek",
      waterfront: "Sahil",
      beach: "Plaj",
      wideStreets: "Geniş Caddeler",
    },
  },
} as const;

export type TranslationKeys = Record<string, TranslationValue>;
