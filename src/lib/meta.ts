import type { Metadata } from "next";
import { site } from "@/config/site";

export function pageMeta(path: string, title: string, description: string, image: string): Metadata {
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, locale: "es_419", type: "website", images: [{ url: `/og/${image}.png`, width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image", title, description, images: [`/og/${image}.png`] },
  };
}
