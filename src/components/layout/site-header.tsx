"use client";
import Link from "next/link";
import { Pin, Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";
export function SiteHeader() {
  const [open, toggle] = useState(false),
    path = usePathname();
  return (
    <header className="pinBar">
      <div>
        <Link href="/" className="pinLogo" onClick={() => toggle(false)}>
          <i>
            <Pin size={22} fill="white" />
          </i>
          ToolPin
        </Link>
        <nav data-open={open}>
          {[
            ["All tools", "/tools"],
            ["Categories", "/categories"],
            ["Blog", "/blog"],
            ["FAQ", "/faq"],
          ].map(([name, url]) => (
            <Link
              key={url}
              aria-current={path === url ? "page" : undefined}
              onClick={() => toggle(false)}
              href={url}
            >
              {name}
            </Link>
          ))}
        </nav>
        <ThemeToggle />
        <Link
          href="/tools?category=pinned"
          onClick={() => toggle(false)}
          className="pins"
        >
          <Pin size={16} />
          Pinned
        </Link>
        <button
          className="mobileNav"
          aria-expanded={open}
          aria-label="Navigation"
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
