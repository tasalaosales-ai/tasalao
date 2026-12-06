import { useMutation, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Clock, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { RouteError, RouteNotFound } from "@/components/site/RouteStates";
import { PageHeader, SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { whatsappUrl } from "@/lib/format";
import {
  contactWhatsAppUrl,
  openSavedInquiry,
  reserveWhatsAppWindow,
  type ContactInquiry,
} from "@/lib/inquiry-whatsapp";
import { useSiteTexts } from "@/hooks/use-site-texts";
import { loadSite, settingsQuery } from "@/lib/queries";
import { pageMeta } from "@/lib/seo";
import { submitContact } from "@/lib/store.functions";

const empty: ContactInquiry = { name: "", email: "", phone: "", message: "" };

export const Route = createFileRoute("/contacto")({
  loader: ({ context }) => loadSite(context.queryClient),
  head: () => ({
    meta: pageMeta(
      "Contacto — TA SALAO",
      "Escribinos por WhatsApp, Instagram o email. Respondemos personalmente.",
    ),
  }),
  component: Contacto,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

function Contacto() {
  const { data: settings } = useSuspenseQuery(settingsQuery);
  const t = useSiteTexts();
  const [form, setForm] = useState<ContactInquiry>(empty);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const whatsappWindow = useRef<Window | null>(null);
  const send = useServerFn(submitContact);
  const mutation = useMutation({
    mutationFn: (variables: { data: ContactInquiry }) => send(variables),
    onSuccess: (result, variables) => {
      if (result.ok) {
        setDone(true);
        setForm(empty);
        openSavedInquiry(whatsappWindow.current, contactWhatsAppUrl(variables.data));
        whatsappWindow.current = null;
      } else {
        whatsappWindow.current?.close();
        whatsappWindow.current = null;
        setError("No pudimos enviar tu mensaje. Probá de nuevo o escribinos por WhatsApp.");
      }
    },
    onError: () => {
      whatsappWindow.current?.close();
      whatsappWindow.current = null;
      setError("Revisá los datos e intentá de nuevo.");
    },
  });
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutation.isPending) return;
    setError(null);
    whatsappWindow.current = reserveWhatsAppWindow();
    mutation.mutate({ data: form });
  }
  const whatsapp = whatsappUrl(settings.whatsapp_number, "¡Hola TA SALAO! Quiero hacer una consulta.");
  const itemClass =
    "flex items-center gap-4 rounded-md border bg-card p-4 transition-colors hover:border-primary";
  return (
    <SiteLayout>
      <PageHeader eyebrow="Contacto" title={t["contact.title"]} intro={t["contact.intro"]} />
      <section className="px-4 py-14 md:py-20">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2 md:gap-14">
          <div className="grid content-start gap-4">
            <a href={whatsapp} target="_blank" rel="noreferrer" className={itemClass}>
              <MessageCircle className="size-6 shrink-0 text-primary" />
              <span>
                <span className="block font-display text-lg">WhatsApp</span>
                <span className="block text-sm text-muted-foreground">Escribinos ahora</span>
              </span>
            </a>
            {settings.instagram_url && (
              <a href={settings.instagram_url} target="_blank" rel="noreferrer" className={itemClass}>
                <Instagram className="size-6 shrink-0 text-primary" />
                <span>
                  <span className="block font-display text-lg">Instagram</span>
                  <span className="block text-sm text-muted-foreground">Seguinos y escribinos</span>
                </span>
              </a>
            )}
            {settings.contact_email && (
              <a href={`mailto:${settings.contact_email}`} className={itemClass}>
                <Mail className="size-6 shrink-0 text-primary" />
                <span>
                  <span className="block font-display text-lg">Email</span>
                  <span className="block text-sm text-muted-foreground">{settings.contact_email}</span>
                </span>
              </a>
            )}
            {settings.phone && (
              <a href={`tel:${settings.phone.replace(/[^+0-9]/g, "")}`} className={itemClass}>
                <Phone className="size-6 shrink-0 text-primary" />
                <span>
                  <span className="block font-display text-lg">Teléfono</span>
                  <span className="block text-sm text-muted-foreground">{settings.phone}</span>
                </span>
              </a>
            )}
            {settings.address && (
              <div className={itemClass}>
                <MapPin className="size-6 shrink-0 text-primary" />
                <span>
                  <span className="block font-display text-lg">Ubicación</span>
                  <span className="block text-sm text-muted-foreground">{settings.address}</span>
                </span>
              </div>
            )}
            {settings.hours && (
              <div className={itemClass}>
                <Clock className="size-6 shrink-0 text-primary" />
                <span>
                  <span className="block font-display text-lg">Horarios</span>
                  <span className="block text-sm text-muted-foreground">{settings.hours}</span>
                </span>
              </div>
            )}
          </div>
          <div>
            {done ? (
              <div className="rounded-md border bg-card p-8 text-center">
                <p className="font-display text-2xl">¡Recibimos tu mensaje!</p>
                <p className="mt-3 text-muted-foreground">
                  Gracias por escribirnos. Te vamos a responder lo antes posible.
                </p>
                <Button variant="outline" size="lg" className="mt-6" onClick={() => setDone(false)}>
                  Enviar otro mensaje
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="c-name">Nombre</Label>
                  <Input
                    id="c-name"
                    required
                    minLength={2}
                    maxLength={100}
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="c-email">Email (opcional)</Label>
                    <Input
                      id="c-email"
                      type="email"
                      maxLength={255}
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="c-phone">Teléfono (opcional)</Label>
                    <Input
                      id="c-phone"
                      type="tel"
                      maxLength={40}
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="c-message">Mensaje</Label>
                  <Textarea
                    id="c-message"
                    required
                    maxLength={2000}
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>
                {error && (
                  <p role="alert" className="text-sm text-destructive">
                    {error}
                  </p>
                )}
                <Button type="submit" size="lg" disabled={mutation.isPending}>
                  {mutation.isPending ? "Enviando…" : "Enviar mensaje"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
