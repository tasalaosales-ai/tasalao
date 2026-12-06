import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { ProductCard } from "@/components/site/ProductCard";
import { RouteError, RouteNotFound } from "@/components/site/RouteStates";
import { PageHeader, SiteLayout } from "@/components/site/SiteLayout";
import { loadSite, productsQuery, settingsQuery } from "@/lib/queries";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/sabores")({
  loader: ({ context }) => loadSite(context.queryClient),
  head: () => ({
    meta: pageMeta(
      "Sabores y tienda — TA SALAO",
      "Elegí tus sales gourmet TA SALAO, armá tu pedido y finalizalo por WhatsApp.",
    ),
  }),
  component: Sabores,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

function Sabores() {
  const { data: products } = useSuspenseQuery(productsQuery);
  const { data: settings } = useSuspenseQuery(settingsQuery);
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Tienda"
        title="Nuestros sabores"
        intro="Elegí tus sales, sumalas al carrito y finalizá el pedido por WhatsApp."
      />
      <section className="px-4 py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {products.length === 0 ? (
            <p className="col-span-full text-center text-muted-foreground">Pronto vas a ver acá nuestros sabores.</p>
          ) : (
            products.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                whatsapp={settings.whatsapp_number}
                badge={settings.product_badge}
              />
            ))
          )}
        </div>
      </section>
    </SiteLayout>
  );
}
