"use client";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import {
  Search,
  Pin,
  ArrowRight,
  X,
  FileText,
  Image as Photo,
  Files,
  Type,
  LayoutGrid,
} from "lucide-react";
import { tools, categories, popularToolSlugs } from "@/constants/site";
import { matchesToolSearch } from "@toolkit-pro/shared-utils";
import { ToolCard } from "@/components/tools/tool-card";
import { FolderArt } from "./folder-art";
const tabs = [
  ["all", "All tools", LayoutGrid],
  ["image", "Images", Photo],
  ["pdf", "PDF", Files],
  ["document", "Documents", FileText],
  ["text", "Text", Type],
  ["pinned", "Pinned", Pin],
] as const;
const top = [
  "remove-background",
  "compress-jpg",
  "merge-pdf",
  "resize-image",
  "docx-to-pdf",
  "jpg-to-webp",
  "split-pdf",
  "json-formatter",
  "qr-code-generator",
  ...popularToolSlugs,
];
const list = Array.from(new Set([...top, ...tools.map((t) => t.slug)]))
  .map((s) => tools.find((t) => t.slug === s))
  .filter((t): t is (typeof tools)[number] => !!t);
function Params() {
  const params = useSearchParams();
  return (
    <Browser
      key={params.toString()}
      catalog
      initial={params.get("q") || params.get("search") || ""}
      filter={params.get("category") || "all"}
    />
  );
}
export function Directory({
  catalog = false,
  sync = false,
}: {
  catalog?: boolean;
  sync?: boolean;
}) {
  return sync ? <Params /> : <Browser catalog={catalog} />;
}
function Browser({
  catalog,
  initial = "",
  filter = "all",
}: {
  catalog: boolean;
  initial?: string;
  filter?: string;
}) {
  const [term, query] = useState(initial),
    [tab, choose] = useState(
      tabs.some((t) => t[0] === filter) ? filter : "all",
    ),
    [saved, save] = useState<string[]>([]),
    [message, notify] = useState("");
  const search = useRef<HTMLInputElement>(null),
    router = useRouter();
  useEffect(() => {
    function load() {
      try {
        const pins = JSON.parse(
          localStorage.getItem("toolpin-favorites") || "[]",
        );
        if (Array.isArray(pins)) save(pins);
      } catch {}
    }
    function key(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        search.current?.focus();
      }
    }
    load();
    window.addEventListener("keydown", key);
    window.addEventListener("storage", load);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("storage", load);
    };
  }, []);
  function pin(slug: string) {
    const next = saved.includes(slug)
      ? saved.filter((s) => s !== slug)
      : [...saved, slug];
    save(next);
    try {
      localStorage.setItem("toolpin-favorites", JSON.stringify(next));
    } catch {
      notify("Pins are available for this visit only.");
    }
  }
  const q = term.trim().toLowerCase().replace(/[-_]+/g, " ");
  const clean = (v: string) =>
    v
      .toLowerCase()
      .replace(/\bto\b/g, "")
      .replace(/[^a-z0-9]/g, "");
  const rank = (v: string) =>
    !q
      ? 0
      : clean(v) === clean(q)
        ? 4
        : clean(v).startsWith(clean(q))
          ? 3
          : q.split(/\s+/).every((w) => v.toLowerCase().includes(w))
            ? 2
            : 0;
  const items = list
    .filter(
      (t) =>
        (tab === "all" ||
          (tab === "pinned" ? saved.includes(t.slug) : t.category === tab)) &&
        q.split(/\s+/).every((w) => matchesToolSearch(t, w)),
    )
    .sort((a, b) => rank(b.name) - rank(a.name));
  const popular = !catalog && !q && tab === "all";
  const rows = popular ? items.slice(0, 8) : items;
  return (
    <div className="pinWrap">
      <div
        onPointerMove={(e) => {
          if (catalog || e.pointerType !== "mouse") return;
          const el = e.currentTarget,
            b = el.getBoundingClientRect();
          el.style.setProperty(
            "--dx",
            ((e.clientX - b.left) / b.width - 0.5) * 22 + "px",
          );
          el.style.setProperty(
            "--dy",
            ((e.clientY - b.top) / b.height - 0.5) * 18 + "px",
          );
        }}
        onPointerLeave={(e) => {
          e.currentTarget.style.removeProperty("--dx");
          e.currentTarget.style.removeProperty("--dy");
        }}
        className={catalog ? "pinHero miniHero" : "pinHero"}
      >
        <div>
          <h1>
            {catalog ? (
              "Find a tool"
            ) : (
              <>
                Your everyday
                <br />
                <em>file studio.</em>
              </>
            )}
          </h1>
          {!catalog && (
            <p>
              Edit images, merge PDFs and convert files. <br />
              Free to use, with no sign-up or watermarks.
            </p>
          )}
          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              if (q && items[0]) router.push("/tools/" + items[0].slug);
              else search.current?.focus();
            }}
          >
            <Search size={21} />
            <input
              ref={search}
              value={term}
              type="text"
              onChange={(e) => query(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") query("");
              }}
              aria-label="Search tools"
              placeholder={"Search " + tools.length + " tools, e.g. merge PDF"}
            />
            {term ? (
              <button
                aria-label="Clear search"
                type="button"
                onClick={() => {
                  query("");
                  search.current?.focus();
                }}
              >
                <X size={18} />
              </button>
            ) : (
              <kbd>Ctrl K</kbd>
            )}
          </form>
        </div>
        {!catalog && <FolderArt />}
      </div>
      {!q && tab === "all" && <PhotoPlanner />}
      <div className="pinTabs" aria-label="Filter tools">
        {tabs.map(([id, name, Icon]) => (
          <button
            key={id}
            aria-pressed={tab === id}
            onClick={() => {
              choose(id);
              if (catalog) {
                const u = new URL(location.href);
                u.search = "";
                if (id !== "all") u.searchParams.set("category", id);
                if (term) u.searchParams.set("q", term);
                window.history.replaceState(null, "", u);
              }
            }}
          >
            <Icon size={16} />
            {id === "all" && !catalog && !q ? "Popular" : name}
            {id === "pinned" && !!saved.length ? " " + saved.length : ""}
          </button>
        ))}
      </div>
      <div className="pinRow">
        <h2 aria-live="polite">
          {popular
            ? "Popular tools"
            : q
              ? "Search results"
              : categories.find((c) => c.slug === tab)?.name ||
                (tab === "pinned" ? "Pinned tools" : "All tools")}
          {!popular && <small> {rows.length}</small>}
        </h2>
        {popular ? (
          <Link href="/tools">
            View all {tools.length} tools <ArrowRight size={16} />
          </Link>
        ) : (
          <button
            onClick={() => {
              query("");
              choose("all");
              if (catalog) router.replace("/tools", { scroll: false });
            }}
          >
            Reset filters
          </button>
        )}
      </div>
      {message && <p role="status">{message}</p>}
      <div className="pinGrid">
        {rows.map((t) => (
          <article key={t.slug}>
            <ToolCard tool={t} />
            <button
              className="pinSave"
              title={saved.includes(t.slug) ? "Unpin" : "Pin on this device"}
              aria-label={(saved.includes(t.slug) ? "Unpin " : "Pin ") + t.name}
              aria-pressed={saved.includes(t.slug)}
              onClick={() => pin(t.slug)}
            >
              <Pin
                size={17}
                fill={saved.includes(t.slug) ? "currentColor" : "none"}
              />
            </button>
          </article>
        ))}
      </div>
      {!rows.length && (
        <div className="pinEmpty">
          <h3>
            {tab === "pinned" && !q
              ? "Keep your favorites here"
              : "No tools found"}
          </h3>
          <p>
            {tab === "pinned" && !q
              ? "Use the pin on a tool to save it in this browser."
              : "Try another search or reset the filters."}
          </p>
        </div>
      )}
      {popular && (
        <section className="pinMore">
          <h2>Browse by file type</h2>
          {categories.map((c) => (
            <Link key={c.slug} href={"/categories/" + c.slug}>
              <strong>{c.name}</strong>
              <span>
                {tools.filter((t) => t.category === c.slug).length} tools
              </span>
              <ArrowRight size={19} />
            </Link>
          ))}
        </section>
      )}
    </div>
  );
}

function PhotoPlanner() {
  const [fields, setFields] = useState(["4032", "3024", "600", "800", "200", "236000"]);
  const [w, h, tw, th, kb, bytes] = fields.map(Number);
  const valid = fields.every((v,i) => /^\d+$/.test(v) && Number(v)>0 && Number(v)<=(i<4 ? 100000 : 1000000000));
  const scale = valid ? Math.min(w/tw, h/th) : 1;
  const cw = Math.round(tw*scale), ch = Math.round(th*scale);
  const possible = valid && cw>0 && ch>0;
  const limit = kb*1000;
  const left = Math.floor((w-cw)/2), top = Math.floor((h-ch)/2);
  const keep = possible ? (100*cw*ch/(w*h)).toFixed(1) : "0";
  return (
    <details className="my-6 rounded-2xl border bg-card shadow-sm" id="photo-planner">
      <summary className="cursor-pointer px-5 py-4 text-base font-semibold">
        Photo upload planner <span className="ml-1 text-sm font-normal text-muted-foreground">Calculate a crop and check a KB limit</span>
      </summary>
      <div className="grid gap-6 px-5 pb-6 md:grid-cols-2">
        <div>
          <p className="text-sm leading-6">Use the sample or enter the dimensions from your photo and the form. No upload needed.</p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {["Photo width (px)","Photo height (px)","Required width (px)","Required height (px)","Must be under (KB)","File size (bytes)"].map((name,i)=>(
              <label key={name} className="min-w-0 text-sm">{name}
                <input className="mt-1 block w-full rounded-lg border bg-background px-3 py-2 text-base" inputMode="numeric" maxLength={10} value={fields[i]} onChange={e=>{const value=e.target.value;setFields(old=>old.map((v,k)=>k===i?value:v))}} />
              </label>
            ))}
          </div>
          <button type="button" className="mt-4 text-sm font-semibold text-primary underline" onClick={()=>setFields(["4032","3024","600","800","200","236000"])}>Restore sample</button>
        </div>
        <div aria-live="polite" className="rounded-xl bg-muted p-4 text-sm leading-6">
          {!possible ? <p>Use positive whole numbers. Dimensions must be at most 100,000 pixels and the crop must cover at least one pixel on each side. Enter sizes up to 1 billion without commas.</p> : <>
            <div className="mb-3 grid h-32 place-items-center" aria-hidden="true">
              <div className="relative overflow-hidden rounded bg-emerald-900/30" style={{width:Math.min(195,124*w/h),height:Math.min(124,195*h/w)}}>
                <div className="absolute border-2 border-lime-300 bg-emerald-800" style={{left:100*left/w+"%",top:100*top/h+"%",width:100*cw/w+"%",height:100*ch/h+"%"}}/>
              </div>
            </div>
            <strong className="text-base">Keep {keep}% of the original area</strong>
            <p className="mt-2">The green frame is approximately {cw} × {ch} px. {w===cw && h===ch ? "The proportions already match." : "For a centred crop, trim "+left+" px left, "+(w-cw-left)+" right, "+top+" top and "+(h-ch-top)+" bottom. Move the frame to protect the subject."}</p>
            <p className="mt-2">{scale<1 ? "This crop needs enlargement. A higher-resolution source will give a clearer result." : "Resize the retained area to "+tw+" × "+th+" px."}</p>
            <p className="mt-2"><strong>{bytes<limit?"Within the size limit.":"Over or at the limit."}</strong> {bytes<limit?"The entered file is "+(limit-bytes)+" bytes below the threshold.":"Remove at least "+(bytes-limit+1)+(bytes===limit?" byte":" bytes")+" from the entered file."} Using 1 KB = 1,000 bytes. Recheck the exported file because the pixel count alone cannot predict its size.</p>
            <div className="mt-3 flex flex-wrap gap-4 font-semibold text-primary underline">
              <Link href="/tools/crop-image">Crop</Link><Link href="/tools/resize-image">Resize</Link><Link href="/tools/compress-jpg">Compress JPG</Link><Link href="/blog/photo-upload-limits">Worked example</Link>
            </div>
          </>}
        </div>
      </div>
    </details>
  );
}
