import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  createRootRouteWithContext,
  HeadContent,
  Link,
  Outlet,
  Scripts,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Toaster } from "@/components/ui/sonner";
import { supabase } from "@/integrations/supabase/client";
import { CartProvider } from "@/lib/cart-context";

// The Arboria font is served from the published Lovable site, because the
// font binary cannot be uploaded through the GitHub web editor.
const arboria = {
  url: "https://salaos-flavor-to-chat.lovable.app/__l5e/assets-v1/406af7da-9bc9-4687-b8a6-7549502025a9/Arboria-Book.woff2",
};

function NotFoundComponent() {
  return (
    <div className="flex min-h-[60svh] flex-col items-center justify-center px-4 py-20 text-center">
      <p className="font-display text-6xl">404</p>
      <p className="mt-4 font-display text-2xl">Página no encontrada</p>
      <p className="mt-3 text-muted-foreground">La página que buscás no existe o cambió de lugar.</p>
      <Link
        to="/"
        className="mt-8 inline-flex h-10 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90"
      >
        Volver al inicio
      </Link>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  console.error(error);
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-[60svh] flex-col items-center justify-center px-4 py-20 text-center">
      <p className="font-display text-2xl">No pudimos cargar la página</p>
      <p className="mt-3 text-muted-foreground">Algo salió mal. Probá de nuevo o volvé al inicio.</p>
      <p className="mt-3 max-w-xl break-all text-xs text-muted-foreground">
        {error instanceof Error ? `${error.name}: ${error.message}` : String(error)}
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => {
            void router.invalidate();
            reset();
          }}
          className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90"
        >
          Reintentar
        </button>
        <a
          href="/"
          className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground"
        >
          Volver al inicio
        </a>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "TA SALAO — Sales gourmet premium" },
      {
        name: "description",
        content: "Sales gourmet de mina saborizadas, de Salta, Argentina.",
      },
      { name: "author", content: "TA SALAO" },
      { name: "theme-color", content: "#1a1512" },
      { property: "og:site_name", content: "TA SALAO" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      {
        rel: "preload",
        href: arboria.url,
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="es-AR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();
  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      void router.invalidate();
    });
    return () => subscription.unsubscribe();
  }, [router]);
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <Outlet />
        <Toaster />
      </CartProvider>
    </QueryClientProvider>
  );
}
