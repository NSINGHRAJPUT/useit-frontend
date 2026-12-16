import Link from "next/link";
import type { ToolDefinition } from "@toolkit-pro/shared-types";
import { getToolIcon } from "@/lib/tool-icons";
import { ArrowUpRight } from "lucide-react";
export function ToolCard({ tool }: { tool: ToolDefinition }) {
  const Icon = getToolIcon(tool);
  return (
    <Link
      prefetch={false}
      href={"/tools/" + tool.slug}
      className="pinTool"
      data-cat={tool.category}
    >
      <i>
        <Icon size={24} />
      </i>
      <h3>{tool.name}</h3>
      <p>{tool.description}</p>
      <ArrowUpRight className="exitPin" size={18} />
    </Link>
  );
}
