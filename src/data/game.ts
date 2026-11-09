// Oyun bilgileri. Kaynak: The Sealed Kingdom deposu (README.md, docs/features.md, content/progression/regions.json).
// Oyun hâlâ geliştirme aşamasında olduğu için ifadeler yalnızca mevcut, doğrulanmış özellikleri anlatır.

export type Stat = { value: string; label: string };

export const STATS: Stat[] = [
  { value: "5", label: "Bölge" },
  { value: "50", label: "Seviye" },
  { value: "10", label: "Boss" },
  { value: "3", label: "Grafik kalitesi" },
];

export type Pillar = { title: string; text: string };

export const PILLARS: Pillar[] = [
  {
    title: "Kılıç ve kalkan ritmi",
    text: "Kombolar, basılı tutmalı kalkan, kaçış ve mükemmel kaçış (yavaş çekim) ile her düşman saldırısı bir karar anına dönüşür.",
  },
  {
    title: "Her seferinde yeni zindan",
    text: "Zindanlar bir tohumdan üretilir. Dallanan haritalar, mühürlü kapılar, sandıklar ve checkpoint’ler sizi her oyunda yeni bir yola çıkarır.",
  },
  {
    title: "Dövmehane ve ilerleme",
    text: "6 malzeme, 5 kademeli silah ve zırh. Üretin, yükseltin, kuşanın ve mühürlerin sırrına bir adım daha yaklaşın.",
  },
];

export type Feature = { title: string; items: string[] };

export const FEATURES: Feature[] = [
  {
    title: "Savaş",
    items: [
      "Kılıç kombosu ve bitirici vuruş",
      "Basılı tutmalı kalkan: dayanıklılık, kırılma ve yenilenme",
      "Kaçış, mükemmel kaçış (yavaş çekim) ve parry",
      "Vuruş durması, kamera sarsıntısı ve hasar yazıları",
      "Yerde parlayan can iksirleri ve iyileşme animasyonu",
    ],
  },
  {
    title: "Düşmanlar ve bosslar",
    items: [
      "Saldırıdan önce uyarı veren (telegraph) yapay zekâ",
      "Zırhlı, büyücü ve yaratık varyantları",
      "Çok fazlı bosslar; her boss için özgün model ve animasyon seti",
    ],
  },
  {
    title: "Dövmehane",
    items: [
      "6 malzeme, 5 kademeli silah ve zırh",
      "Üretim, yükseltme ve kuşanma",
      "Silah ve kalkan, şövalyenin ellerinde görünür",
    ],
  },
  {
    title: "Dünya",
    items: [
      "Tohumdan üretilen, dallanan haritalar",
      "Mühürlü kapılar, sandıklar ve checkpoint’ler",
      "Oda ışıkları, kraliyet simgeleri ve mini harita",
    ],
  },
  {
    title: "Hikâye",
    items: [
      "Çizgi roman girişi, diyaloglar ve yazıtlar",
      "Bölüm hedefleri ve tek bir son",
      "Kader sabit: seçimler yolculuğu değiştirir, sonu değil",
    ],
  },
  {
    title: "Ses",
    items: [
      "Kesintisiz müzik geçişi (eşit güçlü crossfade)",
      "Varyasyonlu, öncelikli ve 3D konumlu efekt sistemi",
      "Ana ses, müzik ve efekt için ayrı ayarlar",
    ],
  },
  {
    title: "Erişilebilirlik ve performans",
    items: [
      "Renk körü modu",
      "Düşük, orta ve yüksek grafik kalitesi",
      "Mobil cihazlar için poligon ve doku bütçesi",
    ],
  },
];

export type Control = { title: string; text: string };

export const CONTROLS: Control[] = [
  { title: "Sanal joystick", text: "Şövalyeni sol alttaki joystick ile yönlendirirsin." },
  { title: "Kılıç", text: "Sağ alttaki büyük düğme: kombo ve bitirici vuruş." },
  { title: "Kalkan", text: "Basılı tut ve blok yap. Dayanıklılık tükenirse kalkan kırılır, sonra yenilenir." },
  { title: "Atılma", text: "Hızlı kaçış. Atılırken saldırılardan dokunulmazsın." },
];

export type Region = {
  numeral: string;
  title: string;
  subtitle: string;
  levels: string;
  difficulty: string;
  miniBoss: string;
  boss: string;
};

export const REGIONS: Region[] = [
  {
    numeral: "I",
    title: "Mezar Koridorları",
    subtitle: "Mühürlü krallığın dış kapısı",
    levels: "1–10",
    difficulty: "Kolay → Orta",
    miniBoss: "Mezar Nöbetçisi",
    boss: "Mühür Muhafızı",
  },
  {
    numeral: "II",
    title: "Susmuş Salonlar",
    subtitle: "Rahiplerin son ayini burada yarım kaldı",
    levels: "11–20",
    difficulty: "Orta",
    miniBoss: "Bozulmuş Rahip",
    boss: "Kadim İskelet Komutanı",
  },
  {
    numeral: "III",
    title: "Kor Mağaraları",
    subtitle: "Kristalin ısısı taşı eritti",
    levels: "21–30",
    difficulty: "Orta → Zor",
    miniBoss: "Kor Kabadayısı",
    boss: "Kor Efendisi",
  },
  {
    numeral: "IV",
    title: "Kristal Mahzenleri",
    subtitle: "Mühürlerin altındaki soğuk ve parlak karanlık",
    levels: "31–40",
    difficulty: "Zor",
    miniBoss: "Mahzen Bekçisi",
    boss: "Mahzen Hükümdarı",
  },
  {
    numeral: "V",
    title: "Kristalin Kalbi",
    subtitle: "Mühürlü odanın eşiği",
    levels: "41–50",
    difficulty: "Çok zor → Final",
    miniBoss: "Bekçinin Gölgesi",
    boss: "Kristal Bekçisi",
  },
];

export type Boss = {
  name: string;
  title: string;
  role: "Ara boss" | "Bölge bossu";
  region: string;
  image: string;
};

// Görsel dosyaları: public/media/boss-<kimlik>.webp
export const BOSSES: Boss[] = [
  { name: "Mühür Muhafızı", title: "Zırhlı İskelet Muhafızı", role: "Bölge bossu", region: "Mezar Koridorları", image: "/media/boss-mezar-muhafizi.webp" },
  { name: "Mezar Nöbetçisi", title: "Gece Nöbetinin Bekçisi", role: "Ara boss", region: "Mezar Koridorları", image: "/media/boss-mezar-nobetcisi.webp" },
  { name: "Bozulmuş Rahip", title: "Yarım Kalan Ayinin Sesi", role: "Ara boss", region: "Susmuş Salonlar", image: "/media/boss-bozulmus-rahip.webp" },
  { name: "Kadim İskelet Komutanı", title: "Karanlığın Ordusunun Komutanı", role: "Bölge bossu", region: "Susmuş Salonlar", image: "/media/boss-kadim-komutan.webp" },
  { name: "Kor Kabadayısı", title: "Ocağın Zincirsiz Bekçisi", role: "Ara boss", region: "Kor Mağaraları", image: "/media/boss-kor-kabadayisi.webp" },
  { name: "Kor Efendisi", title: "Mağaranın Yanan Yüreği", role: "Bölge bossu", region: "Kor Mağaraları", image: "/media/boss-kor-efendisi.webp" },
  { name: "Mahzen Bekçisi", title: "Mühür Taşının Nöbetçisi", role: "Ara boss", region: "Kristal Mahzenleri", image: "/media/boss-mahzen-bekcisi.webp" },
  { name: "Mahzen Hükümdarı", title: "Kristal Tahtın Gölgesi", role: "Bölge bossu", region: "Kristal Mahzenleri", image: "/media/boss-mahzen-hukumdari.webp" },
  { name: "Bekçinin Gölgesi", title: "Kristalin Yansıyan Savunması", role: "Ara boss", region: "Kristalin Kalbi", image: "/media/boss-bekci-golgesi.webp" },
  { name: "Kristal Bekçisi", title: "Siyah Kristalin Son Savunması", role: "Bölge bossu", region: "Kristalin Kalbi", image: "/media/boss-kristal-bekcisi.webp" },
];

export const PLATFORM_FACTS: { label: string; value: string }[] = [
  { label: "Platform", value: "Android (ilk aşama) · iOS (sonraki aşama)" },
  { label: "Minimum sürüm", value: "Android 10 ve üzeri" },
  { label: "Çevrimiçi bağlantı", value: "Gerekmez, oyun çevrimdışı çalışır" },
  { label: "Veri", value: "İlerleme ve ayarlar yalnızca cihazınızda saklanır" },
];
