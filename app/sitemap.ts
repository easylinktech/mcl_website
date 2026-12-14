import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/products", "/quality", "/sustainability", "/about", "/guala-closures", "/contact"].map(path => ({ url: new URL(path || "/", siteUrl).toString(), changeFrequency: "monthly", priority: path ? 0.7 : 1 }));
}
