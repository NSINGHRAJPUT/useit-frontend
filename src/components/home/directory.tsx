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
