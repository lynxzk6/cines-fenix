import { notFound } from "next/navigation";
import { ProposalHero } from "@/components/proposals/hero";
import { designs, isDesign } from "@/components/proposals/config";
import { MovieCatalog } from "@/components/movie-catalog";
import { Schedule } from "@/components/schedule";
import { Upcoming, Promotions, CinemaInfo } from "@/components/home-sections";
import { localDateKey } from "@/lib/dates";

export function generateStaticParams() { return designs.map(design => ({ design })); }
export default async function Proposal({ params }: { params: Promise<{ design: string }> }) {
  const { design } = await params;
  if (!isDesign(design)) notFound();
  return <><ProposalHero design={design} /><div className="art-location"><span>COMPLEJO MOLINO FÉNIX</span><span>Tu lugar para vivir el cine.</span><a href="#cartelera">EXPLORÁ LA CARTELERA ↓</a></div><MovieCatalog /><Schedule startDate={localDateKey()} /><Upcoming /><Promotions /><CinemaInfo /></>;
}
