import { useState, useMemo, useEffect } from "react";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { normalizeText } from "@/lib/text";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
// IMPORTANTE: Solo importamos el tipo, NO los datos
import type { Movie, Genre } from "@/data/movies";
import { getGenreCounts } from "@/data/movies/genres";
import { directorList, directorLabel } from "@/lib/directors";

interface MovieSearchProps {
  movies: Movie[]; // Nueva prop para recibir las películas reales
  onFilteredMovies: (movies: Movie[]) => void;
}

export const MovieSearch = ({ movies, onFilteredMovies }: MovieSearchProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState<string>("all");
  const [selectedYear, setSelectedYear] = useState<string>("all");
  const [selectedDirector, setSelectedDirector] = useState<string>("all");

  // Géneros del vocabulario cerrado (genres.ts), en su orden, solo los que tienen películas, con recuento
  const genres = useMemo(() => getGenreCounts(movies), [movies]);

  // Calcular años únicos
  const years = useMemo(() => {
    const allYears = movies.map((movie) => movie.year);
    return [...new Set(allYears)].sort((a, b) => b - a);
  }, [movies]);

  // Calcular directores únicos
  const directors = useMemo(() => {
    const allDirectors = movies.flatMap((movie) => directorList(movie.director));
    return [...new Set(allDirectors)].sort();
  }, [movies]);

  // Filtrar usando la prop 'movies'
  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const matchesSearch =
        searchQuery === "" ||
        normalizeText(movie.title).includes(normalizeText(searchQuery)) ||
        normalizeText(directorLabel(movie.director)).includes(normalizeText(searchQuery)) ||
        normalizeText(movie.synopsis).includes(normalizeText(searchQuery));

      const matchesGenre =
        selectedGenre === "all" || movie.genre.includes(selectedGenre as Genre);

      const matchesYear =
        selectedYear === "all" || movie.year.toString() === selectedYear;

      const matchesDirector =
        selectedDirector === "all" || directorList(movie.director).includes(selectedDirector);

      return matchesSearch && matchesGenre && matchesYear && matchesDirector;
    });
  }, [movies, searchQuery, selectedGenre, selectedYear, selectedDirector]);

  // Notificar al padre cuando cambian los filtros
  useEffect(() => {
    onFilteredMovies(filteredMovies);
  }, [filteredMovies, onFilteredMovies]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedGenre("all");
    setSelectedYear("all");
    setSelectedDirector("all");
  };

  const hasActiveFilters =
    searchQuery !== "" ||
    selectedGenre !== "all" ||
    selectedYear !== "all" ||
    selectedDirector !== "all";

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Buscar por título, director o sinopsis..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-12 pr-4 py-6 bg-secondary border-hairline text-foreground placeholder:text-muted-foreground focus:ring-1 focus:ring-turquesa focus:border-turquesa"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Filters Row */}
      <div className="flex flex-wrap items-center gap-4">
        {/* Genre Filter */}
        <Select value={selectedGenre} onValueChange={setSelectedGenre}>
          <SelectTrigger className="w-full sm:w-[160px] bg-secondary border-hairline text-foreground focus:ring-1 focus:ring-turquesa">
            <SelectValue placeholder="Género" />
          </SelectTrigger>
          <SelectContent className="bg-card border-hairline">
            <SelectItem value="all" className="text-foreground focus:bg-secondary focus:text-foreground">
              Todos los géneros
            </SelectItem>
            {genres.map(({ genre, count }) => (
              <SelectItem 
                key={genre} 
                value={genre}
                className="text-foreground focus:bg-secondary focus:text-foreground"
              >
                {genre} ({count})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Year Filter */}
        <Select value={selectedYear} onValueChange={setSelectedYear}>
          <SelectTrigger className="w-full sm:w-[140px] bg-secondary border-hairline text-foreground focus:ring-1 focus:ring-turquesa">
            <SelectValue placeholder="Año" />
          </SelectTrigger>
          <SelectContent className="bg-card border-hairline">
            <SelectItem value="all" className="text-foreground focus:bg-secondary focus:text-foreground">
              Todos los años
            </SelectItem>
            {years.map((year) => (
              <SelectItem 
                key={year} 
                value={year.toString()}
                className="text-foreground focus:bg-secondary focus:text-foreground"
              >
                {year}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Director Filter */}
        <Select value={selectedDirector} onValueChange={setSelectedDirector}>
          <SelectTrigger className="w-full sm:w-[200px] bg-secondary border-hairline text-foreground focus:ring-1 focus:ring-turquesa">
            <SelectValue placeholder="Director" />
          </SelectTrigger>
          <SelectContent className="bg-card border-hairline">
            <SelectItem value="all" className="text-foreground focus:bg-secondary focus:text-foreground">
              Todos los directores
            </SelectItem>
            {directors.map((director) => (
              <SelectItem 
                key={director} 
                value={director}
                className="text-foreground focus:bg-secondary focus:text-foreground"
              >
                {director}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Clear Filters Button */}
        {hasActiveFilters && (
          <Button
            variant="ghost"
            onClick={clearFilters}
            className="text-muted-foreground hover:text-foreground hover:bg-secondary"
          >
            <X className="w-4 h-4 mr-2" />
            Limpiar filtros
          </Button>
        )}
      </div>

      {/* Results count */}
      {hasActiveFilters && (
        <p className="text-sm text-muted-foreground">
          {filteredMovies.length === 0 ? (
            "No se encontraron películas"
          ) : filteredMovies.length === 1 ? (
            "1 película encontrada"
          ) : (
            `${filteredMovies.length} películas encontradas`
          )}
        </p>
      )}
    </div>
  );
};