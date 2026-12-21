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
      <section className="pinWrap" aria-labelledby="workflow-heading">
        <h2 id="workflow-heading" className="mb-5 text-2xl font-semibold tracking-tight">What are you trying to finish?</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            ["My photo keeps getting rejected", "A 600 × 800 portrait and a 200 KB limit are two different checks. Start with the frame and leave compression until last.", "photo-upload-limits", "Work through the crop calculation"],
            ["I can see a halo around my cutout", "Test the subject against two colours. Compare the fur, hair or handle with the source before you save a transparent PNG.", "cutout-edge-test", "See the white dog test"],
            ["I need to send one PDF", "Map the cover, CV and certificates to seven pages. Check the joins to catch a duplicate even when the page count looks right.", "pdf-page-manifest", "Build a page checklist"],
            ["My spreadsheet lost the zeros", "Try three sample records with a quoted comma, a blank quantity and a store code. Find the step where the values change.", "spreadsheet-round-trip", "Copy the CSV test data"]
          ].map(([title, detail, slug, action]) => (
            <a href={"/blog/" + slug} key={slug} className="rounded-2xl border bg-card p-5 transition-colors hover:border-primary focus-visible:outline-2">
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="my-3 text-sm leading-6 text-muted-foreground">{detail}</p>
              <span className="text-sm font-semibold text-primary">{action} →</span>
            </a>
          ))}
        </div>
      </section>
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
