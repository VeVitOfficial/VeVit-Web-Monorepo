import type { Metadata } from "next";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import { EventsPage } from "@/components/home/events-page";
import "@/styles/home/events.css";

// Fonty landing page VeVit Events (Space Grotesk pro display, DM Sans pro text).
// Loadery musejí být přiřazené do const v module scope (požadavek next/font).
const grotesk = Space_Grotesk({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-events-grotesk",
  display: "swap",
});
const dmSans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-events-dm",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VeVit Events — eventy s jasným plánem a vlastním rukopisem",
  description:
    "VeVit Events plánuje, připravuje a koordinuje společenské, školní, firemní i komunitní akce v Praze a okolí.",
  alternates: { canonical: "./" },
};

export default function EventsRoute() {
  return (
    <div className={`${grotesk.variable} ${dmSans.variable}`}>
      <EventsPage />
    </div>
  );
}
