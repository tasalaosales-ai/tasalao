import { useSuspenseQuery } from "@tanstack/react-query";

import { textsQuery } from "@/lib/queries";
import { resolveTexts } from "@/lib/site-texts";

/** The page's loader must call loadSite, which fetches the saved texts. */
export function useSiteTexts() {
  return useSuspenseQuery({ ...textsQuery, select: resolveTexts }).data;
}
