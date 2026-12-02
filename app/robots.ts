import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/site";

/**
 * Bulk AI crawlers. They walked the whole two-locale archive around the clock
 * and were the bulk of this project's Vercel bill (origin transfer + ISR reads).
 * The Vercel Firewall `ai_bots` managed rule denies them at the edge; this list
 * is the polite half for crawlers that read robots.txt first. Search engines
 * and RSS readers are not on it.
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
