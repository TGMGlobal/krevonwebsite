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
  const stacked = layout === "stacked";

  return (
    <Image
      src={asset(`/brand/krevon-logo${stacked ? "-stacked" : ""}-on-${on}.png`)}
      alt={site.name}
      width={stacked ? 1018 : 1292}
      height={stacked ? 786 : 381}
      priority={priority}
      className={`w-auto ${className}`}
    />
  );
}
