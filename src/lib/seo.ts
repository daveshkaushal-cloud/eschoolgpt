import type { Metadata } from "next";
import { SITE_URL, site } from "@/data/site";

type PageMetaInput = {
  title: string;
  description: string;
  /** Absolute path beginning with "/" used for canonical + OG URL. */
  path: string;
  keywords?: string[];
};

/** Consistent per-page metadata: title, description, canonical, Open Graph, Twitter. */
export function pageMetadata({ title, description, path, keywords }: PageMetaInput): Metadata {
  const url = `${SITE_URL}${path}`;
  const fullTitle = `${title} · ${site.name}`;
  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: site.name,
      type: "website",
      locale: "en_IN",
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
    },
  };
}
