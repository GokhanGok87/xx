export interface Neighborhood {
  name: string;
  safetyScore: number;
  tags: string[];
  description: string;
}

export interface City {
  id: string;
  slug: string;
  name: string;
  country: string;
  safetyScore: number;
  isVerified: boolean;
  tags: string[];
  description: string;
  neighborhoods: Neighborhood[];
  image?: string;
}

export const cities: City[] = [
  {
    id: "1",
    slug: "tokyo",
    name: "Tokyo",
    country: "Japonya",
    safetyScore: 92,
    isVerified: true,
    tags: ["Gece Güvenli", "Toplu Taşıma", "Kadın Dostu"],
    description: "Dünyanın en güvenli başkentlerinden biri. Gece geç saatlerde bile rahatça dolaşılabilir.",
    neighborhoods: [
      { name: "Shibuya", safetyScore: 94, tags: ["Canlı", "Güvenli"], description: "Gençlerin uğrak noktası, gece geç saatlere kadar aktif." },
      { name: "Shinjuku", safetyScore: 88, tags: ["Eğlence", "Kalabalık"], description: "Eğlence merkezi, bazı bölgeleri gece daha hareketli." },
      { name: "Asakusa", safetyScore: 95, tags: ["Sakin", "Kültürel"], description: "Geleneksel bölge, turistler için çok güvenli." },
    ],
  },
  {
    id: "2",
    slug: "lisbon",
    name: "Lizbon",
    country: "Portekiz",
    safetyScore: 87,
    isVerified: true,
    tags: ["Sahil", "Ekonomik", "Kültürel"],
    description: "Avrupa'nın en güvenli başkentlerinden. Konuksever insanlar ve güzel sokaklar.",
    neighborhoods: [
      { name: "Alfama", safetyScore: 85, tags: ["Tarihi", "Sokak Müziği"], description: "Dar sokaklar, Fado müzikleri, gece dikkatli olunmalı." },
      { name: "Baixa", safetyScore: 90, tags: ["Merkezi", "Alışveriş"], description: "Şehir merkezi, iyi aydınlatılmış ve güvenli." },
      { name: "Bairro Alto", safetyScore: 82, tags: ["Gece Hayatı", "Eğlence"], description: "Gece hayatının merkezi, geç saatlere kadar canlı." },
    ],
  },
  {
    id: "3",
    slug: "seoul",
    name: "Seul",
    country: "Güney Kore",
    safetyScore: 89,
    isVerified: true,
    tags: ["Teknoloji", "Gece Hayatı", "Güvenli"],
    description: "Gece geç saatlere kadar güvenli, modern ve kadın dostu bir şehir.",
    neighborhoods: [
      { name: "Gangnam", safetyScore: 91, tags: ["Lüks", "Alışveriş"], description: "Şehrin modern yüzü, güvenli ve iyi aydınlatılmış." },
      { name: "Hongdae", safetyScore: 87, tags: ["Gençlik", "Kültür"], description: "Üniversite bölgesi, canlı ve güvenli." },
      { name: "Myeongdong", safetyScore: 93, tags: ["Alışveriş", "Turistik"], description: "Alışveriş cenneti, çok turist dostu." },
    ],
  },
  {
    id: "4",
    slug: "amsterdam",
    name: "Amsterdam",
    country: "Hollanda",
    safetyScore: 84,
    isVerified: true,
    tags: ["Bisiklet", "Kültürel", "Çeşitli"],
    description: "Bisiklet dostu, kültürel olarak zengin ve genel olarak güvenli bir şehir.",
    neighborhoods: [
      { name: "Jordaan", safetyScore: 88, tags: ["Sakin", "Kanallar"], description: "Şirin kanallar ve kafeler, çok huzurlu." },
      { name: "De Pijp", safetyScore: 83, tags: ["Çeşitli", "Yemek"], description: "Çok kültürlü ve lezzetli yemekler." },
      { name: "Centrum", safetyScore: 80, tags: ["Merkezi", "Kalabalık"], description: "Turist yoğunluğu fazla, dikkatli olunmalı." },
    ],
  },
  {
    id: "5",
    slug: "copenhagen",
    name: "Kopenhag",
    country: "Danimarka",
    safetyScore: 93,
    isVerified: true,
    tags: ["Bisiklet", "Ekolojik", "Güvenli"],
    description: "Dünyanın en yaşanabilir şehirlerinden biri. Bisiklet dostu ve çok güvenli.",
    neighborhoods: [
      { name: "Nyhavn", safetyScore: 95, tags: ["Tarihi", "Liman"], description: "Rengarenk binalar, çok güvenli ve fotoğraf çekilecek yer." },
      { name: "Vesterbro", safetyScore: 89, tags: ["Modern", "Kültürel"], description: "Moda ve kültürün buluştuğu modern bölge." },
      { name: "Indre By", safetyScore: 92, tags: ["Merkezi", "Kültürel"], description: "Şehir merkezi, güvenli ve canlı." },
    ],
  },
  {
    id: "6",
    slug: "barcelona",
    name: "Barcelona",
    country: "İspanya",
    safetyScore: 76,
    isVerified: true,
    tags: ["Sahil", "Kültürel", "Uyarı"],
    description: "Güzel plajlar ve mimari, ancak hırsızlık riski nedeniyle dikkatli olunmalı.",
    neighborhoods: [
      { name: "Gothic Quarter", safetyScore: 72, tags: ["Tarihi", "Dar Sokaklar"], description: "Tarihi dar sokaklar, gece dikkatli olunmalı." },
      { name: "Barceloneta", safetyScore: 78, tags: ["Sahil", "Plaj"], description: "Plaj bölgesi, gündüz güvenli, gece tenha." },
      { name: "Eixample", safetyScore: 82, tags: ["Modern", "Güvenli"], description: "Geniş caddeler, daha güvenli bir bölge." },
    ],
  },
];

export function getCityBySlug(slug: string): City | undefined {
  return cities.find((city) => city.slug === slug);
}

export function getCitiesByRegion(region: string): City[] {
  return cities.filter((city) => city.tags.includes(region));
}

export function getCitiesBySafetyRange(min: number, max: number): City[] {
  return cities.filter((city) => city.safetyScore >= min && city.safetyScore <= max);
}
