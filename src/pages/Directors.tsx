import { useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { directors } from "@/data/directors";
import { movies } from "@/data/movies";
import { SEO } from "@/components/SEO";
import { sagas } from "@/data/sagas";
import { directorRoleLabel, sagasOfDirector, sortByMovieCount } from "@/lib/directors";
import { normalizeText } from "@/lib/text";

// Se calcula una vez con los datos (también en el prerender): más películas primero, desempate alfabético.
const rankedDirectors = sortByMovieCount(directors, movies);

/** «3 Películas», «1 Película · 2 Sagas»; sin obras en el catálogo, «Ficha biográfica». */
const worksLabel = (name: string, movieCount: number): string => {
  const sagaCount = sagasOfDirector(sagas, name).length;
  const parts = [
    ...(movieCount ? [`${movieCount} ${movieCount === 1 ? "Película" : "Películas"}`] : []),
    ...(sagaCount ? [`${sagaCount} ${sagaCount === 1 ? "Saga" : "Sagas"}`] : []),
  ];
  return parts.join(" · ") || "Ficha biográfica";
};

const Directors = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDirectors = rankedDirectors.filter(({ director }) =>
    normalizeText(director.name).includes(normalizeText(searchQuery))
  );

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Directores"
        description="Conoce a los grandes directores del cine cubano. Biografías, filmografías y trayectorias de los cineastas más importantes de Cuba."
        url="https://cine-cubano.com/directores"
      />
      <div className="container mx-auto px-6 lg:px-12 pt-32 pb-16">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <h1 className="font-serif text-4xl md:text-5xl font-bold">Directores</h1>
          
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Buscar director..."
              className="pl-10 bg-secondary border-hairline focus:border-turquesa transition-colors"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
          {filteredDirectors.map(({ director, movieCount }) => {
            // movieCount: películas del catálogo de este director (misma lógica que su ficha)
            return (
              <Link key={director.id} to={`/director/${director.id}`} className="group block">
                <article className="space-y-4">
                  <div className="aspect-[3/4] overflow-hidden bg-secondary relative rounded-xl ring-2 ring-transparent ring-offset-2 ring-offset-background transition-shadow duration-200 group-hover:ring-marfil">
                    {director.photo ? (
                      <img
                        src={director.photo} loading="lazy" decoding="async" width={450} height={600}
                        alt={`${director.name} - ${directorRoleLabel(director)}`}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-turquesa/20 to-background flex items-center justify-center">
                        <span className="font-serif text-6xl text-turquesa/60">
                          {director.name.charAt(0)}
                        </span>
                      </div>
                    )}
                    
                    {/* Overlay al pasar el mouse */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="text-white border border-white/50 px-4 py-2 text-sm tracking-widest uppercase backdrop-blur-sm">
                        Ver Perfil
                      </span>
                    </div>
                  </div>

                  <div className="text-center">
                    <h3 className="font-serif text-xl font-semibold group-hover:text-turquesa transition-colors">
                      {director.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {/* Aquí mostramos el número real calculado */}
                      {worksLabel(director.name, movieCount)}
                    </p>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Directors;