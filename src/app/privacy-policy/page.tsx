import type { Metadata } from "next";
import { PrivacyPolicyPage } from "@/components/privacy-policy-page";
import { pageOpenGraph } from "@/lib/seo";
import { SITE, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `${SITE.name} privacy policy: advertising data from AdMob, where progress and settings are stored, and how to delete them.`,
  alternates: {
    canonical: absoluteUrl("/privacy-policy"),
    languages: {
      "tr-TR": absoluteUrl("/gizlilik-politikasi"),
      "en-US": absoluteUrl("/privacy-policy"),
    },
  },
  openGraph: pageOpenGraph(
    "/privacy-policy",
    `Privacy Policy | ${SITE.name}`,
    `${SITE.name} privacy policy and data use.`,
    "en_US",
  ),
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyEnglishPage() {
  return <PrivacyPolicyPage locale="en" />;
}
