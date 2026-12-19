import { notFound } from "next/navigation";
import { ArtSection } from "@/components/account/sections/art";
import { loadSessionFromCookies } from "@/lib/account-session";
import { isArtist } from "@/lib/art/access";
import { ArtUnavailableError, getArtOffers, getArtProfile } from "@/lib/art/store";
import { getOwnedPortfolio, type OwnedPortfolio } from "@/lib/art/portfolio";
import type { ArtOffer, ArtProfileView } from "@/lib/art/types";

export const dynamic = "force-dynamic";

// VeVit Art: umělecký profil a nabídky. Jen pro rank artist; ostatní dostanou 404 jako u konzole.
export default async function Page() {
  const session = await loadSessionFromCookies();
  if (!session || !(await isArtist(session.user.id))) notFound();

  let profile: ArtProfileView | null = null;
  let offers: ArtOffer[] = [];
  let portfolio: OwnedPortfolio | null = null;
  let unavailable = false;
  try {
    profile = await getArtProfile(session.user.id);
    if (profile?.publicNick) offers = await getArtOffers(profile.publicNick);
    if (profile?.status === "accepted") portfolio = await getOwnedPortfolio(session.user.id);
  } catch (error) {
    if (!(error instanceof ArtUnavailableError)) throw error;
    console.error("[art] load failed", error.message);
    unavailable = true;
  }

  return <ArtSection profile={profile} offers={offers} portfolio={portfolio} unavailable={unavailable} />;
}
