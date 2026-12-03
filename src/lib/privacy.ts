import { PRIVACY_MARKDOWN } from "@/generated/privacy-policy";
import { PRIVACY_MARKDOWN_EN } from "@/generated/privacy-policy-en";

export type PolicyLocale = "tr" | "en";

/**
 * The privacy policy in the requested language. The Turkish text is copied from The Sealed Kingdom
 * repository (docs/gizlilik-politikasi.md); the English text lives in content/privacy-policy-en.md.
 * Both are bundled at build time by scripts/generate-content.mjs, so the site needs no file reads at runtime.
 */
export async function getPrivacyMarkdown(locale: PolicyLocale = "tr"): Promise<string> {
  return locale === "en" ? PRIVACY_MARKDOWN_EN : PRIVACY_MARKDOWN;
}

/** Turkish-aware URL slug, shared by headings and the table of contents so the anchors always match. */
export function slugify(text: string): string {
  return text
    .toLocaleLowerCase("tr-TR")
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export type TocEntry = { id: string; text: string };

/** Level-2 headings (`## ...`) become the table of contents. */
export function extractToc(markdown: string): TocEntry[] {
  return markdown
    .split("\n")
    .filter((line) => line.startsWith("## "))
    .map((line) => {
      const text = line.slice(3).trim();
      return { id: slugify(text), text };
    });
}

export type MetaEntry = { label: string; value: string };

/**
 * Pulls the `**Label:** value` lines that sit between the title and the first section
 * (last update, data controller, contact) so the page can show them as a tidy list.
 */
export function extractMeta(markdown: string): { meta: MetaEntry[]; body: string } {
  const lines = markdown.split("\n");
  const firstSection = lines.findIndex((line) => line.startsWith("## "));
  const limit = firstSection === -1 ? lines.length : firstSection;
  const meta: MetaEntry[] = [];
  const kept: string[] = [];

  lines.forEach((line, index) => {
    const match = /^\*\*(.+?):\*\*\s*(.+)$/.exec(line.trim());
    if (index < limit && match) {
      meta.push({ label: match[1], value: match[2] });
    } else {
      kept.push(line);
    }
  });

  return { meta, body: kept.join("\n") };
}

/** Splits off the leading `# Title` line, which the page renders as its own heading. */
export function splitTitle(markdown: string): { title: string; body: string } {
  const lines = markdown.split("\n");
  const index = lines.findIndex((line) => line.startsWith("# "));
  if (index === -1) return { title: "", body: markdown };
  const title = lines[index].slice(2).trim();
  const body = [...lines.slice(0, index), ...lines.slice(index + 1)].join("\n");
  return { title, body };
}
