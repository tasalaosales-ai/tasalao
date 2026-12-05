import { formatPrice } from "./format";

export const MAX_QUANTITY = 99;

export type CartItem = { productId: string; quantity: number };

export type CartProduct = {
  id: string;
  name: string;
  price: number | null;
  stock: number;
};

export type CartLine<P extends CartProduct = CartProduct> = {
  product: P;
  quantity: number;
  unitPrice: number;
  subtotal: number;
};

/** A product can be bought only when it has a price and stock. */
export function isPurchasable(product: CartProduct): boolean {
  return product.price !== null && product.stock > 0;
}

/** Joins the stored cart with current products: drops unavailable ones and caps quantity at stock. */
export function cartLines<P extends CartProduct>(
  items: CartItem[],
  products: P[],
): CartLine<P>[] {
  const lines: CartLine<P>[] = [];
  for (const item of items) {
    const product = products.find((p) => p.id === item.productId);
    if (!product || product.price === null || product.stock <= 0) continue;
    const quantity = Math.max(1, Math.min(item.quantity, product.stock, MAX_QUANTITY));
    const unitPrice = product.price;
    lines.push({
      product,
      quantity,
      unitPrice,
      subtotal: unitPrice * quantity,
    });
  }
  return lines;
}

export function cartTotal(lines: { subtotal: number }[]): number {
  return lines.reduce((sum, line) => sum + line.subtotal, 0);
}

export type OrderSummary = {
  orderNumber: number;
  customerName: string;
  notes: string;
  total: number;
  items: { name: string; quantity: number; unit_price: number }[];
};

/** The WhatsApp message sent with an order: every product, its quantity and the total. */
export function buildOrderMessage(order: OrderSummary): string {
  const lines = order.items.map(
    (item) =>
      `• ${item.quantity} x ${item.name} — ${formatPrice(item.unit_price * item.quantity)}`,
  );
  const parts = [
    `¡Hola TA SALAO! Quiero confirmar mi pedido #${order.orderNumber}`,
    "",
    ...lines,
    "",
    `Total: ${formatPrice(order.total)}`,
    `Nombre: ${order.customerName}`,
  ];
  if (order.notes.trim()) parts.push(`Notas: ${order.notes.trim()}`);
  return parts.join("\n");
}
