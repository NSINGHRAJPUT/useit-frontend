import { md5 } from "js-md5";
import { marked } from "marked";
import QRCode from "qrcode";
import type { ProcessInput, ProcessOutput } from "../types";

function textOutput(fileName: string, content: string, mimeType = "text/plain"): ProcessOutput {
  const blob = new Blob([content], { type: mimeType });
  return {
    blob,
    fileName,
    mimeType,
    inputSize: new TextEncoder().encode(content).length,
    outputSize: blob.size,
  };
}

async function md5Hash(text: string): Promise<string> {
  return md5(text);
}

function parseRows(source: string): string[][] {
  const input = source.replace(/^\uFEFF/, "");
  const rows: string[][] = [];
  let row: string[] = [], field = "", quoted = false, closed = false;
  const finish = () => { row.push(field); field = ""; closed = false; };
  for (let i = 0; i < input.length; i++) {
    const c = input[i]!;
    if (quoted) {
      if (c !== '"') field += c;
      else if (input[i + 1] === '"') { field += '"'; i++; }
      else { quoted = false; closed = true; }
    } else if (c === ",") finish();
    else if (c === "\r" || c === "\n") {
      if (row.length || field || closed) { finish(); rows.push(row); row = []; }
      if (c === "\r" && input[i + 1] === "\n") i++;
    } else if (closed) throw new Error("Unexpected text after a closing quote in record " + (rows.length + 1));
    else if (c === '"') {
      if (field) throw new Error("Unexpected quote in record " + (rows.length + 1));
      quoted = true;
    } else field += c;
  }
  if (quoted) throw new Error("Missing closing quote in record " + (rows.length + 1));
  if (row.length || field || closed) { finish(); rows.push(row); }
  return rows;
}

function csvCell(value: unknown): string {
  const raw = value == null ? "" : typeof value === "object" ? JSON.stringify(value) : String(value);
  return /[",\r\n]|^\s|\s$/.test(raw) ? '"' + raw.replace(/"/g, '""') + '"' : raw;
}

export async function processTextTool(input: ProcessInput): Promise<ProcessOutput> {
  const text = input.options.text ?? "";
  if (!text.trim()) throw new Error("Enter text to process.");
  const slug = input.tool.slug;
  const inputSize = new TextEncoder().encode(text).length;

  if (slug === "json-formatter") {
    const parsed = JSON.parse(text);
    const out = JSON.stringify(parsed, null, 2);
    return { ...textOutput("formatted.json", out, "application/json"), inputSize };
  }
  if (slug === "json-minify") {
    const parsed = JSON.parse(text);
    const out = JSON.stringify(parsed);
    return { ...textOutput("minified.json", out, "application/json"), inputSize };
  }
  if (slug === "json-to-csv") {
    const rows = JSON.parse(text);
    if (!Array.isArray(rows) || !rows.length || rows.some(r => !r || typeof r !== "object" || Array.isArray(r))) {
      throw new Error("Enter a non-empty JSON array of objects.");
    }
    const keys = Array.from(new Set(rows.flatMap(r => Object.keys(r))));
    if (!keys.length || keys.some(k => !k.trim())) throw new Error("Use non-empty column names.");
    const csv = [keys.map(csvCell).join(","), ...rows.map(r => keys.map(k => csvCell(Object.prototype.hasOwnProperty.call(r,k) ? r[k] : "")).join(","))].join("\r\n");
    return { ...textOutput("output.csv", csv, "text/csv"), inputSize };
  }
  if (slug === "csv-to-json") {
    const rows = parseRows(text);
    const headers = rows.shift() ?? [];
    if (!headers.length || headers.some(h => !h.trim()) || new Set(headers).size !== headers.length)
      throw new Error("Give every CSV column a distinct, non-empty heading.");
    const data = rows.map((row,index) => {
      if (row.length !== headers.length) throw new Error("Record " + (index+2) + " contains " + row.length + " fields. Expected " + headers.length + ".");
      return Object.fromEntries(headers.map((key,i) => [key,row[i]]));
    });
    return { ...textOutput("output.json", JSON.stringify(data,null,2), "application/json"), inputSize };
  }
  if (slug === "base64-encode") {
    const out = btoa(unescape(encodeURIComponent(text)));
    return { ...textOutput("encoded.txt", out), inputSize };
  }
  if (slug === "base64-decode") {
    const out = decodeURIComponent(escape(atob(text)));
    return { ...textOutput("decoded.txt", out), inputSize };
  }
  if (slug === "url-encode") return { ...textOutput("encoded.txt", encodeURIComponent(text)), inputSize };
  if (slug === "url-decode") return { ...textOutput("decoded.txt", decodeURIComponent(text)), inputSize };
  if (slug === "md5-hash") return { ...textOutput("hash.txt", await md5Hash(text)), inputSize };
  if (slug === "sha256-hash") {
    const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    const out = Array.from(new Uint8Array(hash))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
    return { ...textOutput("hash.txt", out), inputSize };
  }
  if (slug === "qr-code-generator") {
    const dataUrl = await QRCode.toDataURL(text, { width: 512, margin: 2 });
    const res = await fetch(dataUrl);
    const blob = await res.blob();
    return { blob, fileName: "qrcode.png", mimeType: "image/png", inputSize, outputSize: blob.size };
  }
  if (slug === "word-counter") {
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    const out = `Words: ${words}\nCharacters: ${text.length}\nLines: ${text.split("\n").length}`;
    return { ...textOutput("word-count.txt", out), inputSize };
  }
  if (slug === "case-converter") {
    const mode = String(input.options.case ?? "upper");
    const converted =
      mode === "lower"
        ? text.toLowerCase()
        : mode === "title"
          ? text.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
          : mode === "sentence"
            ? text.charAt(0).toUpperCase() + text.slice(1).toLowerCase()
            : text.toUpperCase();
    return { ...textOutput("converted.txt", converted), inputSize };
  }
  if (slug === "markdown-to-html") {
    const html = marked.parse(text, { async: false }) as string;
    const out = `<!DOCTYPE html><html><body>${html}</body></html>`;
    return { ...textOutput("output.html", out, "text/html"), inputSize };
  }
  if (slug === "html-to-text") {
    const stripped = text.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    return { ...textOutput("output.txt", stripped), inputSize };
  }

  throw new Error(`Text tool "${slug}" is not implemented.`);
}
