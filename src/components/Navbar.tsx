import { Search, Menu, X, LogOut, Heart, Lightbulb, ShieldCheck } from "lucide-react";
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
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/85 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between gap-4">

          {/* LOGO + CONTADOR */}
          <div className="flex items-center gap-3 xl:gap-4 shrink-0 z-50">
            {/* Logo en dos piezas: el símbolo gira al pasar el ratón (efecto del diseño anterior),
                el texto queda fijo. motion-safe: sin giro si el usuario pide menos movimiento. */}
            <Link to="/" className="group flex items-center gap-1.5 rounded-md" aria-label="CineCuba, ir al inicio">
              <img
                src="/brand/cinecuba-symbol.svg"
                alt=""
                width={36}
                height={36}
                className="h-7 w-7 sm:h-8 sm:w-8 lg:h-9 lg:w-9 transition-transform duration-700 ease-in-out motion-safe:group-hover:rotate-[360deg] motion-safe:group-hover:scale-110"
              />
              <img
                src="/brand/cinecuba-wordmark-dark.svg"
                alt=""
                width={113}
                height={36}
                className="h-7 w-auto sm:h-8 lg:h-9"
              />
            </Link>
            <span aria-hidden="true" className="hidden sm:block h-7 w-px bg-white/20" />
            <span
              className="hidden sm:inline-flex items-baseline gap-1 px-3 py-1 rounded-full border border-turquesa/40 text-sm whitespace-nowrap"
              aria-label={movieCountLabel}
            >
              <span className="font-bold text-turquesa">{movieCount}</span>
              <span className="hidden xl:inline text-foreground/85">{movieCountWord}</span>
            </span>
          </div>

          {/* ESCRITORIO: enlaces centrales */}
          <div
            className="hidden md:flex items-center gap-0.5 lg:gap-1"
            style={{
              transform: `translateY(-${scrollOffset}px)`,
              transition: "transform 0.1s ease-out",
            }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`
                  px-3 lg:px-4 py-1.5 text-sm rounded-full transition-colors duration-200
                  ${isActive(link.href)
                    ? "bg-turquesa text-noche font-semibold"
                    : "text-foreground/80 hover:text-foreground hover:bg-white/10"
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
                ${isSearchOpen ? "text-turquesa bg-turquesa/10" : "text-foreground/80 hover:text-foreground hover:bg-white/10"}
              `}
              aria-label="Buscar"
              aria-expanded={isSearchOpen}
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Donación (solo escritorio) */}
            <a
              href={SUPPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 bg-coral text-noche rounded-full text-sm font-bold hover:bg-coral/90 transition-colors"
            >
              <Heart className="w-4 h-4 fill-current" aria-hidden="true" />
              <span>Apoyar</span>
            </a>

            {/* AUTH: solo cuando no está cargando */}
            {!loading && (
              user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="rounded-full" aria-label={`Cuenta de ${displayName}`}>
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
                  className="hidden md:inline-flex items-center px-4 py-2 text-sm font-semibold text-foreground border border-white/50 rounded-lg hover:border-white hover:bg-white/10 transition-colors duration-200"
                >
                  Entrar
                </button>
              )
            )}

            {/* Menú móvil */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-full text-foreground/80 hover:text-foreground transition-colors"
              aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* BUSCADOR DESPLEGABLE */}
        <div
          className={`
            overflow-hidden transition-all duration-300 ease-in-out border-b border-white/10 bg-background/95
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
                aria-label="Buscar en el catálogo"
                className="w-full bg-petroleo/60 border border-white/15 rounded-full py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus-visible:outline-none focus:border-turquesa focus:ring-1 focus:ring-turquesa transition-colors"
              />
            </form>
          </div>
        </div>
      </nav>

      {/* MENÚ MÓVIL */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background/[0.97] backdrop-blur-xl md:hidden pt-24 px-6 overflow-y-auto animate-in fade-in slide-in-from-top-10 duration-200">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`
                  py-4 px-4 text-lg border-b border-white/10 transition-colors
                  ${isActive(link.href) ? "text-turquesa font-semibold" : "text-foreground/85"}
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
                    className="mt-2 py-4 px-4 flex items-center gap-3 text-lg font-medium text-white/80 border-b border-white/10 transition-colors hover:text-turquesa"
                  >
                    <Heart className="w-5 h-5" />
                    Mis favoritos
                  </Link>
                  <Link
                    to="/sugerir"
                    onClick={() => setIsMenuOpen(false)}
                    className="py-4 px-4 flex items-center gap-3 text-lg font-medium text-white/80 border-b border-white/10 transition-colors hover:text-turquesa"
                  >
                    <Lightbulb className="w-5 h-5" />
                    Sugerir título
                  </Link>
                  {user.email === "enrique.barroso84@gmail.com" && (
                    <Link
                      to="/admin"
                      onClick={() => setIsMenuOpen(false)}
                      className="py-4 px-4 flex items-center gap-3 text-lg font-medium text-turquesa border-b border-white/10 transition-colors"
                    >
                      <ShieldCheck className="w-5 h-5" />
                      Panel admin
                    </Link>
                  )}
                  <button
                    onClick={() => { handleSignOut(); setIsMenuOpen(false); }}
                    className="py-4 px-4 flex items-center gap-3 text-lg font-medium text-muted-foreground border-b border-white/10 transition-colors hover:text-white"
                  >
                    <UserAvatar avatarUrl={avatarUrl} name={displayName} />
                    <span>Cerrar sesión</span>
                  </button>
                </>
              ) : (
                <button
                  onClick={() => { setIsMenuOpen(false); setIsAuthModalOpen(true); }}
                  className="mt-2 py-4 px-4 text-lg font-medium text-muted-foreground border-b border-white/10 text-left transition-colors hover:text-white"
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
              className="mt-3 mb-8 py-3 px-4 flex items-center justify-center gap-2 bg-coral text-noche rounded-lg font-bold hover:bg-coral/90 transition-colors"
            >
              <Heart className="w-5 h-5 fill-current" aria-hidden="true" />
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
