import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { isPurchasable } from "@/lib/cart";
import { useCart } from "@/lib/cart-context";
import { formatPrice, whatsappUrl } from "@/lib/format";
import type { Product } from "@/lib/queries";
import { productImage } from "./product-image";
import { GlutenFreeSeal, isGlutenFreeBadge } from "./ProductSeal";

export function ProductCard({
  product,
  index,
  whatsapp,
  badge,
}: {
  product: Product;
  index: number;
  whatsapp: string;
  badge: string;
}) {
  const cart = useCart();
  const [quantity, setQuantity] = useState(1);
  const soldOut = product.price !== null && product.stock <= 0;
  const canBuy = isPurchasable(product);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-md border bg-card">
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={productImage(product, index)}
          alt={`Sal gourmet TA SALAO ${product.name}`}
          width={564}
          height={752}
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {(badge || soldOut) && (
          <div className="absolute left-3 top-3 flex items-start gap-2">
            {isGlutenFreeBadge(badge) ? (
              <GlutenFreeSeal className="size-12 drop-shadow-md sm:size-14" />
            ) : (
              badge && <Badge>{badge}</Badge>
            )}
            {soldOut && <Badge variant="secondary">Sin stock</Badge>}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="font-display text-xl leading-tight sm:text-2xl">{product.name}</h3>
        {product.presentation && (
          <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{product.presentation}</p>
        )}
        {product.description && (
          <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
            {product.description}
          </p>
        )}
        <p className="mt-4 font-display text-xl text-primary sm:text-2xl">
          {product.price === null ? "Consultá el precio" : formatPrice(product.price)}
        </p>
        {soldOut && <p className="mt-1 text-sm font-medium text-destructive">Sin stock</p>}
        <div className="mt-auto flex flex-col gap-2 pt-5">
          {canBuy && (
            <div className="flex items-stretch gap-2">
              <div className="flex items-center rounded-md border">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9"
                  aria-label="Quitar una unidad"
                  disabled={quantity <= 1}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  <Minus className="size-4" />
                </Button>
                <span className="w-8 text-center text-sm tabular-nums">{quantity}</span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9"
                  aria-label="Agregar una unidad"
                  disabled={quantity >= product.stock}
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                >
                  <Plus className="size-4" />
                </Button>
              </div>
              <Button
                className="h-9 flex-1"
                onClick={() => {
                  cart.add(product.id, quantity);
                  setQuantity(1);
                  cart.setOpen(true);
                }}
              >
                Agregar al carrito
              </Button>
            </div>
          )}
          <Button
            asChild
            variant={canBuy ? "outline" : "default"}
            className="h-auto min-h-9 whitespace-normal px-2 text-center"
          >
            <a
              href={whatsappUrl(whatsapp, `¡Hola TA SALAO! Quiero consultar por la sal ${product.name}.`)}
              target="_blank"
              rel="noreferrer"
            >
              Consultar por WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </article>
  );
}
