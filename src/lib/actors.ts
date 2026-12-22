import { actorsWithProfile, getActorProfileByName, type Actor } from "@/data/actors";
import type { Movie } from "@/data/movies";
import { isFeminine, withNationality } from "@/lib/people";

/** Fichas que se destacan primero en géneros y épocas, siempre que tengan alguna película en la lista. */
const FEATURED_ACTOR_IDS = ["ana-de-armas", "jorge-perugorria"];

/** Actores con ficha de una lista de películas: primero los destacados, después los que más películas tienen. */
export const getTopActors = (movies: Movie[], limit = 10): Actor[] => {
  const counts = new Map<string, number>();
  for (const movie of movies) {
    const ids = new Set(movie.cast?.map((c) => getActorProfileByName(c.name)?.id).filter((id): id is string => !!id));
    ids.forEach((id) => counts.set(id, (counts.get(id) ?? 0) + 1));
  }
  const featured = (actor: Actor) => Number(FEATURED_ACTOR_IDS.includes(actor.id));
  return actorsWithProfile
    .filter((actor) => counts.has(actor.id))
    .sort(
      (a, b) =>
        featured(b) - featured(a) || counts.get(b.id)! - counts.get(a.id)! || a.name.localeCompare(b.name, "es")
    )
    .slice(0, limit);
};

/** «Actor» o «Actriz» (ver `isFeminine`). */
export const actorRole = (person: { nationality: string }): string => (isFeminine(person) ? "Actriz" : "Actor");

/** «Actriz cubana», «Actor español»: para alt. */
export const actorRoleLabel = (person: { nationality: string }): string => withNationality(actorRole(person), person);
