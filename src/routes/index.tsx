import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  comercioImage as comercio,
  cuatroSaboresImage as cuatroSabores,
  heroImage as hero,
  logoImage as logo,
  minaImage as mina,
} from "@/lib/remote-assets";
import { ProductCard } from "@/components/site/ProductCard";
import { GlutenFreeSeal, isGlutenFreeBadge } from "@/components/site/ProductSeal";
import { Reveal } from "@/components/site/Reveal";
import { RouteError, RouteNotFound } from "@/components/site/RouteStates";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { useSiteTexts } from "@/hooks/use-site-texts";
import { loadSite, productsQuery, settingsQuery } from "@/lib/queries";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/")({
  loader: ({ context }) => loadSite(context.queryClient),
  head: () => ({
    meta: pageMeta(
      "TA SALAO — Sales gourmet premium",
      "El toque que transforma tus comidas: sal de mina saborizada, de Salta, Argentina. Comprá por WhatsApp.",
    ),
  }),
  component: Index,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

function Index() {
  const { data: products } = useSuspenseQuery(productsQuery);
  const { data: settings } = useSuspenseQuery(settingsQuery);
  const t = useSiteTexts();
  return (
    <SiteLayout>
      <section className="relative isolate overflow-hidden">
        <img src={hero} alt="" fetchPriority="high" width={1600} height={1104} className="absolute inset-0 -z-20 size-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/75 to-background/40" />
        <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-4xl flex-col items-center justify-center px-4 py-24 text-center">
          <img src={logo} alt="TA SALAO, Sales Gourmet Premium, Salta, Argentina" width={520} height={232} className="h-32 w-auto animate-rise md:h-44" />
          <h1 className="mt-10 animate-rise text-4xl [animation-delay:150ms] sm:text-5xl md:text-7xl">{t["home.hero_title"]}</h1>
          <p className="mt-6 max-w-xl animate-rise whitespace-pre-line text-lg text-foreground/85 [animation-delay:300ms]">{t["home.hero_text"]}</p>
          <div className="mt-10 flex w-full animate-rise flex-col gap-3 [animation-delay:450ms] sm:w-auto sm:flex-row">
            <Button asChild size="lg" className="h-12 px-8 text-base">
              <Link to="/sabores">Comprar ahora</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 bg-background/40 px-8 text-base backdrop-blur-sm">
              <a href="#sabores">Descubrir sabores</a>
            </Button>
          </div>
        </div>
      </section>
      <section id="sabores" className="scroll-mt-20 px-4 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Nuestros sabores</p>
            <h2 className="mt-4 text-3xl md:text-5xl">{t["home.flavors_title"]}</h2>
            {isGlutenFreeBadge(settings.product_badge) ? (
              <GlutenFreeSeal className="mx-auto mt-6 size-24" />
            ) : (
              settings.product_badge && (
                <p className="mt-5 inline-block rounded-full border border-primary/50 px-4 py-1 text-sm uppercase tracking-widest text-primary">
                  {settings.product_badge}
                </p>
              )
            )}
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {products.map((product, index) => (
              <Reveal key={product.id} className="h-full">
                <ProductCard product={product} index={index} whatsapp={settings.whatsapp_number} badge={settings.product_badge} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="px-4 py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-16">
          <Reveal>
            <img src={mina.url} alt="Cristales de sal de mina" width={1280} height={960} loading="lazy" className="aspect-[4/3] w-full rounded-md object-cover" />
          </Reveal>
          <Reveal>
            <p className="eyebrow">Nuestra historia</p>
            <h2 className="mt-4 text-3xl md:text-5xl">{t["home.story_title"]}</h2>
            <p className="mt-6 whitespace-pre-line text-lg text-muted-foreground">{t["home.story_text"]}</p>
            <Button asChild variant="outline" size="lg" className="mt-8">
              <Link to="/historia">Conocé la historia</Link>
            </Button>
          </Reveal>
        </div>
      </section>
      <section className="px-4 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <img src={cuatroSabores.url} alt="Las cuatro sales TA SALAO: Vo Ve, Picante, Malbec y Cítrica" width={900} height={600} loading="lazy" className="aspect-[3/2] w-full rounded-md object-cover" />
          </Reveal>
        </div>
      </section>
      <section className="relative isolate overflow-hidden px-4 py-24 md:py-32">
        <img src={comercio} alt="" width={1280} height={960} loading="lazy" className="absolute inset-0 -z-20 size-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-background/80" />
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Para comercios</p>
          <h2 className="mt-4 text-3xl md:text-5xl">{t["home.wholesale_title"]}</h2>
          <p className="mx-auto mt-6 max-w-xl whitespace-pre-line text-lg text-foreground/85">{t["home.wholesale_text"]}</p>
          <Button asChild size="lg" className="mt-8 h-12 px-8 text-base">
            <Link to="/comercios">Quiero vender TA SALAO</Link>
          </Button>
        </Reveal>
      </section>
    </SiteLayout>
  );
}
