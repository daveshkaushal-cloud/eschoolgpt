import { cn } from "@/lib/utils";

type TagProps = {
  children: React.ReactNode;
  tone?: "light" | "dark" | "lime" | "outline" | "muted";
  className?: string;
};

/** Small rectangular label chip — square corners, hairline border. */
export function Tag({ children, tone = "light", className }: TagProps) {
  const tones = {
    light: "bg-navy-950 text-ivory-50",
    dark: "bg-white/10 text-ivory-100 border border-white/20",
    lime: "bg-lime-400/15 text-lime-300 border border-lime-400/30",
    outline: "border border-navy-200 text-navy-700",
    muted: "bg-ivory-200 text-navy-700",
  } as const;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-edge px-2.5 py-1 text-xs font-medium tracking-wide",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
