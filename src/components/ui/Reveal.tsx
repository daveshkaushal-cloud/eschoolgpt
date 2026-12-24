"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "article" | "figure";
};

/**
 * Restrained scroll-reveal: a single soft fade + rise, once, and fully
 * disabled for users who prefer reduced motion.
 *
 * Hydration safety: `useReducedMotion()` reports `false` during SSR but reads
 * the real OS preference on the first client render, so branching the rendered
 * markup on it directly makes server and client HTML diverge (a hydration
 * error for anyone with "Reduce Motion" enabled). The reduced-motion branch is
 * therefore gated behind a `mounted` flag: the first client render always
 * matches the server output, and the animation is switched off in a follow-up
 * render once the user's preference is known. The fallback also renders the
 * same `as` tag (not a hard-coded div) so semantic markup such as
 * `Reveal as="li"` inside an `<ol>` stays valid HTML.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 22,
  as = "div",
}: RevealProps) {
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const reduced = mounted && prefersReduced === true;

  if (reduced) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  const Comp = motion[as] ?? motion.div;

  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </Comp>
  );
}
