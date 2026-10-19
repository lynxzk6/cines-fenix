import MoviePage from "@/app/peliculas/[slug]/page";
import { movies } from "@/data/movies";
import { designs, isDesign } from "@/components/proposals/config";
import { notFound } from "next/navigation";
export { generateMetadata } from "@/app/peliculas/[slug]/page";
export function generateStaticParams() { return designs.flatMap(design => movies.map(movie => ({ design, slug: movie.id }))); }
export default async function ProposalMovie({ params }: { params: Promise<{ design: string; slug: string }> }) {
  const values = await params;
  if (!isDesign(values.design)) notFound();
  return <MoviePage params={Promise.resolve({ slug: values.slug })} />;
}
