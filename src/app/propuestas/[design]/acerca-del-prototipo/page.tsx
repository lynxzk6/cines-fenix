import About from "@/app/acerca-del-prototipo/page";
import { designs, isDesign } from "@/components/proposals/config";
import { notFound } from "next/navigation";
export function generateStaticParams() { return designs.map(design => ({ design })); }
export default async function ProposalAbout({ params }: { params: Promise<{ design: string }> }) {
  if (!isDesign((await params).design)) notFound();
  return <About />;
}
