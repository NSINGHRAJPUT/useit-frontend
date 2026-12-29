import { allTools } from "@toolkit-pro/shared-utils";
import { getPublicApiUrl, getPublicContactEmail, getPublicSiteUrl } from "@/lib/public-env";

export const siteConfig = {
  name: "ToolPin",
  get url() {
    return getPublicSiteUrl();
  },
  get apiUrl() {
    return getPublicApiUrl();
  },
  get contactEmail() {
    return getPublicContactEmail();
  },
  description:
    "Free online image, PDF, document, and text tools. Convert, compress, merge, and format files in your browser on toolpin.online — no watermark, no signup.",
};

export const tools = allTools;

/** High-traffic tools linked from the footer for crawl depth. */
export const popularToolSlugs = [
  "jpg-to-webp",
  "png-to-jpg",
  "compress-jpg",
  "merge-pdf",
  "split-pdf",
  "docx-to-pdf",
  "json-formatter",
  "qr-code-generator",
] as const;

export const categories = [
  {
    name: "Image Tools",
    slug: "image",
    status: "live",
    description:
      "Convert JPG, PNG, WebP, GIF, AVIF, TIFF, and BMP, then compress, resize, crop, rotate, flip, or strip EXIF — all in the browser.",
    longDescription:
      "ToolPin image tools help you prepare photos and graphics for the web, print, WhatsApp, and email. Most conversions run locally so originals never leave your device. Use them to switch formats, shrink file size for faster pages, or remove camera metadata before you share a picture.",
  },
  {
    name: "PDF Tools",
    slug: "pdf",
    status: "live",
    description:
      "Merge, split, compress, rotate, extract, or delete PDF pages, turn pages into images, or build a PDF from photos.",
    longDescription:
      "The PDF suite covers everyday document chores without installing Adobe Acrobat. Combine scanned pages, pull a chapter out of a large file, compress a bulky report for email, or export pages as JPG/PNG. Processing stays in your browser except where noted on a specific tool.",
  },
  {
    name: "Document Tools",
    slug: "document",
    status: "live",
    description:
      "Convert Word, Excel, PowerPoint, Markdown, RTF, and ODT files, plus CSV and plain-text extraction.",
    longDescription:
      "PPTX, ODT and RTF to PDF require an upload. DOCX to PDF and XLSX to PDF run locally. Spreadsheet and text extractions (XLSX ↔ CSV, DOCX to text) stay on your device. Use these tools when you need a shareable PDF or editable data without installing Microsoft Office or LibreOffice.",
  },
  {
    name: "Text & Data Tools",
    slug: "text",
    status: "live",
    description:
      "Format JSON, convert CSV, encode Base64 and URLs, hash text, generate QR codes, and count words.",
    longDescription:
      "Developer and writing utilities run entirely in the browser. Pretty-print or minify JSON, turn tables into JSON, generate checksums, build a QR code for a link, or check essay length. Nothing you paste is stored on ToolPin servers.",
  },
];

export const faqs = [
  [
    "Are my files uploaded to a server?",
    "Only PPTX to PDF, RTF to PDF and ODT to PDF send files to the conversion server. The other tools run on your device. Check the processing label above each workspace before choosing a file.",
  ],
  [
    "Is ToolPin free to use?",
    "Yes. Every tool on toolpin.online is free, with no account, watermark, or daily conversion cap for browser-based tools. Check the individual tool for its file limits.",
  ],
  [
    "Which file types are supported?",
    "Images (JPG, PNG, WebP, GIF, AVIF, TIFF, BMP), PDFs, Office documents (DOCX, PPTX, XLSX, ODT, RTF), Markdown, CSV, and text/data utilities such as JSON, Base64, and QR codes.",
  ],
  [
    "How does PDF processing work?",
    "PDF merge, split, compress, rotate, page extract/delete, and PDF-to-image tools run locally in your browser with modern web APIs. Results download instantly with no upload required.",
  ],
  [
    "Do I need to create an account?",
    "No. Open a tool, drop a file or paste text, and download the result. We do not require signup to convert, compress, or format files.",
  ],
  [
    "What are the file size limits?",
    "Limits vary by tool and available device memory. Background Remover accepts up to 20 MB and 24 megapixels, with each side limited to 8192 pixels. Check the limits shown before selecting files.",
  ],
  [
    "Does ToolPin show ads?",
    "ToolPin may show ads through Google AdSense. Ads use cookies as described in our Privacy Policy and Cookie Policy. You can control advertising cookies in your browser settings.",
  ],
  [
    "Is there a watermark on converted files?",
    "No. ToolPin never stamps a watermark on images, PDFs, or documents you process.",
  ],
];
