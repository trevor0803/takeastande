import type { MetadataRoute } from "next";
import { nav, footerLinks } from "@/lib/site";

const base = "https://takeastande.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set<string>(["/"]);
  for (const item of nav) {
    paths.add(item.href);
    item.children?.forEach((c) => paths.add(c.href));
  }
  footerLinks.forEach((l) => paths.add(l.href));

  return Array.from(paths).map((p) => ({
    url: `${base}${p === "/" ? "" : p}`,
    lastModified: new Date("2026-06-10"),
    changeFrequency: "monthly",
    priority: p === "/" ? 1 : 0.7,
  }));
}
