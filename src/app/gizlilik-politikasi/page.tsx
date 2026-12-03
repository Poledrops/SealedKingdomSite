import type { Metadata } from "next";
import { PrivacyPolicyPage } from "@/components/privacy-policy-page";
import { pageOpenGraph } from "@/lib/seo";
import { SITE, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gizlilik Politikası",
  description: `${SITE.name} (${SITE.nameTr}) gizlilik politikası: AdMob reklam verileri, ilerleme ve ayarların nerede saklandığı, nasıl silineceği.`,
  alternates: {
    canonical: absoluteUrl("/gizlilik-politikasi"),
    languages: {
      "tr-TR": absoluteUrl("/gizlilik-politikasi"),
      "en-US": absoluteUrl("/privacy-policy"),
    },
  },
  openGraph: pageOpenGraph(
    "/gizlilik-politikasi",
    `Gizlilik Politikası | ${SITE.name}`,
    `${SITE.name} gizlilik politikası ve veri kullanımı.`,
  ),
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return <PrivacyPolicyPage locale="tr" />;
}
