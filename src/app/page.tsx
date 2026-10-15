import { Hero } from "@/components/hero";
import { MovieCatalog } from "@/components/movie-catalog";
import { Schedule } from "@/components/schedule";
import { Upcoming, Promotions, CinemaInfo } from "@/components/home-sections";
import { localDateKey } from "@/lib/dates";

export default function Home() {
  return <><Hero /><MovieCatalog /><Schedule startDate={localDateKey()} /><Upcoming /><Promotions /><CinemaInfo /></>;
}
