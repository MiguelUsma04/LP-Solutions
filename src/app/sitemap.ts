import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/empresas", "/aprende", "/privacidad"].map((p) => ({ url: `${siteUrl}${p}` }));
}
