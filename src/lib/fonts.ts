import { Cairo, Readex_Pro } from "next/font/google";

/*
 * Arabic script is set in Cairo across the site; Latin text on English pages keeps Readex Pro.
 * One instance of each for every root layout, so pages preload only the files they use.
 */
export const cairo = Cairo({
  subsets: ["arabic", "latin"],
  display: "swap",
  variable: "--font-cairo",
  fallback: ["Tahoma", "system-ui", "sans-serif"],
});

export const readex = Readex_Pro({
  subsets: ["latin"],
  axes: ["HEXP"],
  display: "swap",
  variable: "--font-readex",
  fallback: ["system-ui", "sans-serif"],
});

/** Both font variables, for the <html> element. */
export const fontVars = `${cairo.variable} ${readex.variable}`;
