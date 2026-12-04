import { Search, Menu, X, Coffee, Film, LogOut, Heart, Lightbulb, ShieldCheck } from "lucide-react";
import { useState, useEffect, FormEvent } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { SUPPORT_URL } from "@/lib/links";
import { AuthModal } from "@/components/AuthModal";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navLinks = [
  { label: "Inicio", href: "/" },
  { label: "Películas", href: "/peliculas" },
  { label: "Directores", href: "/directores" },
  { label: "Actores", href: "/actores" },
  { label: "Épocas", href: "/epocas" },
  { label: "Seriales", href: "/seriales" },
  { label: "Cortos", href: "/cortos" },
];

// Total de películas del catálogo: constante inyectada en build desde vite.config.ts (no se importa el catálogo en el bundle principal).
const movieCount = __MOVIE_COUNT__;
const movieCountWord = movieCount === 1 ? "película" : "películas";
const movieCountLabel = `${movieCount} ${movieCountWord}`;

const UserAvatar = ({ avatarUrl, name }: { avatarUrl?: string; name?: string }) => {
  const initials = name
    ? name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : "?";

  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt={name || "Usuario"}
        className="w-8 h-8 rounded-full object-cover border border-turquesa/30"
      />
    );
  }

  return (
    <div className="w-8 h-8 rounded-full bg-turquesa/20 border border-turquesa/30 flex items-center justify-center">
      <span className="text-turquesa text-xs font-semibold">{initials}</span>
    </div>
  );
};

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollOffset(Math.min(window.scrollY * 0.15, 8));
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (href: string) => {
    if (href === "/") return location.pathname === "/";
    return location.pathname.startsWith(href);
  };

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/peliculas?search=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  const handleSignOut = async () => {
    await signOut();
    toast.success("Sesión cerrada");
  };

  const displayName =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.email?.split("@")[0] ||
    "Usuario";

  const avatarUrl = user?.user_metadata?.avatar_url;

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between gap-4">

          {/* LOGO */}
          <Link to="/" className="flex items-center gap-2 group z-50 shrink-0">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-turquesa/10 overflow-hidden transition-transform duration-500 group-hover:scale-110">
              <Film className="w-5 h-5 text-turquesa relative z-10 transition-transform duration-700 ease-in-out group-hover:rotate-[360deg]" />
              <div className="absolute inset-0 bg-turquesa/20 blur-xl group-hover:bg-turquesa/40 transition-all duration-500" />
            </div>
            <span className="text-2xl font-serif font-bold text-white tracking-tight hidden sm:block">
              Cine<span className="text-turquesa">Cuba</span>
            </span>
            <span className="text-xl font-serif font-bold text-white tracking-tight sm:hidden">
              <span className="text-turquesa">CC</span>
            </span>
            <span
              className="ml-1 inline-flex items-baseline gap-1 px-2.5 xl:px-3 py-1 rounded-full border border-white/15 text-sm whitespace-nowrap"
              aria-label={movieCountLabel}
            >
              <span className="font-bold text-turquesa">{movieCount}</span>
              <span className="hidden xl:inline text-white/80">{movieCountWord}</span>
            </span>
          </Link>

          {/* ESCRITORIO: enlaces centrales */}
          <div
            className="hidden md:flex items-center gap-1 bg-white/5 rounded-full px-2 py-1 border border-white/5"
            style={{
              transform: `translateY(-${scrollOffset}px)`,
              transition: "transform 0.1s ease-out",
            }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className={`
                  px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-300
                  ${isActive(link.href)
                    ? "bg-turquesa/20 text-turquesa"
                    : "text-muted-foreground hover:text-white hover:bg-white/5"
                  }
                `}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* HERRAMIENTAS */}
          <div className="flex items-center gap-2 md:gap-3">

            {/* Buscador */}
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className={`
                p-2 rounded-full transition-colors
                ${isSearchOpen ? "text-turquesa bg-turquesa/10" : "text-muted-foreground hover:text-white hover:bg-white/10"}
              `}
              aria-label="Buscar"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Donación (solo escritorio) */}
            <a
              href={SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 px-4 py-2 bg-turquesa text-black rounded-full text-xs font-bold hover:bg-turquesa/90 transition-transform hover:scale-105"
            >
              <Coffee className="w-4 h-4" />
              <span>Apoyar</span>
            </a>

            {/* AUTH: solo cuando no está cargando */}
            {!loading && (
              user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="outline-none focus:ring-1 focus:ring-turquesa/50 rounded-full">
                      <UserAvatar avatarUrl={avatarUrl} name={displayName} />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    className="bg-card border border-hairline text-foreground min-w-[180px]"
                  >
                    <DropdownMenuLabel className="font-normal">
                      <p className="text-sm font-medium truncate">{displayName}</p>
                      {user.email && (
                        <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                      )}
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator className="bg-hairline" />
                    <DropdownMenuItem asChild>
                      <Link to="/favoritos" className="cursor-pointer gap-2 flex items-center">
                        <Heart className="w-4 h-4" />
                        Mis favoritos
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link to="/sugerir" className="cursor-pointer gap-2 flex items-center">
                        <Lightbulb className="w-4 h-4" />
                        Sugerir título
                      </Link>
                    </DropdownMenuItem>
                    {user.email === "enrique.barroso84@gmail.com" && (
                      <DropdownMenuItem asChild>
                        <Link to="/admin" className="cursor-pointer gap-2 flex items-center text-turquesa">
                          <ShieldCheck className="w-4 h-4" />
                          Panel admin
                        </Link>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator className="bg-hairline" />
                    <DropdownMenuItem
                      onClick={handleSignOut}
                      className="text-muted-foreground hover:text-foreground cursor-pointer gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      Cerrar sesión
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <button
                  onClick={() => setIsAuthModalOpen(true)}
                  className="hidden md:flex items-center px-4 py-2 text-xs font-medium text-muted-foreground border border-hairline hover:border-turquesa/40 hover:text-foreground transition-all duration-200"
                >
                  Entrar
                </button>
              )
            )}

            {/* Menú móvil */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-muted-foreground hover:text-white transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* BUSCADOR DESPLEGABLE */}
        <div
          className={`
            overflow-hidden transition-all duration-300 ease-in-out border-b border-white/5 bg-black/50
            ${isSearchOpen ? "max-h-20 opacity-100" : "max-h-0 opacity-0"}
          `}
        >
          <div className="container mx-auto px-6 py-4">
            <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Buscar película, director o año..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus={isSearchOpen}
                className="w-full bg-white/5 border border-white/10 rounded-full py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-turquesa/50 focus:ring-1 focus:ring-turquesa/50 transition-all"
              />
            </form>
          </div>
        </div>
      </nav>

      {/* MENÚ MÓVIL */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl md:hidden pt-24 px-6 animate-in fade-in slide-in-from-top-10 duration-200">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className={`
                  py-4 px-4 text-lg font-medium border-b border-white/5 transition-colors
                  ${isActive(link.href) ? "text-turquesa" : "text-white/80"}
                `}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            {/* Auth en móvil */}
            {!loading && (
              user ? (
                <>
                  <Link
                    to="/favoritos"
                    onClick={() => setIsMenuOpen(false)}
                    className="mt-2 py-4 px-4 flex items-center gap-3 text-lg font-medium text-white/80 border-b border-white/5 transition-colors hover:text-turquesa"
                  >
                    <Heart className="w-5 h-5" />
                    Mis favoritos
                  </Link>
                  <Link
                    to="/sugerir"
                    onClick={() => setIsMenuOpen(false)}
                    className="py-4 px-4 flex items-center gap-3 text-lg font-medium text-white/80 border-b border-white/5 transition-colors hover:text-turquesa"
                  >
                    <Lightbulb className="w-5 h-5" />
                    Sugerir título
                  </Link>
                  {user.email === "enrique.barroso84@gmail.com" && (
                    <Link
                      to="/admin"
                      onClick={() => setIsMenuOpen(false)}
                      className="py-4 px-4 flex items-center gap-3 text-lg font-medium text-turquesa border-b border-white/5 transition-colors"
                    >
                      <ShieldCheck className="w-5 h-5" />
                      Panel admin
                    </Link>
                  )}
                  <button
                    onClick={() => { handleSignOut(); setIsMenuOpen(false); }}
                    className="py-4 px-4 flex items-center gap-3 text-lg font-medium text-muted-foreground border-b border-white/5 transition-colors hover:text-white"
                  >
                    <UserAvatar avatarUrl={avatarUrl} name={displayName} />
                    <span>Cerrar sesión</span>
                  </button>
                </>
              ) : (
                <button
                  onClick={() => { setIsMenuOpen(false); setIsAuthModalOpen(true); }}
                  className="mt-2 py-4 px-4 text-lg font-medium text-muted-foreground border-b border-white/5 text-left transition-colors hover:text-white"
                >
                  Entrar
                </button>
              )
            )}

            <p className="mt-6 text-center text-xs text-muted-foreground">{movieCountLabel} en el catálogo</p>

            <a
              href={SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 py-3 px-4 flex items-center justify-center gap-2 bg-turquesa/10 text-turquesa rounded-lg font-bold border border-turquesa/20 hover:bg-turquesa/20 transition-colors"
            >
              <Coffee className="w-5 h-5" />
              Invítanos a un café
            </a>
          </div>
        </div>
      )}

      {/* MODAL DE AUTH */}
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </>
  );
};
