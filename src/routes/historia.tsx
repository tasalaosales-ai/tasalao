import { createFileRoute, Link } from "@tanstack/react-router";
import {
  cuatroSaboresHistoriaImage as cuatroSabores,
  historia4Image as historia4,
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
      <PageHeader eyebrow="Nuestra historia" title={t["story.title"]} intro={t["story.intro"]} />
      <section className="px-4 py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-16">
          <Reveal>
            <img src={historia4.url} alt="Las cuatro sales TA SALAO: Malbec, Vo Ve, Cítrica y Picante" width={1376} height={832} className="aspect-[1376/832] w-full rounded-md object-cover" />
          </Reveal>
          <Reveal>
            <h2 className="text-3xl md:text-5xl">{t["story.section_title"]}</h2>
            <p className="mt-6 whitespace-pre-line text-lg text-muted-foreground">{t["story.section_text"]}</p>
          </Reveal>
        </div>
      </section>
      <section className="bg-surface px-4 py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-px overflow-hidden rounded-md border bg-border sm:grid-cols-2">
          {pillars.map((pillar, i) => (
            <Reveal key={pillar.title} className="bg-card p-8 md:p-10">
              <p className="font-display text-primary">0{i + 1}</p>
              <h3 className="mt-4 text-2xl">{pillar.title}</h3>
              <p className="mt-3 text-muted-foreground">{pillar.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="px-4 py-14 text-center md:py-20">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <img src={cuatroSabores.url} alt="Las cuatro sales TA SALAO" width={900} height={600} loading="lazy" className="aspect-[3/2] w-full rounded-md object-cover" />
            <h2 className="mt-10 text-3xl md:text-5xl">{t["story.closing_title"]}</h2>
            <Button asChild size="lg" className="mt-8 h-12 px-8 text-base">
              <Link to="/sabores">Ver sabores</Link>
            </Button>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
