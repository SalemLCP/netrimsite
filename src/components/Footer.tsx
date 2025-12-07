import { Github, Linkedin, Twitter } from "lucide-react";
import { Link } from "react-router-dom";
import { ThemeToggle } from "./theme-toggle";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const links = {
    services: [
      { name: "Sites vitrines", href: "/services" },
      { name: "E-commerce", href: "/services" },
      { name: "Landing pages", href: "/services" },
      { name: "Refontes", href: "/services" },
    ],
    ressources: [
      { name: "Blog", href: "#" },
      { name: "Guides", href: "#" },
      { name: "Checklists", href: "#" },
      { name: "Documentation", href: "#" },
    ],
    agence: [
      { name: "À propos", href: "#about" },
      { name: "Équipe", href: "#" },
      { name: "Contact", href: "/contact" },
      { name: "Carrières", href: "#" },
    ],
    legal: [
      { name: "CGU", href: "#" },
      { name: "Confidentialité", href: "#" },
      { name: "Mentions légales", href: "#" },
    ],
  };

  const socialLinks = [
    { icon: Github, href: "https://github.com", label: "GitHub" },
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  ];

  return (
    <footer className="relative z-10 border-t border-border bg-background">
      <div className="container mx-auto px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Column - Removed old code */}

          {/* Services Links */}
          <div>
            <h3 className="text-sm font-semibold mb-4 text-foreground">
              Services
            </h3>
            <ul className="space-y-2">
              {links.services.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ressources Links */}
          <div>
            <h3 className="text-sm font-semibold mb-4 text-foreground">
              Ressources
            </h3>
            <ul className="space-y-2">
              {links.ressources.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Agence Links */}
          <div>
            <h3 className="text-sm font-semibold mb-4 text-foreground">
              Agence
            </h3>
            <ul className="space-y-2">
              {links.agence.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-sm font-semibold mb-4 text-foreground">
              Légal
            </h3>
            <ul className="space-y-2">
              {links.legal.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 mt-12 border-t border-border/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-6">
              <p className="text-sm text-muted-foreground">
                © {currentYear} Netrim. Tous droits réservés.
              </p>
              <div className="flex gap-4">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground transition-colors"
                      aria-label={social.label}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Thème:</span>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
