"use client";

import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import type { ToolDefinition } from "@toolkit-pro/shared-types";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { processTool } from "@/lib/processing/router";
import { DownloadCard, type ToolResult } from "./download-card";
import { ProcessingStatus, type ToolStatus } from "./processing-status";

const samples: Record<string,string> = {
  "csv-to-json": "store,item,qty\n00123,\"Tea, green\",0\n00456,\"12\"\" tray\",7\n00789,Café,",
  "json-to-csv": "[{\"store\":\"00123\",\"item\":\"Tea, green\",\"qty\":\"0\"},{\"store\":\"00456\",\"item\":\"12\\\" tray\",\"qty\":\"7\"},{\"store\":\"00789\",\"item\":\"Café\",\"qty\":\"\"}]",
  "json-formatter": "{\"order\":{\"items\":[{\"qty\":2}]}}",
  "json-minify": "{ \"label\": \"New Delhi\", \"count\": 2 }",
  "base64-encode": "ToolPin",
  "base64-decode": "VG9vbFBpbg==",
  "url-encode": "tea & coffee",
  "url-decode": "summer%20sale%2Fblue",
  "word-counter": "I build web tools",
  "case-converter": "API guide for iOS",
  "markdown-to-html": "## Changes\n\n- Fixed search",
  "html-to-text": "<p>Read the <a href=\"/guide\">guide</a> today.</p>",
  "qr-code-generator": "https://www.toolpin.online/",
  "md5-hash": "Sample note",
  "sha256-hash": "Sample note"
};

export function TextTool({ tool }: { tool: ToolDefinition }) {
  const [text, setText] = useState("");
  const [status, setStatus] = useState<ToolStatus>("idle");
  const [result, setResult] = useState<ToolResult | null>(null);
  const [busy, setBusy] = useState(false);

  const [preview,setPreview] = useState("");
  const [problem,setProblem] = useState("");
  const [mode,setMode] = useState("upper");
  const sample = samples[tool.slug];
  useEffect(() => () => {
    if (result?.isLocal && result.downloadUrl.startsWith("blob:")) URL.revokeObjectURL(result.downloadUrl);
  }, [result]);
  function change(value: string) {
    setText(value);
    setResult(null);
    setPreview("");
    setProblem("");
    setStatus("idle");
  }

  async function process() {
    if (!text.trim()) return toast.error("Enter text to process.");
    setBusy(true); setProblem(""); setPreview("");
    setStatus("processing");
    setResult(null);
    try {
      const output = (await processTool({ tool, options: { text, case: mode } })) as ToolResult;
      if (output.isLocal && output.downloadUrl.startsWith("blob:") && tool.slug !== "qr-code-generator") {
        try {
          const data = await (await fetch(output.downloadUrl)).blob();
          setPreview(await data.slice(0,48004).text());
        } catch { /* The original download remains available. */ }
      }
      setResult(output);
      setStatus("completed");
      toast.success("Conversion complete.");
    } catch (error) {
      setStatus("failed"); setProblem(error instanceof Error ? error.message : "Check the input and try again.");
      toast.error(error instanceof Error ? error.message : "Conversion failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="min-w-0 space-y-4 rounded-lg border bg-card p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label htmlFor="text-input">Input</Label>
          {sample && !text && <button type="button" className="text-sm font-semibold text-primary underline" disabled={busy} onClick={()=>change(sample)}>Try sample data</button>}
          {sample && text===sample && <button type="button" disabled={busy} onClick={()=>change("")}>Clear sample</button>}
        </div>
        {tool.slug === "case-converter" && <label className="block text-sm font-semibold">Letter case
          <select className="ml-3 rounded-lg border bg-background p-2" disabled={busy} value={mode} onChange={e=>{setMode(e.target.value);change(text)}}>
            <option value="upper">UPPERCASE</option><option value="lower">lowercase</option>
            <option value="title">Title Case</option><option value="sentence">Sentence case</option>
          </select>
        </label>}
        {!text && ["csv-to-json","json-to-csv","json-formatter","json-minify"].includes(tool.slug) &&
          <label className="block text-sm">Or choose a local {tool.slug === "csv-to-json" ? "CSV" : "JSON"} file (up to 2 MB)
            <input className="mt-2 block w-full text-sm" type="file" disabled={busy}
              accept={tool.slug === "csv-to-json" ? ".csv,text/csv" : ".json,application/json"}
              onChange={async e=>{
                const file=e.target.files?.[0];
                e.target.value="";
                if(!file)return;
                if(file.size>2000000){setProblem("Choose a file under 2 MB or paste a smaller excerpt.");return;}
                setBusy(true);
                try{const value=await file.text();if(!value.trim())throw Error();change(value)}
                catch{setProblem("Choose a non-empty UTF-8 text file.")}
                finally{setBusy(false)}
              }} />
          </label>}
        <Textarea
          id="text-input"
          value={text}
          disabled={busy} onChange={(e) => change(e.target.value)}
          placeholder="Paste your text, JSON, CSV, or data here…"
          className={
            tool.slug === "html-to-text"
              ? "h-[280px] max-h-[280px] field-sizing-fixed resize-none overflow-y-auto font-mono text-sm"
              : "min-h-[280px] font-mono text-sm"
          }
        />
        <Button onClick={process} disabled={busy} className="w-full sm:w-auto">
          {busy ? <Loader2 className="size-4 animate-spin" /> : null}
          Process
        </Button>
        {problem && <p role="alert">{problem}</p>}
        {result && preview && (
          <div className="mt-4 rounded-xl border bg-muted p-4">
            <div className="flex items-center justify-between gap-3">
              <strong>Result{preview.length > 12000 ? " (first 12,000 characters)" : ""}</strong>
              {preview.length <= 12000 && <button type="button" className="text-sm font-semibold underline" onClick={async () => {
                try { await navigator.clipboard.writeText(preview); toast.success("Copied result."); }
                catch { toast.error("Select the result and copy it manually."); }
              }}>Copy result</button>}
            </div>
            <pre className="mt-3 max-h-80 overflow-auto whitespace-pre-wrap break-all text-sm">{preview.slice(0,12000)}</pre>
          </div>
        )}
        {result && tool.slug === "qr-code-generator" && result.isLocal && (
          <img src={result.downloadUrl} alt="Generated QR code" width={220} height={220} className="mt-4 bg-white" />
        )}

      </div>
      <div className="space-y-4">
        <ProcessingStatus status={status} />
        {result ? <DownloadCard result={result} /> : null}
      </div>
    </div>
  );
}
