import type { Metadata } from "next";
import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { pageOpenGraph } from "@/lib/seo";
import { SITE, absoluteUrl } from "@/lib/site";
import { extractMeta, extractToc, getPrivacyMarkdown, slugify, splitTitle } from "@/lib/privacy";

export const metadata: Metadata = {
  title: "Gizlilik Politikası",
  description: `${SITE.name} (${SITE.nameTr}) gizlilik politikası: AdMob reklam verileri, ilerleme ve ayarların nerede saklandığı, nasıl silineceği.`,
  alternates: { canonical: absoluteUrl("/gizlilik-politikasi") },
  openGraph: pageOpenGraph(
    "/gizlilik-politikasi",
    `Gizlilik Politikası | ${SITE.name}`,
    `${SITE.name} gizlilik politikası ve veri kullanımı.`,
  ),
  robots: { index: true, follow: true },
};

function nodeText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(nodeText).join("");
  if (node && typeof node === "object" && "props" in node) {
    return nodeText((node as { props: { children?: React.ReactNode } }).props.children);
  }
  return "";
}

const markdownComponents: Components = {
  h2: ({ children }) => (
    <h2
      id={slugify(nodeText(children))}
      className="scroll-mt-28 border-t border-white/5 pt-10 font-display text-2xl tracking-[0.03em] text-bone first:border-0 first:pt-0 sm:text-3xl"
    >
      {children}
    </h2>
  ),
  h3: ({ children }) => <h3 className="mt-8 font-display text-xl text-gold">{children}</h3>,
  p: ({ children }) => <p className="mt-4 leading-relaxed text-mist first:mt-0">{children}</p>,
  ul: ({ children }) => <ul className="mt-4 list-disc space-y-2 pl-6 text-mist marker:text-gold/70">{children}</ul>,
  ol: ({ children }) => <ol className="mt-4 list-decimal space-y-2 pl-6 text-mist marker:text-gold/70">{children}</ol>,
  li: ({ children }) => <li className="leading-relaxed pl-1">{children}</li>,
  strong: ({ children }) => <strong className="font-semibold text-bone">{children}</strong>,
  em: ({ children }) => <em className="text-bone/90">{children}</em>,
  a: ({ href, children }) => (
    <a
      href={href}
      className="text-gold underline decoration-gold/40 underline-offset-4 transition-colors hover:decoration-gold"
      {...(href?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  ),
  hr: () => <hr className="my-10 border-white/5" />,
  table: ({ children }) => (
    <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10">
      <table className="w-full min-w-[32rem] border-collapse text-left text-sm">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-white/5 text-bone">{children}</thead>,
  th: ({ children }) => <th className="border-b border-white/10 px-4 py-3 font-semibold">{children}</th>,
  td: ({ children }) => <td className="border-t border-white/5 px-4 py-3 align-top text-mist">{children}</td>,
  code: ({ children }) => (
    <code className="rounded-md bg-white/5 px-1.5 py-0.5 font-mono text-[0.85em] text-gold/90">{children}</code>
  ),
};

export default async function PrivacyPage() {
  const raw = await getPrivacyMarkdown();
  const { title, body: withoutTitle } = splitTitle(raw);
  const { meta, body } = extractMeta(withoutTitle);
  const toc = extractToc(body);

  return (
    <>
      <header className="relative overflow-hidden border-b border-white/5">
        <div className="container-x pb-14 pt-16 sm:pb-16 sm:pt-24">
          <nav aria-label="Konum" className="text-sm text-mist">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-gold">
                  Ana sayfa
                </Link>
              </li>
              <li aria-hidden="true" className="text-mist/50">
                /
              </li>
              <li className="text-bone" aria-current="page">
                Gizlilik politikası
              </li>
            </ol>
          </nav>
          <h1 className="mt-6 font-display text-4xl leading-tight tracking-[0.03em] text-gold-gradient sm:text-6xl">
            {title || "Gizlilik Politikası"}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist">
            Bu sayfa, {SITE.name} mobil uygulamasının verilerinizi nasıl ele aldığını açıklar. Kısaca: uygulama kişisel
            verilerinizi toplamaz ve bunları geliştiriciye ya da üçüncü taraflara göndermez.
          </p>
          <dl className="mt-8 grid max-w-2xl gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 text-sm sm:grid-cols-2">
            {meta.map((entry) => (
              <div key={entry.label} className="bg-night/90 px-5 py-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">{entry.label}</dt>
                <dd className="mt-1.5 break-words text-bone">
                  {entry.value.includes("@") ? (
                    <a href={`mailto:${entry.value}`} className="underline underline-offset-4 hover:text-gold">
                      {entry.value}
                    </a>
                  ) : (
                    entry.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className="container-x grid gap-12 py-12 sm:py-16 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-16">
        <details className="glass group rounded-2xl p-5 lg:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-bone">
            İçindekiler
            <span className="text-gold transition-transform group-open:rotate-180" aria-hidden="true">
              ▾
            </span>
          </summary>
          <ol className="mt-4 space-y-3 text-sm">
            {toc.map((entry) => (
              <li key={entry.id}>
                <a href={`#${entry.id}`} className="text-mist transition-colors hover:text-gold">
                  {entry.text}
                </a>
              </li>
            ))}
          </ol>
        </details>

        <aside className="hidden lg:block">
          <nav aria-label="İçindekiler" className="sticky top-28">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">İçindekiler</p>
            <ol className="mt-5 space-y-3 border-l border-white/10 text-sm">
              {toc.map((entry) => (
                <li key={entry.id}>
                  <a
                    href={`#${entry.id}`}
                    className="-ml-px block border-l border-transparent py-0.5 pl-4 text-mist transition-colors hover:border-gold hover:text-gold"
                  >
                    {entry.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="min-w-0 max-w-3xl">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
            {body}
          </ReactMarkdown>

          <div className="mt-14 rounded-2xl border border-gold/20 bg-gold/5 p-6 sm:p-7">
            <p className="font-display text-lg text-bone">Sorularınız mı var?</p>
            <p className="mt-2 text-sm leading-relaxed text-mist">
              Gizlilik ile ilgili her konuda{" "}
              <a href={`mailto:${SITE.email}`} className="text-gold underline underline-offset-4">
                {SITE.email}
              </a>{" "}
              adresinden bize ulaşabilirsiniz.
            </p>
          </div>
        </article>
      </div>
    </>
  );
}
