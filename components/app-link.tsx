import NextLink from "next/link";
import type { ComponentProps } from "react";

/**
 * `next/link` with prefetching off by default. Import this, not `next/link`.
 *
 * Nearly every page here is static, so the default is to fully prefetch each link that
 * scrolls into view: one page view fanned out into a dozen or more requests,
 * and Vercel bills origin transfer and ISR reads for the cache misses. Most
 * visitors leave after one page, so nearly all of it was fetched for nothing.
 * The cost is that a click waits for its page. Pass `prefetch` to opt in.
 */
export default function Link({ prefetch = false, ...props }: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={prefetch} {...props} />;
}
