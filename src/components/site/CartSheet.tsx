import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { buildOrderMessage, cartLines, cartTotal } from "@/lib/cart";
import { useCart } from "@/lib/cart-context";
import { formatPrice, whatsappUrl } from "@/lib/format";
import { productsQuery, settingsQuery } from "@/lib/queries";
import { createOrder } from "@/lib/store.functions";

import { productImage } from "./product-image";

type Sent = { orderNumber: number; url: string };

export function CartSheet() {
  const cart = useCart();
  const queryClient = useQueryClient();
  const { data: products } = useSuspenseQuery(productsQuery);
  const { data: settings } = useSuspenseQuery(settingsQuery);
  const lines = cartLines(cart.items, products);
  const total = cartTotal(lines);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState<Sent | null>(null);

  const placeOrder = useServerFn(createOrder);
  const mutation = useMutation({
    mutationFn: placeOrder,
    onSuccess: (result) => {
      if (!result.ok) {
        setError(result.error);
        void queryClient.invalidateQueries({ queryKey: productsQuery.queryKey });
        return;
      }
      const message = buildOrderMessage({
        orderNumber: result.order.order_number,
        customerName: name.trim(),
        notes,
        total: result.order.total,
        items: result.order.items,
      });
      const url = whatsappUrl(settings.whatsapp_number, message);
      setSent({ orderNumber: result.order.order_number, url });
      cart.clear();
      window.open(url, "_blank", "noopener");
    },
    onError: () => setError("No pudimos registrar tu pedido. Probá de nuevo."),
  });

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    if (name.trim().length < 2) {
      setError("Decinos tu nombre para preparar el pedido.");
      return;
    }
    mutation.mutate({
      data: {
        name: name.trim(),
        phone: phone.trim(),
        notes: notes.trim(),
        items: lines.map((l) => ({ productId: l.product.id, quantity: l.quantity })),
      },
    });
  }

  function handleOpenChange(open: boolean) {
    cart.setOpen(open);
    if (!open) setSent(null);
  }

  return (
    <Sheet open={cart.open} onOpenChange={handleOpenChange}>
      <SheetContent className="flex w-full flex-col gap-0 overflow-y-auto p-0 sm:max-w-md">
        <SheetHeader className="border-b p-6 text-left">
          <SheetTitle className="font-display text-2xl font-normal">Tu pedido</SheetTitle>
          <SheetDescription>Lo confirmamos juntos por WhatsApp.</SheetDescription>
        </SheetHeader>
        {sent ? (
          <div className="flex flex-1 flex-col items-start gap-4 p-6">
            <p className="eyebrow">Pedido #{sent.orderNumber}</p>
            <h3 className="text-2xl">¡Ya casi está!</h3>
            <p className="text-muted-foreground">Registramos tu pedido. Enviá el mensaje por WhatsApp para confirmarlo.</p>
            <Button asChild size="lg" className="w-full">
              <a href={sent.url} target="_blank" rel="noopener noreferrer">
                Enviar pedido por WhatsApp
              </a>
            </Button>
          </div>
        ) : lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-start gap-4 p-6">
            <p className="text-muted-foreground">Todavía no agregaste productos.</p>
            <Button variant="outline" onClick={() => cart.setOpen(false)}>
              Seguir mirando
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-1 flex-col">
            <ul className="divide-y">
              {lines.map((line, index) => (
                <li key={line.product.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 p-4 px-6">
                  <img src={productImage(line.product, index)} alt="" width={64} height={80} loading="lazy" className="h-20 w-16 rounded-sm object-cover" />
                  <div className="min-w-0">
                    <p className="truncate font-display text-lg">{line.product.name}</p>
                    <p className="text-sm text-muted-foreground">{formatPrice(line.unitPrice)}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="size-8"
                        aria-label={`Quitar una unidad de ${line.product.name}`}
                        onClick={() => cart.setQuantity(line.product.id, line.quantity - 1)}
                      >
                        <Minus />
                      </Button>
                      <span className="w-6 text-center tabular-nums" aria-live="polite">
                        {line.quantity}
                      </span>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="size-8"
                        aria-label={`Sumar una unidad de ${line.product.name}`}
                        disabled={line.quantity >= line.product.stock}
                        onClick={() => cart.setQuantity(line.product.id, line.quantity + 1)}
                      >
                        <Plus />
                      </Button>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="tabular-nums">{formatPrice(line.subtotal)}</span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="size-8 text-muted-foreground"
                      aria-label={`Eliminar ${line.product.name}`}
                      onClick={() => cart.remove(line.product.id)}
                    >
                      <Trash2 />
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="space-y-4 border-t p-6">
              <div className="space-y-2">
                <Label htmlFor="cart-name">Nombre</Label>
                <Input
                  id="cart-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={100}
                  autoComplete="name"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cart-phone">Teléfono (opcional)</Label>
                <Input
                  id="cart-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  maxLength={40}
                  autoComplete="tel"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cart-notes">Notas (opcional)</Label>
                <Textarea
                  id="cart-notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  maxLength={500}
                  rows={2}
                />
              </div>
            </div>
            <div className="sticky bottom-0 mt-auto space-y-3 border-t bg-background p-6">
              <div className="flex items-baseline justify-between">
                <span className="eyebrow">Total</span>
                <span className="font-display text-3xl tabular-nums" data-testid="cart-total">
                  {formatPrice(total)}
                </span>
              </div>
              {error && (
                <p role="alert" className="text-sm text-destructive">
                  {error}
                </p>
              )}
              <Button type="submit" size="lg" className="w-full" disabled={mutation.isPending}>
                {mutation.isPending ? "Registrando…" : "Finalizar pedido por WhatsApp"}
              </Button>
            </div>
          </form>
        )}
      </SheetContent>
    </Sheet>
  );
}
