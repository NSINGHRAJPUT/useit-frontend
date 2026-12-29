import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/layout/section";
import { categories, siteConfig, tools } from "@/constants/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About ToolPin",
  description:
    "ToolPin is a free online file-tools site on toolpin.online. Convert images, PDFs, and documents in your browser — no signup, no watermark.",
  path: "/about",
  keywords: ["about toolpin", "free file converter", "online pdf tools india"],
});

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About ToolPin",
    url: `${siteConfig.url}/about`,
    mainEntity: {
      "@type": "Organization",
      name: "ToolPin",
      url: siteConfig.url,
      email: siteConfig.contactEmail,
    },
  };

  return (
    <Section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="blog-content mx-auto max-w-3xl">
        <h1 className="font-heading text-4xl font-semibold">About ToolPin</h1>
        <p className="mt-6">
          ToolPin is a free collection of online file tools at{" "}
          <a href={siteConfig.url}>toolpin.online</a>. We built it so you can convert a photo, merge a PDF, or format JSON
          without installing desktop software or creating an account.
        </p>
        <h2>What we offer</h2>
        <p>
          The catalog has {tools.length} utilities across {categories.length} categories: image conversion and
          compression, PDF merge/split/compress, Office document export, and text/data helpers. Each tool has its own
          page with a working widget, a how-to, and a written guide.
        </p>
        <h2>Which files leave your device?</h2>
        <p>
          {tools.filter(t => t.processingLocation === "client").length} tools process the input in your browser.
          For example, DOCX to PDF reads the document locally, converts it to HTML and renders the result as PDF pages.
          This can move a table or change a page break. Compare the result with the source before sharing it.
        </p>
        <p>These conversions send your file to a server. Only select files you have permission to upload.</p>
        <ul>{tools.filter(t => t.processingLocation === "server").map(t => (
          <li key={t.slug}><Link href={"/tools/" + t.slug}>{t.name}</Link></li>
        ))}</ul>
        <h2>How to check a result</h2>
        <p>Each tool includes a worked example. For a quick check, choose Try sample data in
          {" "}<Link href="/tools/csv-to-json">CSV to JSON</Link>. The first store code should retain both leading zeros,
          and the comma inside the tea label should stay in one field. Our <Link href="/blog/spreadsheet-round-trip">round-trip exercise</Link> explains why these details matter.</p>
        <p>When reporting a problem, include the tool name, browser, file type and what you expected.
          Replace names and private data with invented values. Please do not email confidential originals.</p>
        <h2>Who we are</h2>
        <p>
          ToolPin is an independent product operated from India and published on the toolpin.online domain. We are not Adobe,
          Microsoft, or Google. We use Google AdSense to request advertising where available. Tools remain free even when no ad appears.
        </p>
        <h2>What we do not do</h2>
        <p>
          We do not sell your files. We do not add watermarks. We do not require a login to convert. We do not claim
          OCR, video editing, or AI generation — those features are not part of ToolPin today.
        </p>
        <p>
          Questions? Email{" "}
          <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a> or use the{" "}
          <Link href="/contact">contact form</Link>.
        </p>
      </article>
    </Section>
  );
}
