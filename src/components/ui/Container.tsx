import { cn } from "@/lib/utils";

type ContainerProps = React.HTMLAttributes<HTMLDivElement>;

/**
 * Single source of truth for horizontal page rhythm.
 * Mirrors the `container-page` utility (max 75rem / 1200px).
 */
export function Container({ className, ...props }: ContainerProps) {
  return <div className={cn("container-page", className)} {...props} />;
}
