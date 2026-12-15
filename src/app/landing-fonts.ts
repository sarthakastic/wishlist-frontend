import { Geist, Instrument_Serif } from "next/font/google";

// Fonts for the acid-lime design. Also declared on <html>, so dialogs and menus
// opened from lime pages (rendered outside the page wrapper) can use them
const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const landingFontVariables = `${geist.variable} ${instrumentSerif.variable}`;
