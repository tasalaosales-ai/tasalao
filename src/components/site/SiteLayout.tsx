import { useSuspenseQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { Instagram, Menu, MessageCircle, ShoppingBag } from "lucide-react";
import { useState } from "react";
import type { ReactNode } from "react";

import logo from "@/assets/ta-salao-logo.svg";
import wordmark from "@/assets/ta-salao-wordmark.svg";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cartLines } from "@/lib/cart";
import { useCart } from "@/lib/cart-context";
import { whatsappUrl } from "@/lib/format";
import { productsQuery, settingsQuery } from "@/lib/queries";

import { CartSheet } from "./CartSheet";

const links = [
  { to: "/sabores", label: "Sabores" },
  { to: "/historia", label: "Historia" },
  { to: "/comercios", label: "Comercios" },
  { to: "/contacto", label: "Contacto" },
] as const;

const GREETING = "¡Hola TA SALAO! Quiero hacer una consulta.";

export function SiteLayout({ children }: { children: ReactNode }) {
  const { data: settings } = useSuspenseQuery(settingsQuery);
  const { data: products } = useSuspenseQuery(productsQuery);
  const cart = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const count = cartLines(cart.items, products).reduce((sum, l) => sum + l.quantity, 0);
  const whatsapp = whatsappUrl(settings.whatsapp_number, GREETING);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
        <div className="mx-auto grid h-16 max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 md:h-20 md:grid-cols-[auto_minmax(0,1fr)_auto]">
          <Link to="/" aria-label="TA SALAO, inicio" className="justify-self-start">
            <img src={wordmark} alt="TA SALAO" width={520} height={170} className="h-10 w-auto md:h-12" />
          </Link>
          <nav aria-label="Principal" className="hidden justify-center gap-8 md:flex">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-primary"
                activeProps={{ className: "text-primary" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="relative size-11"
              aria-label={`Abrir carrito, ${count} productos`}
              onClick={() => cart.setOpen(true)}
            >
              <ShoppingBag className="size-5!" />
              {count > 0 && (
                <span className="absolute right-1 top-1 grid size-5 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {count}
                </span>
              )}
            </Button>
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild>
                <Button type="button" variant="ghost" size="icon" className="size-11 md:hidden" aria-label="Abrir menú">
                  <Menu className="size-5!" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <SheetTitle className="sr-only">Menú</SheetTitle>
                <nav aria-label="Menú" className="mt-10 flex flex-col gap-6">
                  {links.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => setMenuOpen(false)}
                      className="font-display text-3xl"
                      activeProps={{ className: "text-primary" }}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t bg-surface">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <img src={logo} alt="TA SALAO, Sales Gourmet Premium, Salta, Argentina" width={520} height={232} loading="lazy" className="h-28 w-auto" />
          </div>
          <nav aria-label="Pie de página" className="flex flex-col gap-3">
            <p className="eyebrow mb-1">Navegación</p>
            {links.map((link) => (
              <Link key={link.to} to={link.to} className="text-muted-foreground hover:text-primary">
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col gap-3">
            <p className="eyebrow mb-1">Contacto</p>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">
              WhatsApp
            </a>
            {settings.instagram_url && (
              <a href={settings.instagram_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary">
                <Instagram className="size-4" /> Instagram
              </a>
            )}
            {settings.contact_email && (
              <a href={`mailto:${settings.contact_email}`} className="break-all text-muted-foreground hover:text-primary">
                {settings.contact_email}
              </a>
            )}
            {settings.address && <p className="text-muted-foreground">{settings.address}</p>}
          </div>
        </div>
        <div className="border-t py-5 text-center text-sm text-muted-foreground">
          ©{new Date().getFullYear()} TA SALAO · Salta, Argentina
        </div>
      </footer>
      <a
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribinos por WhatsApp"
        className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-[var(--shadow-ember)] transition-transform hover:scale-105"
      >
        <MessageCircle className="size-7" />
      </a>
      <CartSheet />
    </div>
  );
}

export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section className="border-b bg-[image:var(--gradient-ember)]">
      <div className="mx-auto max-w-3xl px-4 py-16 text-center md:py-24">
        <p className="eyebrow animate-rise">{eyebrow}</p>
        <h1 className="mt-5 animate-rise text-4xl md:text-6xl">{title}</h1>
        {intro && <p className="mx-auto mt-6 max-w-xl animate-rise whitespace-pre-line text-lg text-muted-foreground">{intro}</p>}
      </div>
    </section>
  );
}
