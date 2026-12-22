import { Link } from "react-router-dom";
import type { Actor } from "@/data/actors";

/** Lista de enlaces a fichas de actores (páginas de género y de época). */
export const ActorLinks = ({ actors }: { actors: Actor[] }) => (
  <ul className="flex flex-wrap gap-3">
    {actors.map((actor) => (
      <li key={actor.id}>
        <Link
          to={`/actor/${actor.id}`}
          className="inline-block rounded-full border border-hairline px-4 py-2 text-sm text-muted-foreground hover:text-turquesa hover:border-turquesa/50 transition-colors"
        >
          {actor.name}
        </Link>
      </li>
    ))}
  </ul>
);
