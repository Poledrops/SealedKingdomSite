export const GALLERY_CATEGORIES = [
  "Oynanış",
  "Karakter",
  "Düşmanlar ve bosslar",
  "Hikâye",
  "Dövmehane ve ekipman",
  "Arayüz",
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export type GalleryItem = {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  category: GalleryCategory;
};

const WIDE = { width: 1920, height: 1061 } as const;
const BOSS = { width: 1200, height: 1061 } as const;

export const GALLERY: GalleryItem[] = [
  // Oynanış
  { id: "savas", src: "/media/savas.webp", ...WIDE, alt: "Zindanda iskelet düşmanlara karşı kılıç ve kalkanla savaşan şövalye", caption: "Savaş: kılıç ve kalkan ritmi", category: "Oynanış" },
  { id: "kombo", src: "/media/kombo.webp", ...WIDE, alt: "Kılıç kombosunun ortasında düşmanlara çok yönlü vuruş", caption: "Kılıç kombosu", category: "Oynanış" },
  { id: "oda-genel", src: "/media/oda-genel.webp", ...WIDE, alt: "İzometrik kamerayla görülen zindan odası; can çubuğu, mini harita ve dokunmatik düğmeler", caption: "Oda, mini harita ve dokunmatik kontroller", category: "Oynanış" },
  { id: "iksir-iyilesme", src: "/media/iksir-iyilesme.webp", ...WIDE, alt: "Can iksiri sonrasında şövalyenin iyileşme efekti", caption: "Can iksiri ve iyileşme animasyonu", category: "Oynanış" },
  { id: "bolum-karti", src: "/media/bolum-karti.webp", ...WIDE, alt: "Mezar Koridorları bölüm kartı, Seviye 2", caption: "Bölüm kartı: Mezar Koridorları", category: "Oynanış" },

  // Karakter
  { id: "sovalye-saldiri", src: "/media/sovalye-saldiri.webp", width: 900, height: 700, alt: "Kalkanını tutan şövalyenin kılıç savurduğu an", caption: "Şövalye: kılıç savurma", category: "Karakter" },

  // Düşmanlar ve bosslar
  { id: "dusmanlar", src: "/media/dusmanlar.webp", width: 1280, height: 660, alt: "Zindandaki farklı düşman türleri", caption: "Düşman çeşitliliği", category: "Düşmanlar ve bosslar" },
  { id: "yaratiklar", src: "/media/yaratiklar.webp", ...WIDE, alt: "Zindanda beliren yaratıklar ve iskelet savaşçıları", caption: "Yaratıklar", category: "Düşmanlar ve bosslar" },
  { id: "boss-mezar-muhafizi", src: "/media/boss-mezar-muhafizi.webp", ...BOSS, alt: "Mühür Muhafızı, zırhlı iskelet muhafızı", caption: "Mühür Muhafızı", category: "Düşmanlar ve bosslar" },
  { id: "boss-mezar-nobetcisi", src: "/media/boss-mezar-nobetcisi.webp", ...BOSS, alt: "Mezar Nöbetçisi, gece nöbetinin bekçisi", caption: "Mezar Nöbetçisi", category: "Düşmanlar ve bosslar" },
  { id: "boss-bozulmus-rahip", src: "/media/boss-bozulmus-rahip.webp", ...BOSS, alt: "Bozulmuş Rahip, yarım kalan ayinin sesi", caption: "Bozulmuş Rahip", category: "Düşmanlar ve bosslar" },
  { id: "boss-kadim-komutan", src: "/media/boss-kadim-komutan.webp", ...BOSS, alt: "Kadim İskelet Komutanı, karanlığın ordusunun komutanı", caption: "Kadim İskelet Komutanı", category: "Düşmanlar ve bosslar" },
  { id: "boss-kor-kabadayisi", src: "/media/boss-kor-kabadayisi.webp", ...BOSS, alt: "Kor Kabadayısı, ocağın zincirsiz bekçisi", caption: "Kor Kabadayısı", category: "Düşmanlar ve bosslar" },
  { id: "boss-kor-efendisi", src: "/media/boss-kor-efendisi.webp", ...BOSS, alt: "Kor Efendisi, mağaranın yanan yüreği", caption: "Kor Efendisi", category: "Düşmanlar ve bosslar" },
  { id: "boss-mahzen-bekcisi", src: "/media/boss-mahzen-bekcisi.webp", ...BOSS, alt: "Mahzen Bekçisi, mühür taşının nöbetçisi", caption: "Mahzen Bekçisi", category: "Düşmanlar ve bosslar" },
  { id: "boss-mahzen-hukumdari", src: "/media/boss-mahzen-hukumdari.webp", ...BOSS, alt: "Mahzen Hükümdarı, kristal tahtın gölgesi", caption: "Mahzen Hükümdarı", category: "Düşmanlar ve bosslar" },
  { id: "boss-bekci-golgesi", src: "/media/boss-bekci-golgesi.webp", ...BOSS, alt: "Bekçinin Gölgesi, kristalin yansıyan savunması", caption: "Bekçinin Gölgesi", category: "Düşmanlar ve bosslar" },
  { id: "boss-kristal-bekcisi", src: "/media/boss-kristal-bekcisi.webp", ...BOSS, alt: "Kristal Bekçisi, siyah kristalin son savunması", caption: "Kristal Bekçisi", category: "Düşmanlar ve bosslar" },

  // Hikâye
  { id: "prolog", src: "/media/prolog.webp", ...WIDE, alt: "Prolog ekranı: kadim ve görkemli bir krallığın hikâyesini anlatan metin", caption: "Prolog: kadim krallığın hikâyesi", category: "Hikâye" },
  { id: "cizgi-roman-1", src: "/media/cizgi-roman-1.webp", ...WIDE, alt: "Çizgi roman girişinden kare: kadim krallığın yeraltı koridorları", caption: "Çizgi roman girişi, 1. sayfa", category: "Hikâye" },
  { id: "cizgi-roman-2", src: "/media/cizgi-roman-2.webp", ...WIDE, alt: "Çizgi roman girişinden kare: mühür taşının önünde duran figür", caption: "Çizgi roman girişi, 2. sayfa", category: "Hikâye" },
  { id: "cizgi-roman-3", src: "/media/cizgi-roman-3.webp", ...WIDE, alt: "Çizgi roman girişinden kare: kristallerin patlaması", caption: "Çizgi roman girişi, 3. sayfa", category: "Hikâye" },
  { id: "cizgi-roman-4", src: "/media/cizgi-roman-4.webp", ...WIDE, alt: "Çizgi roman girişinden kare: karanlık koridorlarda ilerleyen kahraman", caption: "Çizgi roman girişi, 4. sayfa", category: "Hikâye" },

  // Dövmehane ve ekipman
  { id: "dovmehane", src: "/media/dovmehane.webp", ...WIDE, alt: "Dövmehane menüsünde silah seçimi ve özellik karşılaştırması", caption: "Dövmehane: silah seçimi", category: "Dövmehane ve ekipman" },
  { id: "dovmehane-karsilastirma", src: "/media/dovmehane-karsilastirma.webp", ...WIDE, alt: "Dövmehane’de iki silahın karşılaştırılması ve satın alma ekranı", caption: "Karşılaştırma ve satın alma", category: "Dövmehane ve ekipman" },
  { id: "kadim-silah", src: "/media/kadim-silah.webp", ...WIDE, alt: "Dünya ocağında parlayan kadim silah", caption: "Kadim silah ve ocak", category: "Dövmehane ve ekipman" },
  { id: "ekipman-silahlar", src: "/media/ekipman-silahlar.webp", width: 1600, height: 900, alt: "Silah kademelerinin yan yana galerisi", caption: "Silahlar", category: "Dövmehane ve ekipman" },
  { id: "ekipman-kalkanlar", src: "/media/ekipman-kalkanlar.webp", width: 1600, height: 900, alt: "Kalkan kademelerinin yan yana galerisi", caption: "Kalkanlar", category: "Dövmehane ve ekipman" },
  { id: "ekipman-zirhlar", src: "/media/ekipman-zirhlar.webp", width: 1600, height: 900, alt: "Zırh kademelerinin yan yana galerisi", caption: "Zırhlar", category: "Dövmehane ve ekipman" },

  // Arayüz
  { id: "ana-menu", src: "/media/hero-ana-menu.webp", width: 1090, height: 1061, alt: "Ana menü ekranı: karanlık zindan koridorunda duran şövalye", caption: "Ana menü", category: "Arayüz" },
  { id: "ayarlar", src: "/media/ayarlar.webp", ...WIDE, alt: "Ayarlar ekranı: renk körü modu, ana ses, müzik ve efekt tercihleri", caption: "Ayarlar", category: "Arayüz" },
  { id: "duraklat", src: "/media/duraklat.webp", ...WIDE, alt: "Duraklatma menüsü", caption: "Duraklatma menüsü", category: "Arayüz" },
  { id: "olum", src: "/media/olum.webp", ...WIDE, alt: "Ölüm ekranı: Yeniden Dene ya da Ana Menü seçenekleri", caption: "Ölüm ekranı", category: "Arayüz" },
];

/** Looks up a gallery item by id; throws at build time if an id is mistyped. */
export function galleryItemOrThrow(id: string): GalleryItem {
  const item = GALLERY.find((entry) => entry.id === id);
  if (!item) throw new Error(`Galeri öğesi bulunamadı: ${id}`);
  return item;
}

export const HOME_SHOWCASE = {
  main: GALLERY.find((item) => item.id === "savas")!,
  secondary: [GALLERY.find((item) => item.id === "kombo")!, GALLERY.find((item) => item.id === "iksir-iyilesme")!],
};
