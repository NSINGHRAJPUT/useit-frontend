"use client";
import { useState, useRef, useEffect } from "react";
import { UploadCloud, Download, LoaderCircle } from "lucide-react";

export function BackgroundRemover() {
  const input = useRef<HTMLInputElement>(null),
    worker = useRef<Worker | null>(null);
  const urls = useRef<string[]>([]);
  const [original, setOriginal] = useState(""),
    [result, setResult] = useState(""),
    [status, setStatus] = useState(""),
    [error, setError] = useState("");
  const [split, setSplit] = useState(0),
    [color, setColor] = useState(""),
    [name, setName] = useState("");
  function release() {
    worker.current?.terminate();
    worker.current = null;
    urls.current.forEach((u) => URL.revokeObjectURL(u));
    urls.current = [];
  }
  useEffect(() => () => release(), []);
  function reset() {
    release();
    setOriginal("");
    setResult("");
    setStatus("");
    setError("");
    setColor("");
    setSplit(0);
  }
  const [refine, setRefine] = useState(true);
  function run(file?: File) {
    if (!file) return;
    reset();
    if (
      !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
      file.size > 20 * 1024 * 1024
    ) {
      setError("Choose a JPG, PNG or WebP up to 20 MB.");
      return;
    }
    setName(file.name.replace(/\.[^.]+$/, "") + "-cutout.png");
    const url = URL.createObjectURL(file);
    urls.current.push(url);
    setOriginal(url);
    setStatus("Preparing image…");
    const fail = (message: string) => {
      reset();
      setError(message);
    };
    try {
      const task = new Worker("/cutout-worker.js");
      worker.current = task;
      task.onerror = () =>
        fail("Could not start the image worker. Refresh and try again.");
      task.onmessage = ({ data }) => {
        if (worker.current !== task) return;
        if (typeof data === "string") {
          setStatus(data);
          return;
        }
        if (data.error) {
          fail(data.error);
          return;
        }
        task.terminate();
        worker.current = null;
        const output = URL.createObjectURL(data);
        urls.current.push(output);
        setResult(output);
        setStatus("");
      };
      task.postMessage({ file, refine });
    } catch {
      fail(
        "This browser cannot run the image worker. Try a current version of Chrome or Safari.",
      );
    }
  }
  async function download() {
    try {
      let href = result;
      if (color) {
        const image = new Image();
        image.src = result;
        await image.decode();
        const canvas = document.createElement("canvas");
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
        const ctx = canvas.getContext("2d")!;
        ctx.fillStyle = color;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(image, 0, 0);
        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve),
        );
        if (!blob) throw Error();
        href = URL.createObjectURL(blob);
        setTimeout(() => URL.revokeObjectURL(href), 60000);
      }
      const a = document.createElement("a");
      a.href = href;
      a.download = name;
      a.click();
    } catch {
      setError("Export failed. Try a smaller image or choose Transparent.");
    }
  }
  return (
    <section
      className="rounded-3xl border bg-card p-4 sm:p-7 text-center space-y-4"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        run(e.dataTransfer.files[0]);
      }}
    >
      <input
        hidden
        ref={input}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={(e) => {
          run(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
      {!original && (
        <label className="inline-flex items-center gap-2 cursor-pointer text-sm">
          <input
            type="checkbox"
            className="size-4 accent-emerald-600"
            checked={refine}
            onChange={(e) => setRefine(e.target.checked)}
          />
          Refine edges using original photo colours
        </label>
      )}
      {!original ? (
        <button
          className="w-full cursor-pointer rounded-2xl border-2 border-dashed border-emerald-400 bg-emerald-400/5 py-12 hover:bg-emerald-400/10"
          onClick={() => input.current?.click()}
        >
          <UploadCloud size={44} className="mx-auto mb-4 text-emerald-500" />
          <strong className="block text-xl">Drop a photo here</strong>
          <span className="block text-sm my-3">
            JPG, PNG or WebP · Up to 20 MB and 24 MP
          </span>
          <span className="inline-block bg-emerald-800 rounded-full px-6 py-3 text-white font-semibold">
            Choose image
          </span>
        </button>
      ) : (
        <>
          <div
            className="relative mx-auto overflow-hidden rounded-xl"
            style={{
              background:
                color ||
                "repeating-conic-gradient(#eee 0 25%,white 0 50%) 0 0/24px 24px",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={result || original}
              alt={
                result ? "Subject with background removed" : "Original photo"
              }
              className="w-full h-auto max-h-[52vh] object-contain"
            />
            {result && (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={original}
                  alt=""
                  className="absolute inset-0 w-full h-full object-contain"
                  style={{ clipPath: "inset(0 " + (100 - split) + "% 0 0)" }}
                />
                {split > 0 && split < 100 && (
                  <div
                    className="absolute inset-y-0 border-l-2 border-emerald-600"
                    style={{ left: split + "%" }}
                  />
                )}
              </>
            )}
          </div>
          {status && (
            <div role="status">
              <LoaderCircle className="inline animate-spin mr-2" />
              {status}
            </div>
          )}
          {result && (
            <>
              <label className="flex gap-3 items-center text-sm">
                Cutout
                <input
                  className="flex-1 min-w-0 accent-emerald-600"
                  type="range"
                  value={split}
                  onChange={(e) => setSplit(+e.target.value)}
                  aria-label="Compare cutout and original"
                />
                Original
              </label>
              <div className="flex flex-wrap justify-center gap-3 items-center">
                <button
                  className="border rounded-full py-2 px-4 aria-pressed:ring-2 ring-emerald-500"
                  aria-pressed={!color}
                  onClick={() => setColor("")}
                >
                  Transparent
                </button>
                <label className="flex gap-2 items-center cursor-pointer">
                  Background
                  <input
                    type="color"
                    value={color || "#ffffff"}
                    onClick={() => setColor(color || "#ffffff")}
                    onChange={(e) => setColor(e.target.value)}
                    className="cursor-pointer"
                  />
                </label>
                <button
                  onClick={download}
                  className="bg-emerald-800 text-white rounded-full px-5 py-3 font-semibold cursor-pointer"
                >
                  <Download className="inline mr-2" size={17} />
                  Download PNG
                </button>
              </div>
            </>
          )}
          <button className="underline cursor-pointer" onClick={reset}>
            {status ? "Cancel" : "Choose another image"}
          </button>
        </>
      )}
      {error && (
        <p role="alert" className="text-red-500">
          {error}
        </p>
      )}
      <p className="text-sm text-muted-foreground">
        Your photo stays on this device. The first use downloads about 16 MB of
        AI files. For best results, choose a single subject with a distinct
        outline.
      </p>
      <small>
        <a className="underline" href="/U2NET-LICENSE.txt">
          U²-Net small · Qin et al.
        </a>{" "}
        ·{" "}
        <a className="underline" href="/ORT-LICENSE.txt">
          ONNX Runtime
        </a>
      </small>
    </section>
  );
}
