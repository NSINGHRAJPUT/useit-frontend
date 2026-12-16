import type { Metadata } from "next";
import { Suspense } from "react";
import { tools } from "@/constants/site";
import { Directory } from "@/components/home/directory";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "All Conversion Tools",
  description: `Browse ${tools.length} free ToolPin image, PDF, document, and text tools. Convert, compress, merge, and format files in your browser.`,
  path: "/tools",
  keywords: [
    "online conversion tools",
    "image converter",
    "pdf tools",
    "document converter",
    "toolpin tools",
  ],
});

export default function ToolsPage() {
  return (
    <Suspense fallback={<Directory catalog />}>
      <Directory catalog sync />
    </Suspense>
  );
}
