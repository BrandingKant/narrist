import { Separator } from "@/components/ui/separator";
import { Link } from "@tanstack/react-router";
import { Github, Linkedin, Mail, Rss, Twitter } from "lucide-react";
import { AdSlotPosition } from "../../types";
import AdSlot from "../AdSlot/AdSlot";

const FOOTER_LINKS = {
  Platform: [
    { label: "Home", href: "/" },
    { label: "Categories", href: "/" },
    { label: "Featured Stories", href: "/" },
    { label: "Writers", href: "/writer/dashboard" },
  ],
  Write: [
    { label: "Become a Writer", href: "/write" },
    { label: "Writer Dashboard", href: "/writer/dashboard" },
    { label: "Writing Guidelines", href: "/" },
    { label: "Revenue Sharing", href: "/" },
  ],
  Company: [
    { label: "About Narrist", href: "/" },
    { label: "Privacy Policy", href: "/" },
    { label: "Terms of Service", href: "/" },
    { label: "Contact Us", href: "/" },
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "narrist";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer className="bg-card border-t border-border mt-auto">
      {/* Footer Ad */}
      <AdSlot
        position={AdSlotPosition.Footer}
        className="border-b border-border py-4 px-4 flex justify-center"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand column */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block" data-ocid="footer.logo.link">
              <span className="headline-display text-2xl font-bold text-primary tracking-tight">
                Narrist<span className="text-accent">.</span>
              </span>
            </Link>
            <p className="text-metadata text-sm leading-relaxed max-w-xs">
              Premium stories, insights, and perspectives from writers around
              the world. Explore ideas that matter.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Follow on Twitter"
                data-ocid="footer.social.twitter.link"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Follow on LinkedIn"
                data-ocid="footer.social.linkedin.link"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="GitHub"
                data-ocid="footer.social.github.link"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="/rss.xml"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="RSS feed"
                data-ocid="footer.rss.link"
              >
                <Rss className="h-4 w-4" />
              </a>
            </div>

            {/* Newsletter teaser */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Mail className="h-3.5 w-3.5" />
              <span>Subscribe for the best stories</span>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section} className="space-y-3">
              <h4 className="eyebrow text-foreground font-semibold text-xs">
                {section}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href as "/"}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      data-ocid={`footer.${section.toLowerCase()}.${link.label.toLowerCase().replace(/\s+/g, "-")}.link`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {currentYear} Narrist. All rights reserved.</p>
          <p>
            Built with love using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-medium"
              data-ocid="footer.caffeine.link"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
