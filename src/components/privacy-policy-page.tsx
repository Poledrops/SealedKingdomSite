import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { PolicyLanguageSwitch } from "@/components/policy-language-switch";
import { SITE } from "@/lib/site";
import { extractMeta, extractToc, getPrivacyMarkdown, slugify, splitTitle, type PolicyLocale } from "@/lib/privacy";

const EMAIL_TOKEN = "{email}";

type PolicyCopy = {
  /** BCP 47 language of the policy text, set on the page wrapper. */
  lang: string;
  homeLabel: string;
  breadcrumbLabel: string;
  fallbackTitle: string;
  intro: (siteName: string) => string;
  breadcrumbAria: string;
  tocLabel: string;
  questionsTitle: string;
  /** Contains `{email}`, which is replaced by the contact address link. */
  questions: string;
};

export const POLICY_COPY: Record<PolicyLocale, PolicyCopy> = {
  tr: {
    lang: "tr",
    homeLabel: "Ana sayfa",
    breadcrumbLabel: "Gizlilik politikası",
    fallbackTitle: "Gizlilik Politikası",
    intro: (siteName) =>
      `Bu sayfa, ${siteName} mobil uygulamasının verilerinizi nasıl ele aldığını açıklar. Kısaca: ilerlemeniz ve ayarlarınız cihazınızda kalır; Android sürümünde reklamlar Google AdMob ile gösterilir.`,
    breadcrumbAria: "Konum",
    tocLabel: "İçindekiler",
    questionsTitle: "Sorularınız mı var?",
    questions: "Gizlilik ile ilgili her konuda {email} adresinden bize ulaşabilirsiniz.",
  },
  en: {
    lang: "en",
    homeLabel: "Home",
    breadcrumbLabel: "Privacy policy",
    fallbackTitle: "Privacy Policy",
    intro: (siteName) =>
      `This page explains how ${siteName} mobile app handles your data. In short: your progress and settings stay on your device, and on Android, ads are shown with Google AdMob.`,
    breadcrumbAria: "Breadcrumb",
    tocLabel: "Contents",
    questionsTitle: "Have questions?",
    questions: "For any privacy-related question, contact us at {email}.",
  },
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

/** The privacy policy page in one language. Both language routes render this component. */
export async function PrivacyPolicyPage({ locale }: { locale: PolicyLocale }) {
  const copy = POLICY_COPY[locale];
  const raw = await getPrivacyMarkdown(locale);
  const { title, body: withoutTitle } = splitTitle(raw);
  const { meta, body } = extractMeta(withoutTitle);
  const toc = extractToc(body);
  const [questionsBefore, questionsAfter] = copy.questions.split(EMAIL_TOKEN);

  return (
    <div lang={copy.lang}>
      <header className="relative overflow-hidden border-b border-white/5">
        <div className="container-x pb-14 pt-16 sm:pb-16 sm:pt-24">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
            <nav aria-label={copy.breadcrumbAria} className="text-sm text-mist">
              <ol className="flex items-center gap-2">
                <li>
                  <Link href="/" className="transition-colors hover:text-gold">
                    {copy.homeLabel}
                  </Link>
                </li>
                <li aria-hidden="true" className="text-mist/50">
                  /
                </li>
                <li className="text-bone" aria-current="page">
                  {copy.breadcrumbLabel}
                </li>
              </ol>
            </nav>
            <PolicyLanguageSwitch current={locale} />
          </div>
          <h1 className="mt-6 font-display text-4xl leading-tight tracking-[0.03em] text-gold-gradient sm:text-6xl">
            {title || copy.fallbackTitle}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist">{copy.intro(SITE.name)}</p>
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
            {copy.tocLabel}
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
          <nav aria-label={copy.tocLabel} className="sticky top-28">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">{copy.tocLabel}</p>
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
            <p className="font-display text-lg text-bone">{copy.questionsTitle}</p>
            <p className="mt-2 text-sm leading-relaxed text-mist">
              {questionsBefore}
              <a href={`mailto:${SITE.email}`} className="text-gold underline underline-offset-4">
                {SITE.email}
              </a>
              {questionsAfter}
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
