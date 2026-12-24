"use client";

import { cn } from "@/lib/utils";
import { Plus } from "lucide-react";

export type AccordionItem = {
  question: string;
  answer: string;
};

/**
 * Accessible accordion built on native <details>/<summary> —
 * keyboard and screen-reader friendly without JavaScript state.
 */
export function Accordion({
  items,
  className,
}: {
  items: AccordionItem[];
  className?: string;
}) {
  return (
    <div className={cn("divide-y divide-navy-200/70 border-y border-navy-200/70", className)}>
      {items.map((item) => (
        <details key={item.question} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-heading text-[1.02rem] font-semibold text-navy-900 transition-colors hover:text-accent-600 [&::-webkit-details-marker]:hidden">
            {item.question}
            <Plus
              aria-hidden
              className="size-4 shrink-0 text-navy-400 transition-transform duration-300 group-open:rotate-45"
            />
          </summary>
          <div className="pb-5 pr-8 text-[0.95rem] leading-relaxed text-navy-600">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  );
}
