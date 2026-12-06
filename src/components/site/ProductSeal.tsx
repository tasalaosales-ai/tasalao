import { sealImage as seal } from "@/lib/remote-assets";

/**
 * The owner's "Sin gluten" seal stands in for the badge text only
 * while that text says exactly that.
 */
export function isGlutenFreeBadge(badge: string): boolean {
  return badge.trim().toLowerCase() === "sin gluten";
}

export function GlutenFreeSeal({ className }: { className?: string }) {
  return <img src={seal.url} alt="Sin gluten" width={400} height={400} loading="lazy" className={className} />;
}
