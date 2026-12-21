import type { ToolDefinition } from "@toolkit-pro/shared-types";
import { BlogContent } from "@/components/blog/blog-content";

export function ToolGuide({ tool }: { tool: ToolDefinition }) {
  if (!tool.longDescription) return null;

  return (
    <section>
      <h2 className="font-heading text-2xl font-semibold">About this {tool.name} tool</h2>
      <div className="mt-4">
        <BlogContent content={tool.longDescription} />
      </div>
    </section>
  );
}

const fieldNotes: Record<string, [string, string, string]> = {
  "jpg-to-png": [
    "Prepare a photo for annotation",
    "Open a JPEG with a thin line of text and convert it to PNG. Draw the annotation on a copy of that PNG in your editor and save again.",
    "Compare the original letters at 200%. Existing JPEG blocks stay visible. The benefit comes from avoiding another lossy save during editing."
  ],
  "png-to-jpg": [
    "Place a transparent logo on a white invoice",
    "Try a mark with a white outline and transparent corners. Export a JPEG and put it on the invoice before sending it.",
    "Inspect all four corners. JPEG cannot preserve transparency. If a rectangle appears, flatten the logo against the exact paper colour first or keep the PNG."
  ],
  "jpg-to-webp": [
    "Decide whether to replace a product JPEG",
    "Convert the same 1200 px product shot once. Compare both versions at listing size and zoom in on the smallest price label.",
    "A 240 KB original and 180 KB candidate would save 25%. Keep the JPEG if the label blurs or the new file weighs more."
  ],
  "png-to-webp": [
    "Test a transparent navigation icon",
    "Convert a PNG with curved edges. View the WebP against both a pale page and a dark navigation bar.",
    "A light fringe on just the dark bar often comes from the original edge pixels. Check the source on that bar before changing quality."
  ],
  "webp-to-jpg": [
    "Make a marketplace upload compatible",
    "Start with a WebP photo rejected by a JPG-only form. Export it, reopen it and compare the longest edge with the form specification.",
    "If the form still refuses it, check bytes and dimensions separately. Renaming the extension does not convert the file."
  ],
  "webp-to-png": [
    "Move a sticker into a slide deck",
    "Convert a WebP sticker to PNG. Place it across a coloured shape on the slide so half the sticker sits on each colour.",
    "A continuous background through both corners confirms transparency survived. An opaque source needs a cutout first."
  ],
  "jpg-to-gif": [
    "Check a photo against a legacy GIF requirement",
    "Try a portrait with a softly shaded wall. Convert it and compare the wall and cheeks at actual size.",
    "A GIF frame is limited to 256 palette entries. Visible bands are a reason to use JPEG if the receiver accepts it. A single photo will not become an animation."
  ],
  "gif-to-jpg": [
    "Make a still from a moving badge",
    "Convert a looping badge and compare the exported JPEG with the moment that carries the message.",
    "JPEG contains one still. If it shows the opening frame without the offer, capture the intended moment first."
  ],
  "png-to-gif": [
    "Export a simple two-colour badge",
    "Try a flat PNG badge with a fine shadow. Compare the exported GIF on the destination background.",
    "GIF transparency is on or off. If shadow pixels become a rough halo, remove the shadow or retain the PNG."
  ],
  "gif-to-png": [
    "Recover a diagram from an old GIF",
    "Convert a static flowchart and inspect small arrows in the PNG before importing it into a document.",
    "PNG keeps the decoded pixels. It cannot reconstruct colours discarded by the GIF palette. Check moving diagrams for missing stages."
  ],
  "webp-to-avif": [
    "Compare two modern photo formats",
    "Convert a WebP scene with sky and trees into AVIF. Check the output in the browser your readers actually use.",
    "Watch for sky bands and smeared foliage. If the original camera file is available, encode both candidates from that master for a fairer comparison."
  ],
  "avif-to-webp": [
    "Prepare an AVIF for a content editor",
    "Export a WebP from the AVIF and insert it in a draft post. Open both thumbnail and full-size views.",
    "A working preview alone is insufficient if the editor also generates thumbnails. Inspect gradients after the second encode."
  ],
  "jpg-to-tiff": [
    "Deliver a JPEG scan to a TIFF workflow",
    "Convert the scan and compare its pixel dimensions with the original. Ask the recipient whether they need a particular colour mode or bit depth.",
    "A larger TIFF is not evidence of more detail. If the archive requires a lossless scan, return to the scanner output."
  ],
  "tiff-to-jpg": [
    "Send a proof of a scanned document",
    "Try a TIFF with pencil notes near the edge. Compare those notes and page count after creating the JPEG.",
    "One JPEG represents one image. Confirm every required TIFF page is accounted for before sending a proof."
  ],
  "bmp-to-png": [
    "Archive a legacy screenshot",
    "Convert an old BMP with a one-pixel grid to PNG. View the grid at 100% in both files.",
    "Check that the line spacing and dimensions agree. A smaller PNG can preserve sharp edges without resizing."
  ],
  "png-to-avif": [
    "Evaluate an AVIF hero graphic",
    "Use a PNG banner combining a photograph, small type and a transparent corner. Inspect it at phone width after conversion.",
    "Compare the lettering and corner against the original. Keep text as actual page text where possible so it stays sharp when scaled."
  ],
  "compress-jpg": [
    "Meet a 200 KB upload limit",
    "Start with the original photo. If a 3000 px image only needs a 900 px long edge, resize first. Compress the resized copy, then check its byte count.",
    "For a strict decimal limit aim below 200000 bytes. If faces become waxy, restart from the resized master rather than compressing yesterday’s export."
  ],
  "compress-png": [
    "Shrink a screenshot without losing punctuation",
    "Use an editor screenshot containing braces, commas and coloured warnings. Compress it and view it at 100%.",
    "Check the smallest warning and the transparent corners. Already optimised PNGs can grow. Keep the smaller acceptable file."
  ],
  "compress-webp": [
    "Reduce a gallery’s total weight",
    "Test one detailed photograph and one smooth one before processing a gallery. Compare sizes and inspect textured areas.",
    "Saving 35 KB on each of 12 images would remove 420 KB. Do not assume one smooth sample predicts savings on every image."
  ],
  "compress-gif": [
    "Check a compressed looping tutorial",
    "Use a short recording of a menu opening. Watch the source and output through two full loops.",
    "Compare frame timing, cursor visibility and the last frame. If motion disappears, retain the original and shorten the source recording instead."
  ],
  "remove-background": [
    "Cut out a pale subject on a dark background",
    "Choose one well-lit subject and leave edge refinement enabled. Drag the comparison slider across hair or fur. Try white and deep blue backgrounds to expose any fringe.",
    "If fine strands vanish, choose the same original again with refinement off. Select Transparent before downloading a reusable PNG. Check that the corners reveal the colour of the destination slide."
  ],
  "resize-image": [
    "Resize a landscape photo for a newsletter",
    "For a 4032 × 3024 original, set the width to 1200 and keep proportions. The matching height is 900.",
    "A 1200 × 628 slot has a different shape. Crop to the target ratio first to avoid stretching faces."
  ],
  "crop-image": [
    "Make a square avatar from a portrait",
    "For a 1200 × 1600 portrait, frame a 1200 px square. Move the crop upward if a centred square cuts into the hair.",
    "A centred crop removes 200 px at each end. Preview a circular mask too, because the square corners disappear in many profiles."
  ],
  "rotate-image": [
    "Straighten a sideways receipt",
    "Rotate a copy by a quarter turn, then reopen the exported file outside the original camera app.",
    "A 1600 × 900 image should become 900 × 1600. If it appears sideways only in one viewer, check how that viewer interprets orientation metadata."
  ],
  "flip-image": [
    "Correct a mirrored sign",
    "Look for a familiar word or number in the photo. Flip horizontally once and read that word again.",
    "A vertical flip turns top into bottom. If the letters are upright but backwards, use the horizontal direction."
  ],
  "strip-metadata": [
    "Check a photo before sharing it",
    "Work on a copy. Note whether the file details show a camera model or location. Strip metadata and inspect the new file with the same viewer.",
    "Check the pixels separately for house numbers, badges and reflections. Metadata removal cannot hide information visible in the picture."
  ],
  "merge-pdf": [
    "Assemble a seven-page application",
    "Put a one-page cover first, a two-page CV second and four certificate pages last. Drag the files into that order before merging.",
    "Open pages 1, 2, 4 and 7. The first certificate belongs on page 4. If the result has eight pages, inspect the individual files for a blank reverse."
  ],
  "split-pdf": [
    "Separate two invoices in one scan",
    "Suppose invoice A occupies pages 1–3 and invoice B occupies pages 4–5. Use those ranges to make separate outputs.",
    "Open each last page and check the total. Printed invoice numbers can differ from the viewer’s page numbers."
  ],
  "compress-pdf": [
    "Reduce a scan-heavy report",
    "Start with a duplicate. Note the original size and locate a page with small footnotes and a signature. Compress once.",
    "Zoom in on both details and search for a known word. If the PDF is already mostly text, resizing the embedded photos in the source may save more."
  ],
  "rotate-pdf": [
    "Fix a sideways appendix",
    "Note the viewer page number of the sideways chart. Apply a quarter turn to that page and leave neighbouring portrait pages alone.",
    "Check the page before and after it in print preview. Rotating the viewer alone may leave the saved document unchanged."
  ],
  "delete-pages-pdf": [
    "Remove blank reverse pages",
    "In a six-page scan with blank backs on 2, 4 and 6, check each back for stamps before removing those three pages together.",
    "The three surviving pages should match the original 1, 3 and 5. Deleting a page does not redact material on any retained page."
  ],
  "extract-pages-pdf": [
    "Share a chapter without the whole book",
    "If the first printed page comes after two cover sheets, printed pages 5–7 may be viewer pages 7–9. Confirm the first heading first.",
    "Export the three viewer pages. Check the heading and final paragraph so the extract does not end halfway through a table."
  ],
  "pdf-to-jpg": [
    "Make a photo-rich page preview",
    "Extract a single portfolio page and render it as JPEG. Compare a photograph and the smallest caption in the output.",
    "If the caption shows blocks, try PNG. Send the PDF alongside the preview when the recipient needs links or selectable text."
  ],
  "pdf-to-png": [
    "Export a diagram for a presentation",
    "Choose the page containing a line diagram. Convert to PNG and insert at the intended slide width.",
    "Read the smallest axis labels at slideshow size. A lossless image can still look soft when stretched beyond its pixel dimensions."
  ],
  "images-to-pdf": [
    "Turn phone scans into one attachment",
    "Rename three photos 01-front, 02-inside and 03-back. Check their orientation and arrange them in that order before exporting.",
    "Open the PDF at fit-to-page size. If a page looks tiny, crop the desk and margins out of its source photo first."
  ],
  "pdf-to-text": [
    "Check whether a report can be searched",
    "Try a page with a two-column paragraph and a table. Extract text and compare the first sentence of each column with the source.",
    "Interleaved columns need manual editing. If a scanned page produces nothing, it may need optical character recognition first."
  ],
  "docx-to-pdf": [
    "Freeze a two-page CV for submission",
    "Export the DOCX and check the first line on page two, the last bullet on page one and the contact line.",
    "A third page containing one word suggests font substitution or spacing changes. Correct the source and export again."
  ],
  "pptx-to-pdf": [
    "Make a static handout from a slide deck",
    "Use a non-confidential copy for server conversion. Check a slide where bullets appear one at a time and another containing a video.",
    "A static PDF cannot reproduce the animation. If objects overlap, create a separate slide for each state in the original deck."
  ],
  "xlsx-to-pdf": [
    "Check a budget before printing",
    "Use a sample sheet with a row label, twelve month columns and an annual total. Convert and inspect the right edge of each page.",
    "If the total sits on its own page, reduce the column count or set up a narrower print sheet in the source."
  ],
  "pdf-to-docx": [
    "Recover an editable letter",
    "Convert a short PDF with a heading and two paragraphs. Open the DOCX and insert a sentence halfway through the first paragraph.",
    "If words are split into separate lines or boxes, rebuild the paragraph before editing. Image-only originals may need OCR."
  ],
  "xlsx-to-csv": [
    "Export a mailing list for another app",
    "Make a copy containing just the target sheet. Include a sample postcode such as 00123 and a name containing a comma.",
    "Open the CSV in a text editor first. Check that 00123 survived and the comma belongs inside a quoted field. CSV cannot retain workbook tabs."
  ],
  "csv-to-xlsx": [
    "Convert a small sales table",
    "Try a CSV with item, quantity and amount columns. Include a row with a quoted comma in the item name.",
    "Check the resulting sheet has three columns and the quantity behaves as a number. Treat identifier columns separately to preserve leading zeros."
  ],
  "docx-to-text": [
    "Extract the wording of a letter",
    "Use a DOCX with a heading, numbered paragraphs and a footer. Compare the text output with the first and last paragraph.",
    "Check footnotes and headers manually. Plain text has no page layout, so a missing page number may not mean missing body text."
  ],
  "md-to-pdf": [
    "Print a project README",
    "Try a heading, a numbered setup list and a long code line. Export and inspect where the code line meets the right margin.",
    "Break long commands at safe points in a copy. Check indentation and page breaks before sharing the PDF."
  ],
  "rtf-to-pdf": [
    "Convert a legacy letter",
    "Use a non-sensitive RTF sample for server conversion. Include an accented name, a date and a tab-aligned amount.",
    "If the amount moves or a character changes, simplify tab stops and check the source encoding before converting the actual letter."
  ],
  "odt-to-pdf": [
    "Share an OpenDocument report",
    "Test server conversion with a non-confidential copy. Compare the contents page with the first heading after a page break.",
    "Check page references and any custom fonts. Export from the original office suite if exact pagination is essential."
  ],
  "html-to-pdf": [
    "Print a web invoice",
    "Use a self-contained HTML copy with sample data. Export and inspect the line items, total and last line in print preview.",
    "Select a word in the PDF. If totals split across pages, simplify the table layout before the next export."
  ],
  "text-to-pdf": [
    "Make a PDF from plain notes",
    "Paste a short agenda containing a blank line and one long web address. Export and inspect the right edge.",
    "If the address wraps awkwardly, place it on its own line. Check the final page for a single stranded heading."
  ],
  "html-to-image": [
    "Capture a shareable HTML card",
    "Use a small self-contained card with a heading and a solid background. Export as PNG for sharp lettering.",
    "Open it at the size readers will see. Remote fonts or images may fail to load, so check those before sharing. Links in a screenshot cannot be clicked."
  ],
  "json-formatter": [
    "Find a nested value",
    "Paste {\"order\":{\"items\":[{\"qty\":2}]}} and format it. Follow the indentation from order to items and then to qty.",
    "The square brackets mean items is an array. A trailing comma after the last object is invalid JSON."
  ],
  "json-minify": [
    "Keep meaningful spaces",
    "Minify { \"label\": \"New Delhi\", \"count\": 2 } and inspect the result.",
    "The expected output is {\"label\":\"New Delhi\",\"count\":2}. The space inside the city stays because it belongs to the value."
  ],
  "json-to-csv": [
    "Export a two-row inventory",
    "Try [{\"sku\":\"A1\",\"qty\":3},{\"sku\":\"B2\",\"qty\":0}]. Open the CSV and count the header and data rows.",
    "There should be two items and the second quantity should still be zero. Flatten nested objects before export if the receiver expects simple cells."
  ],
  "csv-to-json": [
    "Protect commas inside names",
    "Use the header name,city and a second line reading \"Singh, Neeraj\",Mohali. Convert the two lines together.",
    "The result should have two fields per record. If the name splits, check the quotes around the comma and inspect the header."
  ],
  "base64-encode": [
    "Encode a short label",
    "Enter ToolPin with no surrounding spaces or line break. Encode it and copy the result into Base64 Decode.",
    "The expected text is VG9vbFBpbg==. A trailing newline changes the result. Base64 is reversible, so keep private credentials out of examples."
  ],
  "base64-decode": [
    "Check the source of a pasted string",
    "Decode VG9vbFBpbg== as plain text. The result should read ToolPin with an uppercase T and P.",
    "If a copied data URL starts with a media type, separate the payload after the comma. A binary image will not read like ordinary text."
  ],
  "url-encode": [
    "Keep a search term in one parameter",
    "Encode only the value tea & coffee. Add the result after the equals sign in a search URL.",
    "Look for %26 in place of the ampersand. Encoding the entire URL would also change the separators the browser needs."
  ],
  "url-decode": [
    "Read a tracking label",
    "Paste summer%20sale%2Fblue. Decode once and compare the resulting slash with the source.",
    "The readable value is summer sale/blue. Keep the original encoded value if the slash must remain inside a single path segment."
  ],
  "md5-hash": [
    "Compare a legacy text export",
    "Enter a short line from a non-sensitive sample twice, first as written and then with a trailing space.",
    "The two checksums should differ. Match encoding and line endings when reproducing a legacy export. Use a modern alternative for new systems."
  ],
  "sha256-hash": [
    "Check two copies of a plain-text note",
    "Paste the same sample into the tool twice and compare the full outputs. Repeat with a line break at the end.",
    "A line break is part of the input. A text digest does not represent the bytes of the Word document from which you copied it."
  ],
  "qr-code-generator": [
    "Print a café menu code",
    "Generate a code for the final public menu address. Print a proof at the intended size with a clear white border.",
    "Scan with a second phone on mobile data. A menu that works only while signed into your account will fail for customers."
  ],
  "word-counter": [
    "Trim an application statement",
    "Count only the answer body first. Then include the heading and compare the difference with the form’s remaining allowance.",
    "The sentence I build web tools contains four words. Hyphens and links can be counted differently, so check the receiving form before submitting."
  ],
  "case-converter": [
    "Clean up a mixed-case heading",
    "Try the heading API guide for iOS. Apply the desired case to a copy and compare each product name.",
    "Restore API and iOS manually if the case rule changes them. Avoid applying a blanket conversion to source code or URLs."
  ],
  "markdown-to-html": [
    "Preview a short release note",
    "Start with ## Changes, a blank line and a line reading - Fixed search. Inspect the resulting HTML.",
    "Look for a level-two heading and a list item. A line beginning with a dash needs a space before the item text."
  ],
  "html-to-text": [
    "Recover readable link labels",
    "Try <p>Read the <a href=\"/guide\">guide</a> today.</p> and inspect the words around the link.",
    "The readable sentence should say Read the guide today. Copy the destination separately if you also need the link address."
  ],
  "text-to-html": [
    "Prepare a plain-text announcement",
    "Enter two paragraphs separated by a blank line and include the phrase Tea & Coffee. Convert and inspect the rendered spacing.",
    "Confirm the ampersand displays once and the second paragraph starts where intended. Plain text cannot supply emphasis or link destinations."
  ]
};

export function ToolHowTo({ tool }: { tool: ToolDefinition }) {
  const note = fieldNotes[tool.slug];
  const steps = tool.howToSteps ?? [];
  if (!note && !steps.length) return null;
  const reading = tool.slug === "remove-background" ? ["cutout-edge-test", "Compare cutouts on light and dark backgrounds"]
    : ["resize-image","crop-image","compress-jpg"].includes(tool.slug) ? ["photo-upload-limits","Prepare a photo for a strict upload limit"]
    : ["merge-pdf","extract-pages-pdf","delete-pages-pdf","split-pdf","rotate-pdf"].includes(tool.slug) ? ["pdf-page-manifest","Check an application packet before sending it"]
    : ["csv-to-json","json-to-csv","xlsx-to-csv","csv-to-xlsx"].includes(tool.slug) ? ["spreadsheet-round-trip","Run a spreadsheet round-trip test"]
    : null;
  return (
    <section>
      <h2 className="font-heading text-2xl font-semibold">How to use {tool.name}</h2>
      {steps.length > 0 && <ol className="mt-6 grid gap-3">
        {steps.map((step, index) => (
          <li key={step} className="flex gap-4 rounded-lg border bg-card p-4 shadow-sm">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">{index + 1}</span>
            <p className="text-sm leading-6 text-muted-foreground">{step}</p>
          </li>
        ))}
      </ol>}
      {note && <div className="mt-5 rounded-2xl border bg-card p-5 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">Worked example</p>
        <h3 className="mt-2 text-xl font-semibold">{note[0]}</h3>
        <p className="mt-3 leading-7 [overflow-wrap:anywhere]">{note[1]}</p>
        <h4 className="mt-5 font-semibold">Check your result</h4>
        <p className="mt-1 leading-7 [overflow-wrap:anywhere]">{note[2]}</p>
        {reading && <a className="mt-4 inline-block font-semibold text-primary underline underline-offset-4" href={"/blog/" + reading[0]}>{reading[1]}</a>}
      </div>}
    </section>
  );
}

export function ToolTips({ tool }: { tool: ToolDefinition }) {
  if (!tool.tips?.length) return null;

  return (
    <section>
      <h2 className="font-heading text-2xl font-semibold">Tips</h2>
      <ul className="mt-6 grid gap-3">
        {tool.tips.map((tip) => (
          <li key={tip} className="rounded-lg border bg-card px-5 py-4 text-sm leading-6 text-muted-foreground">
            {tip}
          </li>
        ))}
      </ul>
    </section>
  );
}
