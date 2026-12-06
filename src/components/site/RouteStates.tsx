import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function RouteError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div className="flex min-h-[60svh] flex-col items-center justify-center px-4 py-20 text-center">
      <p className="font-display text-2xl">No pudimos cargar la página</p>
      <p className="mt-3 text-muted-foreground">Probá de nuevo en unos segundos.</p>
      <Button
        size="lg"
        className="mt-8"
        onClick={() => {
          void router.invalidate();
          reset();
        }}
      >
        Reintentar
      </Button>
    </div>
  );
}

export function RouteNotFound() {
  return (
    <div className="flex min-h-[60svh] flex-col items-center justify-center px-4 py-20 text-center">
      <p className="font-display text-2xl">Página no encontrada</p>
      <p className="mt-3 text-muted-foreground">La página que buscás no existe o cambió de lugar.</p>
      <Button asChild size="lg" className="mt-8">
        <Link to="/">Volver al inicio</Link>
      </Button>
    </div>
  );
}
