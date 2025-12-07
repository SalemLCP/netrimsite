import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Gérer le style du header
      setIsScrolled(currentScrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Offres", href: "/services" },
    { name: "Réalisations", href: "/portfolio" },
    { name: "Processus", href: "/#processus" },
    { name: "À propos", href: "/#about" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 border-b border-border/50",
        isScrolled
          ? "bg-card/95 backdrop-blur-3xl"
          : "bg-card/90 backdrop-blur-3xl"
      )}
      style={{
        backdropFilter: isScrolled
          ? "blur(60px) saturate(250%)"
          : "blur(56px) saturate(220%)",
        WebkitBackdropFilter: isScrolled
          ? "blur(60px) saturate(250%)"
          : "blur(56px) saturate(220%)",
        transition: "all 200ms cubic-bezier(0.22, 0.61, 0.36, 1)",
      }}
    >
      <nav className="container mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left Section: Logo + Menu */}
          <div className="flex items-center space-x-8">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center">
                <img
                  src="/black-logo.png"
                  alt="Netrim"
                  loading="eager"
                  width="32"
                  height="32"
                  className="h-8 w-auto dark:hidden"
                />
                <img
                  src="/white-logo.png"
                  alt="Netrim"
                  loading="eager"
                  width="32"
                  height="32"
                  className="h-8 w-auto hidden dark:block"
                />
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    "px-3 py-2 text-label-14 text-black dark:text-white hover:text-primary transition-colors relative",
                    location.pathname === item.href && "text-primary"
                  )}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Right Section */}
          <div className="hidden lg:flex items-center space-x-3">
            <Link to="/contact">
              <Button variant="ghost" className="text-button-14">
                Espace client
              </Button>
            </Link>
            <Link to="/contact">
              <Button
                className="bg-gradient-to-r from-[#22d3ee] to-[#6366f1] text-button-14 px-4 transition-all"
                style={{ boxShadow: "0 0 0 0 rgba(34, 211, 238, 0)" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.boxShadow =
                    "0 15px 60px -15px rgba(34, 211, 238, 0.08), 0 8px 30px -10px rgba(99, 102, 241, 0.05), 0 3px 12px -5px rgba(34, 211, 238, 0.04)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.boxShadow =
                    "0 0 0 0 rgba(34, 211, 238, 0)")
                }
              >
                Demander un devis
              </Button>
            </Link>
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center space-x-2">
            <ThemeToggle />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-md text-foreground hover:bg-muted transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-border">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "block px-3 py-2 rounded-md text-base font-medium text-foreground hover:text-primary hover:bg-accent transition-colors",
                    location.pathname === item.href && "text-primary bg-accent"
                  )}
                >
                  {item.name}
                </Link>
              ))}
              <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                <Button className="w-full mt-4">Démarrer un projet</Button>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
