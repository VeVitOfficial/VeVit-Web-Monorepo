import { StartPage } from "@/components/start/StartPage";

// Záloha bez proxy: / se normálně přepisuje na /start/<locale> (src/proxy.ts),
// takže tuto stránku dostane jen prostředí, kde proxy neběží.
export default function Page() {
  return <StartPage locale="cs" />;
}
