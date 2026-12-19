import { useMutation, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { MapPin, Store } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { comercioImage as comercio } from "@/lib/remote-assets";
import { RouteError, RouteNotFound } from "@/components/site/RouteStates";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { whatsappUrl } from "@/lib/format";
import {
  openSavedInquiry,
  reserveWhatsAppWindow,
  wholesaleWhatsAppUrl,
  type WholesaleInquiry,
} from "@/lib/inquiry-whatsapp";
import { useSiteTexts } from "@/hooks/use-site-texts";
import { loadSite, settingsQuery } from "@/lib/queries";
import { pageMeta } from "@/lib/seo";
import { submitWholesale } from "@/lib/store.functions";

const audiences = ["Distribuidores", "Restaurantes", "Almacenes gourmet", "Comercios"];

const distributors: { name: string; addresses: { label: string; mapsQuery?: string; mapsUrl?: string }[] }[] = [
  { name: "Don Sanca", addresses: [{ label: "Juan Carlos Dávalos 1450, Villa San Lorenzo", mapsQuery: "Don Sanca, Juan Carlos Dávalos 1450, Villa San Lorenzo, Salta" }] },
  {
    name: "Orgánica Greenstore",
    addresses: [
      { label: "Av. Yerba Buena, Complejo Garden Mall, Local 19, San Lorenzo Chico", mapsQuery: "Orgánica Greenstore, Av. Yerba Buena, Complejo Garden Mall, San Lorenzo Chico, Salta" },
      { label: "Av. Gral. San Martín 866, Centro Comercial Plaza, Villa San Lorenzo", mapsUrl: "https://maps.app.goo.gl/BLFq2uodCQPJaNfv6" },
    ],
  },
  {
    name: "Supermarket Vía Aurelia",
    addresses: [{ label: "Centro Comercial SLA 5.0, Local 24, Vía Aurelia", mapsQuery: "Supermarket Vía Aurelia, Centro Comercial SLA 5.0, Vía Aurelia, Salta" }],
  },
  { name: "Mini Market El Prado", addresses: [{ label: "Barrio Privado El Prado", mapsQuery: "Mini Market El Prado, Barrio Privado El Prado, Salta" }] },
  { name: "Del Valle Carnes Premium", addresses: [{ label: "Av. Roberto Romero 3655, Salta", mapsQuery: "Del Valle Carnes Premium, Av. Roberto Romero 3655, Salta" }] },
  { name: "Barú Tienda Saludable", addresses: [{ label: "Almte. Brown 311, Salta", mapsQuery: "Barú Tienda Saludable, Almte. Brown 311, Salta" }] },
  { name: "La Tienda Parador El Tipal", addresses: [{ label: "El Tipal, Salta", mapsUrl: "https://maps.app.goo.gl/uWAtUDziX1oj8n4h8" }] },
];

const empty = {
  business_name: "",
  contact_name: "",
  business_type: "",
  city: "",
  phone: "",
  email: "",
  message: "",
};

export const Route = createFileRoute("/comercios")({
  loader: ({ context }) => loadSite(context.queryClient),
  head: () => ({
    meta: pageMeta(
      "Ventas mayoristas para comercios — TA SALAO",
      "Distribuidores, restaurantes y almacenes gourmet: pedí la lista de precios mayorista de TA SALAO.",
    ),
  }),
  component: Comercios,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

function Comercios() {
  const { data: settings } = useSuspenseQuery(settingsQuery);
  const t = useSiteTexts();
  const [form, setForm] = useState(empty);
  const [wantsList, setWantsList] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const whatsappWindow = useRef<Window | null>(null);
  const send = useServerFn(submitWholesale);
  const mutation = useMutation({
    mutationFn: (variables: { data: WholesaleInquiry & { wants_price_list: boolean } }) => send(variables),
    onSuccess: (result, variables) => {
      if (result.ok) {
        setDone(true);
        setForm(empty);
        setWantsList(false);
        openSavedInquiry(whatsappWindow.current, wholesaleWhatsAppUrl(variables.data));
        whatsappWindow.current = null;
      } else {
        whatsappWindow.current?.close();
        whatsappWindow.current = null;
        setError("No pudimos enviar tu consulta. Probá de nuevo o escribinos por WhatsApp.");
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
    mutation.mutate({ data: { ...form, wants_price_list: wantsList } });
  }
  function field(key: keyof typeof empty) {
    return {
      id: "w-" + key,
      value: form[key],
      onChange: (e: { target: { value: string } }) => setForm({ ...form, [key]: e.target.value }),
    };
  }
  const whatsapp = whatsappUrl(
    settings.whatsapp_number,
    "¡Hola TA SALAO! Tengo un comercio y quiero información de venta mayorista.",
  );
  return (
    <SiteLayout>
      <section className="relative isolate overflow-hidden border-b">
        <img src={comercio} alt="" fetchPriority="high" width={1280} height={960} className="absolute inset-0 -z-20 size-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-background/80" />
        <div className="mx-auto max-w-4xl px-4 py-24 text-center md:py-32">
          <p className="eyebrow">Ventas mayoristas</p>
          <h1 className="mt-4 text-4xl sm:text-5xl md:text-6xl">{t["wholesale.title"]}</h1>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button size="lg" className="h-12 px-8 text-base" onClick={() => setWantsList(true)}>
              <a href="#consulta">Solicitar lista de precios</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 bg-background/40 px-8 text-base backdrop-blur-sm">
              <a href={whatsapp} target="_blank" rel="noreferrer">
                Escribir por WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>
      <section className="px-4 py-14 md:py-20">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-14">
          <div>
            <h2 className="text-3xl md:text-4xl">{t["wholesale.why_title"]}</h2>
            <ul className="mt-8 grid gap-3">
              {audiences.map((audience) => (
                <li key={audience} className="flex items-center gap-3 rounded-md border bg-card p-4">
                  <Store className="size-5 shrink-0 text-primary" />
                  {audience}
                </li>
              ))}
            </ul>
            <p className="mt-8 whitespace-pre-line text-muted-foreground">{t["wholesale.info"]}</p>
          </div>
          <div id="consulta" className="scroll-mt-24 rounded-md border bg-card p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl">{t["wholesale.form_title"]}</h2>
            {done ? (
              <div className="mt-6 text-center">
                <p className="font-display text-2xl">¡Recibimos tu consulta!</p>
                <p className="mt-3 text-muted-foreground">
                  Si preferís, también podés escribirnos directo por WhatsApp.
                </p>
                <Button variant="outline" size="lg" className="mt-6" onClick={() => setDone(false)}>
                  Enviar otra consulta
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="w-business_name">Nombre del comercio</Label>
                  <Input {...field("business_name")} required minLength={2} maxLength={150} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="w-contact_name">Tu nombre</Label>
                  <Input {...field("contact_name")} required minLength={2} maxLength={100} />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="w-business_type">Rubro</Label>
                    <Input {...field("business_type")} maxLength={100} placeholder="Restaurante, almacén…" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="w-city">Ciudad</Label>
                    <Input {...field("city")} maxLength={100} />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="w-phone">Teléfono / WhatsApp</Label>
                  <Input {...field("phone")} type="tel" required minLength={5} maxLength={40} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="w-email">Email (opcional)</Label>
                  <Input {...field("email")} type="email" maxLength={255} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="w-message">Mensaje (opcional)</Label>
                  <Textarea {...field("message")} maxLength={2000} rows={3} />
                </div>
                <div className="flex items-center gap-3">
                  <Checkbox
                    id="w-list"
                    checked={wantsList}
                    onCheckedChange={(v) => setWantsList(v === true)}
                  />
                  <Label htmlFor="w-list">Quiero recibir la lista de precios</Label>
                </div>
                {error && (
                  <p role="alert" className="text-sm text-destructive">
                    {error}
                  </p>
                )}
                <Button type="submit" size="lg" disabled={mutation.isPending}>
                  {mutation.isPending ? "Enviando…" : "Enviar consulta"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
      <section className="border-t px-4 py-14 md:py-20">
        <div className="mx-auto max-w-5xl">
          <p className="eyebrow">Distribuidores</p>
          <h2 className="mt-3 text-3xl md:text-4xl">Dónde encontrar TA SALAO</h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Encontrá nuestras sales gourmet en estos comercios.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {distributors.map((distributor) => (
              <article key={distributor.name} className="rounded-md border bg-card p-6">
                <Store className="size-6 text-primary" aria-hidden="true" />
                <h3 className="mt-4 text-xl">{distributor.name}</h3>
                <ul className="mt-3 grid gap-2">
                  {distributor.addresses.map((address) => (
                    <li
                      key={address.label}
                      className="text-sm leading-relaxed text-muted-foreground"
                    >
                      <a href={address.mapsUrl ?? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.mapsQuery ?? address.label)}`} target="_blank" rel="noopener" className="flex items-start gap-2 hover:underline"> <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{address.label}</span> </a>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
