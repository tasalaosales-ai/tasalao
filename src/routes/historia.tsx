import { createFileRoute, Link } from "@tanstack/react-router";
import {
  cuatroSaboresImage as cuatroSabores,
  minaImage as mina,
} from "@/lib/remote-assets";
import { Reveal } from "@/components/site/Reveal";
import { RouteError, RouteNotFound } from "@/components/site/RouteStates";
import { PageHeader, SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { useSiteTexts } from "@/hooks/use-site-texts";
import { loadSite } from "@/lib/queries";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/historia")({
  loader: ({ context }) => loadSite(context.queryClient),
  head: () => ({
    meta: pageMeta(
      "Nuestra historia — TA SALAO",
      "Sales gourmet saborizadas elaboradas en Salta, Argentina, con sal seleccionada, especias, cítricos y vino Malbec.",
    ),
  }),
  component: Historia,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

function Historia() {
  const t = useSiteTexts();
  const pillars = [
    { title: t["story.pillar1_title"], text: t["story.pillar1_text"] },
    { title: t["story.pillar2_title"], text: t["story.pillar2_text"] },
    { title: t["story.pillar3_title"], text: t["story.pillar3_text"] },
    { title: t["story.pillar4_title"], text: t["story.pillar4_text"] },
  ];
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Nuestra historia"
        title={t["story.title"]}
        intro={t["story.intro"]}
      />
      {/* Sección reutilizada de la Home: bowl a la izquierda, texto a la derecha y sin el botón porque ya se está en Historia. */}
      <section className="px-4 py-14 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2 md:gap-16">
          <Reveal>
            <img
              src={mina.url}
              alt="Cristales de sal de mina"
              width={1280}
              height={960}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-md object-cover"
            />
          </Reveal>
          <Reveal>
            <h2 className="text-3xl md:text-5xl">{t["home.story_title"]}</h2>
            <p className="mt-6 whitespace-pre-line text-lg text-muted-foreground">
              {t["home.story_text"]}
            </p>
          </Reveal>
        </div>
      </section>
      {/* Banner diseñado a ancho completo del contenedor. El título "El sabor real de la naturaleza" ya va dentro de la imagen, por eso no se agrega como H2. */}
      <section className="px-4 pb-14 md:pb-20">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <img
              src={cuatroSabores.url}
              alt="Las cuatro sales TA SALAO: Vo Ve, Picante, Malbec y Cítrica"
              width={900}
              height={600}
              loading="lazy"
              className="aspect-[3/2] w-full rounded-md object-cover"
            />
          </Reveal>
        </div>
      </section>
      {/* Recuadros: cada uno es una caja independiente con borde propio y sin contenedor con overflow-hidden, para que el texto nunca se recorte. Contenedor más ancho (max-w-7xl) para quitar el espacio negro lateral. */}
      <section className="bg-surface px-4 py-14 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2">
          {pillars.map((pillar, i) => (
            <Reveal
              key={pillar.title}
              className="min-w-0 rounded-md border bg-card p-8 md:p-10"
            >
              <p className="font-display text-primary">0{i + 1}</p>
              <h3 className="mt-4 text-2xl">{pillar.title}</h3>
              <p className="mt-3 text-muted-foreground">{pillar.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
      {/* Cierre sin la foto real vieja: solo texto y botón. */}
      <section className="px-4 py-14 text-center md:py-20">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <h2 className="text-3xl md:text-5xl">{t["story.closing_title"]}</h2>
            <Button asChild size="lg" className="mt-8 h-12 px-8 text-base">
              <Link to="/sabores">Ver sabores</Link>
            </Button>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
