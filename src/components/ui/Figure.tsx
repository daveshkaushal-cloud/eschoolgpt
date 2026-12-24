import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type FigureProps = {
  /** Public path, e.g. "/images/home/coding-lab.jpg". Omit to render a labelled placeholder block. */
  src?: string;
  alt?: string;
  caption?: string;
  /** Marks the asset as a stand-in awaiting the institute's real photograph. */
  placeholderNote?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
  ratio?: "4/3" | "16/10" | "3/4" | "1/1" | "16/9" | "4/5";
};

/**
 * Editorial figure: hairline-framed image with optional caption.
 * When `placeholderNote` is set (or src missing) it renders a clearly
 * identifiable branded placeholder so the site never presents a
 * stand-in image as a real photograph.
 */
export function Figure({
  src,
  alt = "",
  caption,
  placeholderNote,
  className,
  imgClassName,
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  ratio = "4/3",
}: FigureProps) {
  const isPlaceholder = !src || Boolean(placeholderNote);

  return (
    <figure className={cn("group", className)}>
      <div
        className="relative overflow-hidden rounded-tile border border-navy-200/70 bg-navy-950/5"
        style={{ aspectRatio: ratio }}
      >
        {isPlaceholder ? (
          <div
            aria-hidden="true"
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[linear-gradient(135deg,var(--color-navy-950)_0%,var(--color-navy-900)_60%,var(--color-navy-800)_100%)] text-center"
          >
            <ImageIcon aria-hidden className="size-7 text-navy-500" />
            <p className="max-w-[80%] text-[0.7rem] font-medium uppercase tracking-[0.14em] text-navy-300">
              {placeholderNote ?? "Image placeholder"}
            </p>
            <p className="max-w-[80%] text-[0.65rem] text-navy-500">
              Replace file in /public/images/
            </p>
          </div>
        ) : (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className={cn(
              "object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]",
              imgClassName
            )}
          />
        )}
      </div>
      {caption ? (
        <figcaption
          className={cn(
            "mt-3 text-[0.8rem] leading-relaxed",
            placeholderNote ? "text-navy-400 italic" : "text-navy-500"
          )}
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
