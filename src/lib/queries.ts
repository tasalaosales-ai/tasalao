import { queryOptions, type QueryClient } from "@tanstack/react-query";

import { getProducts, getSettings, getTexts } from "./store.functions";

export const productsQuery = queryOptions({
  queryKey: ["products"],
  queryFn: () => getProducts(),
  staleTime: 30_000,
});

export const settingsQuery = queryOptions({
  queryKey: ["settings"],
  queryFn: () => getSettings(),
  staleTime: 30_000,
});

export const textsQuery = queryOptions({
  queryKey: ["texts"],
  queryFn: () => getTexts(),
  staleTime: 30_000,
});

export type Product = Awaited<ReturnType<typeof getProducts>>[number];
export type Settings = Awaited<ReturnType<typeof getSettings>>;

/** Every public page shows the header, cart and footer, plus its editable texts. */
export function loadSite(queryClient: QueryClient) {
  return Promise.all([
    queryClient.ensureQueryData(settingsQuery),
    queryClient.ensureQueryData(productsQuery),
    queryClient.ensureQueryData(textsQuery),
  ]);
}
