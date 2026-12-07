import type { Metadata } from "next";
import { LegalIndexPage } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Právní informace",
  description: "Provozovatel VeVit, podmínky služeb, ochrana osobních údajů a cookies.",
  alternates: { canonical: "./" },
};

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  return <LegalIndexPage locale={(await params).locale} />;
}
