import type { ToolDefinition } from "@toolkit-pro/shared-types";
import { tools } from "@/constants/site";
import { ToolCard } from "./tool-card";

// Related workflows, ordered so adjacent tools are useful next steps.
const workflows = [
  { guide: "jpg-vs-png-vs-webp", label: "Choose a format for photos and graphics", slugs: "jpg-to-png png-to-jpg jpg-to-webp webp-to-jpg png-to-webp webp-to-png".split(" ") },
  { guide: "compress-images-for-web", label: "Compare file size and quality for the web", slugs: "webp-to-avif avif-to-webp png-to-avif compress-webp jpg-to-tiff tiff-to-jpg bmp-to-png compress-jpg compress-png".split(" ") },
  { guide: "", label: "", slugs: "gif-to-jpg jpg-to-gif gif-to-png png-to-gif compress-gif".split(" ") },
  { guide: "photo-upload-limits", label: "Meet photo dimensions and upload limits", slugs: "crop-image resize-image rotate-image flip-image".split(" ") },
  { guide: "cutout-edge-test", label: "Inspect cutout edges before exporting", slugs: "remove-background crop-image compress-png resize-image".split(" ") },
  { guide: "remove-exif-before-sharing", label: "Check photo metadata before sharing", slugs: "strip-metadata rotate-image compress-jpg resize-image".split(" ") },
  { guide: "how-to-merge-and-split-pdfs", label: "Combine files or split a PDF into sections", slugs: "merge-pdf split-pdf compress-pdf extract-pages-pdf".split(" ") },
  { guide: "pdf-page-manifest", label: "Verify page order and check for missing pages", slugs: "delete-pages-pdf rotate-pdf extract-pages-pdf merge-pdf".split(" ") },
  { guide: "pdf-to-jpg-or-png", label: "Compare PDF page exports for photos and text", slugs: "pdf-to-jpg pdf-to-png images-to-pdf compress-pdf".split(" ") },
  { guide: "convert-word-to-pdf-online", label: "Check document layout after PDF export", slugs: "docx-to-pdf pdf-to-docx docx-to-text pdf-to-text odt-to-pdf rtf-to-pdf text-to-pdf pptx-to-pdf".split(" ") },
  { guide: "spreadsheet-round-trip", label: "Preserve identifiers and blank cells across formats", slugs: "xlsx-to-csv csv-to-xlsx xlsx-to-pdf csv-to-json json-to-csv".split(" ") },
  { guide: "json-formatter-and-minify", label: "Choose readable or compact JSON", slugs: "json-formatter json-minify json-to-csv csv-to-json".split(" ") },
  { guide: "generate-qr-codes-for-links", label: "Test a link before printing a QR code", slugs: "qr-code-generator url-encode url-decode base64-encode base64-decode".split(" ") },
  { guide: "", label: "", slugs: "md5-hash sha256-hash base64-encode base64-decode".split(" ") },
  { guide: "", label: "", slugs: "markdown-to-html html-to-text text-to-html html-to-pdf md-to-pdf html-to-image".split(" ") },
  { guide: "", label: "", slugs: "word-counter case-converter html-to-text docx-to-text".split(" ") },
];

export function RelatedTools({ tool }: { tool: ToolDefinition }) {
  const matches = workflows.filter(group => group.slugs.includes(tool.slug));
  const candidates = new Set<string>();
  for (const { slugs } of matches) {
    const i = slugs.indexOf(tool.slug);
    candidates.add(slugs[(i + 1) % slugs.length]);
    candidates.add(slugs[(i + slugs.length - 1) % slugs.length]);
  }
  const reverse = tool.slug.split("-to-").reverse().join("-to-");
  const ordered = [reverse, ...candidates, ...matches.flatMap(group => group.slugs),
    ...tools.filter(item => item.category === tool.category).map(item => item.slug)];
  const related = Array.from(new Set(ordered))
    .filter(slug => slug !== tool.slug)
    .flatMap(slug => tools.filter(item => item.slug === slug)).slice(0, 3);
  const guides = matches.filter(group => group.guide);
  return (
    <section>
      <h2 className="text-2xl font-semibold">Related tools</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">{related.map((item) => <ToolCard key={item.slug} tool={item} />)}</div>
      {guides.length > 0 && (
        <nav aria-label="Practical guides" className="mt-6 rounded-2xl border border-current/15 p-5">
          <h3 className="font-semibold">Practical guides</h3>
          {guides.map(({ guide, label }) => (
            <a key={guide} href={"/blog/" + guide} className="mt-2 block text-sm underline underline-offset-4">{label}</a>
          ))}
        </nav>
      )}
    </section>
  );
}
