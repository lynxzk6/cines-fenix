import type { Metadata } from "next";
import { designNames, isDesign } from "@/components/proposals/config";

export async function generateMetadata({ params }: { params: Promise<{ design: string }> }): Promise<Metadata> {
  const { design } = await params;
  return { title: isDesign(design) ? designNames[design] : "Propuestas", icons: { icon: "/brand/identidad-A-v1/favicon.svg" } };
}
export default function ProposalLayout({ children }: { children: React.ReactNode }) { return children; }
