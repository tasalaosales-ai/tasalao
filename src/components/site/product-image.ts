import { fallbackImage1 as sal01, fallbackImage2 as sal02, fallbackImage3 as sal04 } from "@/lib/remote-assets";

const fallbacks = [sal01, sal02, sal04];

/** A product without its own photo shows a neutral salt photo. */
export function productImage(product: { image_url: string | null }, index: number): string {
  return product.image_url ?? fallbacks[index % fallbacks.length] ?? sal01;
}
