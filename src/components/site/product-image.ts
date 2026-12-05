import sal01 from "@/assets/sal-01.jpg";
import sal02 from "@/assets/sal-02.jpg";
import sal04 from "@/assets/sal-04.jpg";

const fallbacks = [sal01, sal02, sal04];

/** A product without its own photo shows a neutral salt photo. */
export function productImage(product: { image_url: string | null }, index: number): string {
  return product.image_url ?? fallbacks[index % fallbacks.length] ?? sal01;
}
