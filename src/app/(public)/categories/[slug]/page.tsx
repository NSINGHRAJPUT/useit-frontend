import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Section } from "@/components/layout/section";
import { ToolCard } from "@/components/tools/tool-card";
import { AdSlot } from "@/components/ads/ad-slot";
import { ADSENSE_SLOTS } from "@/constants/adsense";
import { categories, siteConfig, tools } from "@/constants/site";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

const workflows: Record<string, { title: string; example: string; article: string; read: string; tool: string; action: string }> = {
  "image": {
    "title": "Prepare a 600 × 800 upload",
    "example": "A 4032 × 3024 landscape photo needs a 3:4 crop first. Keep 2268 × 3024 pixels, moving the crop to keep the face centred. Resize to 600 × 800, then compress the exported copy. For a strict 200 KB limit, check that the file contains fewer than 200,000 bytes.",
    "article": "photo-upload-limits",
    "read": "Check photo dimensions and upload limits",
    "tool": "crop-image",
    "action": "Crop a photo"
  },
  "pdf": {
    "title": "Assemble a six-page application",
    "example": "To keep pages 1, 3 and 5 from a form and append three receipts, extract the three form pages first. Merge the receipts after them. Open the result and check pages 3 and 4 at the join before compressing a copy.",
    "article": "pdf-page-manifest",
    "read": "Build a page checklist",
    "tool": "extract-pages-pdf",
    "action": "Extract selected pages"
  },
  "document": {
    "title": "Check a Word document before sending",
    "example": "Put a short label immediately before a page break and another immediately after it. Export the document and compare those labels, the widest table and the final line on each page. If layout shifts, use the original editor’s PDF export for the final copy.",
    "article": "convert-word-to-pdf-online",
    "read": "Run the layout test",
    "tool": "docx-to-pdf",
    "action": "Convert DOCX to PDF"
  },
  "text": {
    "title": "Check a CSV import before processing a full file",
    "example": "Try a row with the identifier 00123, a quoted item such as “Tea, green” and an empty quantity. After conversion, check that the five-digit identifier is intact, the comma stays inside the item and the blank field has not become zero.",
    "article": "spreadsheet-round-trip",
    "read": "Check a spreadsheet round trip",
    "tool": "csv-to-json",
    "action": "Test CSV to JSON"
  }
};

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) return {};

  const categoryTools = tools.filter((tool) => tool.category === category.slug);
  return buildPageMetadata({
    title: `${category.name} — Free Online Converters`,
    description: category.longDescription || category.description,
    path: `/categories/${category.slug}`,
    keywords: [
      category.name.toLowerCase(),
      ...categoryTools.slice(0, 8).map((tool) => tool.name.toLowerCase()),
      "toolpin",
      "free online tools",
    ],
  });
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();

  const categoryTools = tools.filter((tool) => tool.category === category.slug);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Categories", path: "/categories" },
    { name: category.name, path: `/categories/${category.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Section>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/categories">Categories</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{category.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <h1 className="mt-8 font-heading text-4xl font-semibold">{category.name}</h1>
        <p className="mt-4 max-w-3xl leading-8 text-muted-foreground">{category.longDescription}</p>
        <p className="mt-3 text-sm text-muted-foreground">
          {categoryTools.length} free tools on {siteConfig.name}. Most process files in your browser — no
          account, no watermark.
        </p>

        {workflows[category.slug] && (
          <aside className="mt-6 rounded-2xl border border-gold/20 bg-background/60 p-5">
            <h2 className="font-heading text-xl font-semibold">{workflows[category.slug].title}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-muted-foreground">{workflows[category.slug].example}</p>
            <div className="mt-3 flex flex-wrap gap-4 text-sm font-medium underline underline-offset-4">
              <Link href={"/tools/" + workflows[category.slug].tool}>{workflows[category.slug].action}</Link>
              <Link href={"/blog/" + workflows[category.slug].article}>{workflows[category.slug].read}</Link>
            </div>
          </aside>
        )}

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categoryTools.map((tool, index) => (
            <div key={tool.slug} className="contents">
              <ToolCard tool={tool} />
              {index === 5 ? (
                <div className="sm:col-span-2 lg:col-span-3">
                  <AdSlot slot={ADSENSE_SLOTS.inFeed} format="fluid" />
                </div>
              ) : null}
            </div>
          ))}
        </div>

        <p className="mt-10">
          <Link href="/tools" className="inline-flex items-center gap-2 text-sm font-medium text-gold">
            Browse all {tools.length} tools <ArrowRight className="size-4" />
          </Link>
        </p>
      </Section>
    </>
  );
}
