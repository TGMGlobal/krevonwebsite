import Image from "next/image";
import { site } from "@/content/site";
import { asset } from "@/lib/paths";

/**
 * The Krevon logo, always from the files in public/brand/.
 * `on` is the background it sits on; `layout` picks the horizontal
 * lockup (nav, tight spaces) or the stacked one (footer, large sizes).
 */
export function Logo({
  on = "black",
  layout = "horizontal",
  className = "",
  priority = false,
}: {
  on?: "black" | "offwhite";
  layout?: "horizontal" | "stacked";
  className?: string;
  priority?: boolean;
}) {
  // Only the stacked lockup and the avatar exist as SVG; the horizontal one is still artwork.
  const stacked = layout === "stacked";
  const ext = stacked ? "svg" : "png";

  return (
    <Image
      src={asset(`/brand/krevon-logo${stacked ? "-stacked" : ""}-on-${on}.${ext}`)}
      alt={site.name}
      width={stacked ? 244 : 1292}
      height={stacked ? 188 : 381}
      priority={priority}
      className={`w-auto ${className}`}
    />
  );
}
