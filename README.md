# The Sealed Kingdom: Tanıtım Sitesi

**Mühürlü Krallık** (The Sealed Kingdom) oyunu için Next.js ile hazırlanmış tanıtım sitesi.
Sayfalar: Ana Sayfa, Oyun ve Özellikler, Galeri, Gizlilik Politikası.

## Teknoloji

- Next.js 16 (App Router, Cache Components), React 19, TypeScript
- Tailwind CSS 4
- `next/font` ile self-host Cinzel ve Inter (Türkçe karakterler dahil)
- `next/image` ile WebP görseller (otomatik boyutlandırma)
- `react-markdown` + `remark-gfm` (gizlilik politikası)

## Kurulum

```bash
npm install
npm run dev        # geliştirme sunucusu: http://localhost:3000
```

Yayın öncesi üretim derlemesi:

```bash
npm run build
npm run start      # üretim sunucusu
npm run lint
```

## GitHub Pages

Canlı adres: https://poledrops.github.io/SealedKingdomSite/

`main` dalına her push'ta `.github/workflows/pages.yml` çalışır: siteyi statik olarak derler (`out/`) ve GitHub Pages'e yayınlar. Depo ayarlarında **Settings → Pages → Source: GitHub Actions** seçili olmalıdır.

Pages derlemesi üç şey değiştirir:

- `GITHUB_PAGES=true` ile `output: "export"` açılır ve `basePath` `/SealedKingdomSite` olur (`next.config.ts`).
- `NEXT_PUBLIC_SITE_URL` workflow tarafından Pages adresine ayarlanır.
- Görseller optimize edilmeden sunulur (WebP dosyaları zaten optimize).

Yerelde Pages çıktısını denemek için (PowerShell):

```powershell
$env:GITHUB_PAGES="true"; $env:GITHUB_REPOSITORY="Poledrops/SealedKingdomSite"; npm run build
```

Kendi alan adınıza geçerseniz `NEXT_PUBLIC_SITE_URL` değerini ve Pages'in özel alan adı ayarını güncelleyin; `basePath` otomatik olarak kaldırılır (`GITHUB_PAGES` ayarlanmadığında).

## Ortam değişkeni

Canonical bağlantılar, Open Graph ve sitemap için gerçek alan adını tanımlayın:

```bash
NEXT_PUBLIC_SITE_URL=https://alan-adiniz.com
```

Tanımlanmazsa `http://localhost:3000` kullanılır. Örnek dosya: `.env.example`.

## Yapı

| Yol | İçerik |
|---|---|
| `src/app/` | Sayfalar, `layout.tsx`, `sitemap.ts`, `robots.ts`, `not-found.tsx` |
| `src/components/` | Üst bilgi, alt bilgi, görsel çerçevesi, galeri ve yardımcı bileşenler |
| `src/data/game.ts` | Özellikler, kontroller, bölgeler, bosslar, platform bilgileri |
| `src/data/gallery.ts` | Galeri öğeleri (dosya, boyut, alternatif metin, kategori) |
| `src/lib/site.ts` | Site adı, URL, iletişim, gezinme |
| `content/gizlilik-politikasi.md` | Gizlilik politikası metni (Türkçe) |
| `content/privacy-policy-en.md` | Gizlilik politikası İngilizce çevirisi (`/privacy-policy`) |
| `public/media/` | Oyundan alınmış WebP ekran görüntüleri ve Open Graph görseli |

## Gizlilik politikasını güncelleme

Politika kaynağı, oyun deposundaki `docs/gizlilik-politikasi.md` dosyasıdır. Oyun deposunda değişiklik yapıldığında dosyayı bu projeye kopyalayın:

```bash
cp "<oyun deposu>/docs/gizlilik-politikasi.md" content/gizlilik-politikasi.md
```

İngilizce metin (`content/privacy-policy-en.md`) Türkçe kaynaktan otomatik üretilmez; Türkçe metin değiştiğinde İngilizce dosyayı elle de güncelleyin. Her iki dosyanın `##` bölüm numaraları ve `**Etiket:** değer` satırları aynı kalmalıdır.

Sayfa, başlık satırını, `**Etiket:** değer` satırlarını (güncelleme, veri sorumlusu, iletişim) ve `##` başlıklarından içindekiler tablosunu otomatik üretir.

## Görseller

Ekran görüntüleri oyun deposundaki yakalama araçlarıyla (`tools/capture_*.gd`) alındı, WebP'ye dönüştürüldü ve `public/media/` altına kondu. Yeni bir görsel eklemek için:

1. WebP dosyasını `public/media/` altına koyun.
2. `src/data/gallery.ts` içine `alt`, `caption`, `category`, `width` ve `height` ile bir öğe ekleyin.

## Yayın kontrol listesi

- [ ] `NEXT_PUBLIC_SITE_URL` gerçek alan adına ayarlandı
- [ ] Google Play yayını olduğunda Ana Sayfa ve Oyun sayfasındaki "Android sürümü yakında" ifadeleri güncellendi
- [ ] Gizlilik politikası URL'si Play Console'a `https://alan-adiniz.com/gizlilik-politikasi` olarak girildi
