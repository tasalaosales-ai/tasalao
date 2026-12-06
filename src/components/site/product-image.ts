import { fallbackImage1 as sal01, fallbackImage2 as sal02, fallbackImage3 as sal04 } from "@/lib/remote-assets";

const fallbacks = [sal01, sal02, sal04];

/** Las fotos de producto llegan desde la base de datos como rutas relativas de Lovable (`/__l5e/...`). En tasalao.pages.dev esas rutas dan 404 porque los archivos viven en la app de Lovable, asi que se resuelven contra su origen absoluto, igual que el hero y el banner en `remote-assets.ts`. */
const LOVABLE_ORIGIN = "https://salaos-flavor-to-chat.lovable.app";

/** Las 4 fotos de producto (`ta-salao-*-ficha.jpg`) viven en el CDN de Lovable. */
const PRODUCT_IMAGES: Record<string, string> = {
  "/__l5e/assets-v1/abf64936-dbc8-4a6f-89a7-64643d1291d4/ta-salao-vo-ve-ficha.jpg":
    "https://salaos-flavor-to-chat.lovable.app/__l5e/assets-v1/abf64936-dbc8-4a6f-89a7-64643d1291d4/ta-salao-vo-ve-ficha.jpg",
  "/__l5e/assets-v1/02761f12-dde3-4710-a97a-fc340435e40c/ta-salao-picante-ficha.jpg":
    "https://salaos-flavor-to-chat.lovable.app/__l5e/assets-v1/02761f12-dde3-4710-a97a-fc340435e40c/ta-salao-picante-ficha.jpg",
  "/__l5e/assets-v1/25b46013-c086-48ca-b8e8-8116aaf83b2c/ta-salao-malbec-ficha.jpg":
    "https://salaos-flavor-to-chat.lovable.app/__l5e/assets-v1/25b46013-c086-48ca-b8e8-8116aaf83b2c/ta-salao-malbec-ficha.jpg",
  "/__l5e/assets-v1/829dc4aa-db84-4f80-8c2f-adec191b8b78/ta-salao-citrica-ficha.jpg":
    "https://salaos-flavor-to-chat.lovable.app/__l5e/assets-v1/829dc4aa-db84-4f80-8c2f-adec191b8b78/ta-salao-citrica-ficha.jpg",
};

function resolveProductImage(url: string): string {
  return PRODUCT_IMAGES[url] ?? (url.startsWith("/__l5e/") ? `${LOVABLE_ORIGIN}${url}` : url);
}

/** A product without its own photo shows a neutral salt photo. */
export function productImage(product: { image_url: string | null }, index: number): string {
  if (product.image_url) return resolveProductImage(product.image_url);
  return fallbacks[index % fallbacks.length] ?? sal01;
}
