import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalDocPage } from "@/components/legal/legal-page";
import { LEGAL_DOCS, legalDoc } from "@/lib/legal";

export const dynamicParams = false;

export function generateStaticParams() {
  return LEGAL_DOCS.map((d) => ({ doc: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ doc: string }> }): Promise<Metadata> {
  const doc = legalDoc((await params).doc);
  return doc ? { title: doc.title, description: doc.lead, alternates: { canonical: "./" } } : {};
}

export default async function Page({ params }: { params: Promise<{ locale: string; doc: string }> }) {
  const { locale, doc: slug } = await params;
  const doc = legalDoc(slug);
  if (!doc) notFound();
  return <LegalDocPage doc={doc} locale={locale} />;
}
