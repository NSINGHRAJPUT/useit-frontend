import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/layout/section";
import { ToolCard } from "@/components/tools/tool-card";
import { AdSlot } from "@/components/ads/ad-slot";
import { ADSENSE_SLOTS } from "@/constants/adsense";
import { categories, tools } from "@/constants/site";
import { Badge } from "@/components/ui/badge";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Choose a Tool by File Type and Task",
  description:
    "Browse ToolPin tools by category: image converters, PDF editors, Office document exports, and text utilities.",
  path: "/categories",
  keywords: ["image tools", "pdf tools", "document converter", "json formatter", "toolpin categories"],
});

export default function CategoriesPage() {
  return (
    <Section>
      <h1 className="font-heading text-4xl font-semibold">Tool categories</h1>
      <p className="mt-4 max-w-3xl leading-8 text-muted-foreground">
        ToolPin groups {tools.length} free utilities into four suites. Open a category to see converters, compressors,
        and formatters built for that job. Most image, PDF, and text tools run locally in your browser.
      </p>
      <section className="mt-6 rounded-2xl border border-gold/20 p-5">
        <h2 className="font-heading text-xl font-semibold">Which tool fits your file?</h2>
        <dl className="mt-4 grid gap-5 text-sm leading-6 md:grid-cols-2">
          <div><dt className="font-semibold">A portal rejects your photo</dt>
            <dd>For a pixel error, <Link className="underline" href="/tools/resize-image">resize the image</Link>. If the width and height already match but the file exceeds the byte limit, <Link className="underline" href="/tools/compress-jpg">compress the JPEG</Link>.</dd></div>
          <div><dt className="font-semibold">A PDF contains a table you need</dt>
            <dd>Try selecting a word in the PDF. If it highlights, start with <Link className="underline" href="/tools/pdf-to-text">text extraction</Link>. A scanned page may need optical character recognition. Exporting to PNG preserves the appearance only.</dd></div>
          <div><dt className="font-semibold">You need to share a workbook</dt>
            <dd>Use <Link className="underline" href="/tools/xlsx-to-csv">CSV for importing rows</Link> into another app. For a printed review, <Link className="underline" href="/tools/xlsx-to-pdf">export a PDF</Link> and check the rightmost column for clipping.</dd></div>
          <div><dt className="font-semibold">An API returns one long line</dt>
            <dd>Use the <Link className="underline" href="/tools/json-formatter">JSON formatter</Link> to inspect nested fields. If you need spreadsheet columns, check that the top level is an array of records before <Link className="underline" href="/tools/json-to-csv">converting to CSV</Link>.</dd></div>
        </dl>
      </section>
      <div className="mt-8 grid gap-6">
        {categories.map((category, index) => {
          const categoryTools = tools.filter((t) => t.category === category.slug);
          return (
            <div key={category.slug}>
              <div className="rounded-2xl border bg-card p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="font-heading text-2xl font-semibold">{category.name}</h2>
                      <Badge variant="secondary">{category.status}</Badge>
                    </div>
                    <p className="mt-2 text-muted-foreground">{category.description}</p>
                    <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">{category.longDescription}</p>
                  </div>
                  <Link
                    href={`/categories/${category.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-gold"
                  >
                    View all {categoryTools.length} <ArrowRight className="size-4" />
                  </Link>
                </div>
                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  {categoryTools.slice(0, 6).map((tool) => (
                    <ToolCard key={tool.slug} tool={tool} />
                  ))}
                </div>
              </div>
              {index === 1 ? <div className="mt-6"><AdSlot slot={ADSENSE_SLOTS.inFeed} format="fluid" /></div> : null}
            </div>
          );
        })}
      </div>
    </Section>
  );
}
