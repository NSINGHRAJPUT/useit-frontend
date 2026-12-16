import { getToolIcon } from "@/lib/tool-icons";
import Link from "next/link";
import type { ToolDefinition } from "@toolkit-pro/shared-types";
import { ArrowRight } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/layout/section";
import { AdSlot } from "@/components/ads/ad-slot";
import { ADSENSE_SLOTS } from "@/constants/adsense";
import { categories } from "@/constants/site";
import { CategoryToolPanel } from "./category-tool-panel";
import { ToolBenefits } from "./tool-benefits";
import { ToolFAQ } from "./tool-faq";
import { ToolUseCases } from "./tool-use-cases";
import { RelatedTools } from "./related-tools";
import { ToolGuide, ToolHowTo, ToolTips } from "./tool-guide";

export function ToolLayout({ tool }: { tool: ToolDefinition }) {
  const SymbolIcon = getToolIcon(tool);
  const category = categories.find((item) => item.slug === tool.category);

  return (
    <>
      <Section className="pt-7 pb-6">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/tools">Tools</BreadcrumbLink>
            </BreadcrumbItem>
            {category ? (
              <>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href={`/categories/${category.slug}`}>
                    {category.name}
                  </BreadcrumbLink>
                </BreadcrumbItem>
              </>
            ) : null}
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{tool.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="bench">
          <i aria-hidden="true"><SymbolIcon size={44} /></i>
          <h1>{tool.name}</h1>
          <p>{tool.description}</p>
          <small>
            {tool.processingLocation === "server"
              ? "Processed on the server"
              : "Runs in your browser"}{" "}
            · Free to use
          </small>
        </div>
      </Section>
      <Section className="pt-0 pb-7">
        <CategoryToolPanel tool={tool} />
        <AdSlot slot={ADSENSE_SLOTS.sidebar} format="rectangle" />
      </Section>
      <Section className="pt-0">
        <AdSlot slot={ADSENSE_SLOTS.afterTool} format="horizontal" />
      </Section>
      <Section className="pt-0">
        <ToolHowTo tool={tool} />
      </Section>
      <Section className="pt-0">
        <ToolBenefits tool={tool} />
      </Section>
      <Section className="pt-0">
        <ToolUseCases tool={tool} />
      </Section>
      <Section className="pt-0">
        <AdSlot slot={ADSENSE_SLOTS.inArticle} format="horizontal" />
      </Section>
      <Section className="pt-0">
        <ToolGuide tool={tool} />
      </Section>
      <Section className="pt-0">
        <ToolTips tool={tool} />
      </Section>
      <Section className="pt-0">
        <ToolFAQ tool={tool} />
      </Section>
      <Section className="pt-0">
        <RelatedTools tool={tool} />
      </Section>
      <Section className="pt-0">
        <div className="rounded-lg border bg-card p-8 shadow-sm">
          <h2 className="text-2xl font-semibold">Explore more tools</h2>
          <p className="mt-3 text-muted-foreground">
            Browse every free ToolPin converter, compressor, and formatter from
            one directory.
          </p>
          <Button className="mt-6" asChild>
            <Link href="/tools">
              Browse tools <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
