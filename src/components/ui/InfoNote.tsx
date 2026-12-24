import { Info, PencilLine } from "lucide-react";
import { cn } from "@/lib/utils";

type InfoNoteProps = {
  children: React.ReactNode;
  title?: string;
  tone?: "pending" | "note";
  toneDark?: boolean;
  className?: string;
};

/**
 * Honest inline annotation. `pending` marks information that must be
 * confirmed by E-School management before publishing; `note` adds context.
 */
export function InfoNote({
  children,
  title,
  tone = "pending",
  toneDark = false,
  className,
}: InfoNoteProps) {
  const isPending = tone === "pending";
  const Icon = isPending ? PencilLine : Info;

  return (
    <aside
      className={cn(
        "flex gap-3 rounded-edge border border-dashed p-4 text-sm leading-relaxed",
        toneDark
          ? "border-white/25 bg-white/[0.03] text-navy-200"
          : "border-ivory-300 bg-ivory-100/70 text-navy-600",
        className
      )}
    >
      <Icon
        aria-hidden
        className={cn(
          "mt-0.5 size-4 shrink-0",
          toneDark ? "text-lime-400/80" : "text-navy-400"
        )}
      />
      <div>
        {title ? (
          <p
            className={cn(
              "font-heading text-[0.8rem] font-bold uppercase tracking-[0.12em]",
              toneDark ? "text-ivory-100" : "text-navy-800"
            )}
          >
            {title}
          </p>
        ) : null}
        <p className={title ? "mt-1" : ""}>{children}</p>
      </div>
    </aside>
  );
}
