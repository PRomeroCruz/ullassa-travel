import { Figtree, Gloock } from "next/font/google";

/** Serif de alto contraste para titulares: aporta el tono editorial de "viaje de autor". */
export const fontDisplay = Gloock({
  subsets: ["latin"],
  weight: "400",
  variable: "--ff-display",
  display: "swap",
});

/** Sans cálida y muy legible para textos, menús y formularios. */
export const fontBody = Figtree({
  subsets: ["latin"],
  variable: "--ff-body",
  display: "swap",
});
