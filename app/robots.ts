import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/site";

/**
 * Bulk AI crawlers, asked to stay out. The Vercel Firewall `ai_bots` managed
 * rule denies them at the edge; this list is for crawlers that read robots.txt
 * first. Search engines and RSS readers are not on it. Neither measure moved
 * origin transfer or ISR reads much: the bulk of the traffic presents itself as
 * desktop Chrome, and link prefetching multiplied it (see `components/app-link.tsx`).
 */
const BLOCKED_AI_CRAWLERS = [
  "GPTBot",
  "ClaudeBot",
  "anthropic-ai",
  "CCBot",
  "Bytespider",
  "PerplexityBot",
  "Amazonbot",
  "Applebot-Extended",
  "Google-Extended",
  "meta-externalagent",
  "FacebookBot",
  "cohere-ai",
  "Diffbot",
  "ImagesiftBot",
  "Timpibot",
  "omgili",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/about", "/news/", "/feed.xml", "/en/", "/en/about", "/en/news/", "/en/feed.xml"],
        disallow: ["/api/", "/runtime"],
      },
      { userAgent: BLOCKED_AI_CRAWLERS, disallow: ["/"] },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
