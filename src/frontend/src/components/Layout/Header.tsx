import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link, useRouter } from "@tanstack/react-router";
import {
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  PenLine,
  Search,
  ShieldCheck,
  User,
  X,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { useCategories } from "../../hooks/useBackend";
import { useAppStore } from "../../store/useAppStore";
import ThemeToggle from "../ui/ThemeToggle";

const NAV_CATEGORIES = [
  "Technology",
  "Culture",
  "Business",
  "Health",
  "Lifestyle",
];

export default function Header() {
  const {
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    login,
    logout,
    principal,
  } = useAuth();
  const { data: categories } = useCategories();
  const { setSearchOpen } = useAppStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();

  const navCategories = categories?.length
    ? categories.slice(0, 5)
    : NAV_CATEGORIES.map((n) => ({
        name: n,
        slug: n.toLowerCase(),
        id: 0n,
        description: undefined,
      }));

  const handleSearch = () => {
    setSearchOpen(true);
    router.navigate({ to: "/search" });
  };

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-1 flex-shrink-0"
            data-ocid="header.logo.link"
          >
            <span className="headline-display text-2xl font-bold text-primary tracking-tight">
              Narrist<span className="text-accent">.</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Primary navigation"
          >
            <Link
              to="/"
              className="px-3 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors rounded-md hover:bg-muted"
              data-ocid="nav.home.link"
            >
              Home
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="gap-1 text-sm font-medium"
                  data-ocid="nav.categories.toggle"
                >
                  Categories
                  <span className="text-xs opacity-60">▾</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-48">
                {navCategories.map((cat) => (
                  <DropdownMenuItem key={cat.slug} asChild>
                    <Link
                      to="/category/$slug"
                      params={{ slug: cat.slug }}
                      className="cursor-pointer"
                      data-ocid={`nav.category.${cat.slug}.link`}
                    >
                      {cat.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link
                    to="/"
                    className="cursor-pointer font-medium text-primary"
                  >
                    All Categories →
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link
              to="/writer/dashboard"
              className="px-3 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors rounded-md hover:bg-muted"
              data-ocid="nav.writers.link"
            >
              Writers
            </Link>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9"
              onClick={handleSearch}
              aria-label="Search articles"
              data-ocid="header.search.button"
            >
              <Search className="h-4 w-4" />
            </Button>

            <ThemeToggle />

            {isAuthenticated ? (
              <>
                <Button
                  asChild
                  size="sm"
                  className="hidden sm:flex gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90"
                  data-ocid="header.write.button"
                >
                  <Link to="/write">
                    <PenLine className="h-3.5 w-3.5" />
                    Write
                  </Link>
                </Button>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-9 w-9 rounded-full border border-border"
                      aria-label="User menu"
                      data-ocid="header.user.menu"
                    >
                      <User className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-52">
                    {principal && (
                      <div className="px-3 py-2 text-xs text-muted-foreground truncate border-b border-border mb-1">
                        {principal.toString().slice(0, 20)}…
                      </div>
                    )}
                    <DropdownMenuItem asChild>
                      <Link
                        to="/reader/profile"
                        className="cursor-pointer gap-2 flex"
                        data-ocid="header.profile.link"
                      >
                        <User className="h-4 w-4" />
                        My Profile
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link
                        to="/writer/dashboard"
                        className="cursor-pointer gap-2 flex"
                        data-ocid="header.dashboard.link"
                      >
                        <LayoutDashboard className="h-4 w-4" />
                        Writer Dashboard
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link
                        to="/admin"
                        className="cursor-pointer gap-2 flex"
                        data-ocid="header.admin.link"
                      >
                        <ShieldCheck className="h-4 w-4" />
                        Admin Panel
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={logout}
                      className="cursor-pointer gap-2 text-destructive focus:text-destructive"
                      data-ocid="header.logout.button"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <Button
                size="sm"
                onClick={login}
                disabled={isInitializing || isLoggingIn}
                className="gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90"
                data-ocid="header.login.button"
              >
                <LogIn className="h-3.5 w-3.5" />
                {isInitializing
                  ? "Loading…"
                  : isLoggingIn
                    ? "Signing in…"
                    : "Sign In"}
              </Button>
            )}

            {/* Mobile menu toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 md:hidden"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="Toggle mobile menu"
              data-ocid="header.mobile.menu.toggle"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileMenuOpen && (
          <nav
            className="md:hidden border-t border-border py-3 space-y-1"
            aria-label="Mobile navigation"
          >
            <Link
              to="/"
              className="block px-3 py-2 text-sm font-medium rounded-md hover:bg-muted"
              onClick={() => setMobileMenuOpen(false)}
              data-ocid="mobile.nav.home.link"
            >
              Home
            </Link>
            {navCategories.map((cat) => (
              <Link
                key={cat.slug}
                to="/category/$slug"
                params={{ slug: cat.slug }}
                className="block px-3 py-2 text-sm rounded-md hover:bg-muted"
                onClick={() => setMobileMenuOpen(false)}
                data-ocid={`mobile.nav.category.${cat.slug}.link`}
              >
                {cat.name}
              </Link>
            ))}
            {isAuthenticated && (
              <Link
                to="/write"
                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-primary rounded-md hover:bg-muted"
                onClick={() => setMobileMenuOpen(false)}
                data-ocid="mobile.nav.write.link"
              >
                <PenLine className="h-4 w-4" />
                Write an Article
              </Link>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
