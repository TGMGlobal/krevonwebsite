import type { Metadata } from "next";
import { Saira_Extra_Condensed, Montserrat, Caveat } from "next/font/google";
import "../../styles/v3.css";

const sairaExtraCondensed = Saira_Extra_Condensed({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  variable: "--font-saira-xc",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Krevon v3 sandbox",
  robots: { index: false, follow: false },
};

export default function V3Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div
      data-krevon="v3"
      className={`${sairaExtraCondensed.variable} ${montserrat.variable} ${caveat.variable}`}
      style={{
        // Fonts loaded by next/font win over the fallback stacks in v2.css.
        ["--kv-display" as string]: `var(--font-saira-xc), "Oswald", "Arial Narrow", sans-serif`,
        ["--kv-body" as string]: `var(--font-montserrat), "Helvetica Neue", Arial, sans-serif`,
        ["--kv-script" as string]: `var(--font-caveat), cursive`,
      }}
    >
      {children}
    </div>
  );
}
