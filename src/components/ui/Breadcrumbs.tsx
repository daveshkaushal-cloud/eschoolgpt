import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type Crumb = { label: string; href?: string };

/** Accessible breadcrumb trail for inner pages. */
export function Breadcrumbs({ items, tone = "light" }: { items: Crumb[]; tone?: "light" | "dark" }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              {i > 0 ? (
                <ChevronRight aria-hidden className={cn("size-3.5", tone === "dark" ? "text-navy-500" : "text-ivory-400")} />
              ) : null}
              {last || !item.href ? (
                <span aria-current="page" className={tone === "dark" ? "text-navy-200" : "text-navy-500"}>
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={cn(
                    "transition-colors",
                    tone === "dark"
                      ? "text-navy-300 hover:text-ivory-50"
                      : "text-accent-600 hover:text-accent-700"
                  )}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
