import type { Metadata } from "next";
import { Directory } from "@/components/home/directory";
import { faqs, siteConfig } from "@/constants/site";
import { buildFaqJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Free Online Image, PDF & Document Tools",
  description: siteConfig.description,
  path: "/",
  keywords: [
    "free online converter",
    "image converter",
    "pdf tools",
    "merge pdf",
    "compress jpg",
    "word to pdf",
    "toolpin",
  ],
});

export default function HomePage() {
  const json = buildFaqJsonLd(
    faqs.map(([question, answer]) => ({ question, answer })),
  );
  return (
    <>
      {json && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
        />
      )}
      <Directory />
      <section className="answers" id="faq">
        <h2>Common questions</h2>
        {faqs.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
    </>
  );
}
