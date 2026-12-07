import type { Metadata } from "next";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import { EventsLegal, EVENTS_PRIVACY } from "@/components/home/events-legal";
import "@/styles/home/events.css";

const grotesk = Space_Grotesk({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600", "700"], variable: "--font-events-grotesk", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600", "700"], variable: "--font-events-dm", display: "swap" });

export const metadata: Metadata = { title: "Zásady ochrany osobních údajů | VeVit Events", alternates: { canonical: "./" } };

export default function Page() {
  return (
    <div className={`${grotesk.variable} ${dmSans.variable}`}>
      <EventsLegal doc={EVENTS_PRIVACY} />
    </div>
  );
}
