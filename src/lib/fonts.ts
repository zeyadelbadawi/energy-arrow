import { Readex_Pro } from "next/font/google";

/** One Readex Pro instance for every root layout, so pages preload only the files they use. */
export const readex = Readex_Pro({
  subsets: ["arabic", "latin"],
  axes: ["HEXP"],
  display: "swap",
  variable: "--font-readex",
  fallback: ["Alexandria", "Tahoma", "system-ui", "sans-serif"],
});
