import { copy } from "@/lib/copy"
import { site } from "@/lib/site"

const footerLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#why", label: "Why Anne" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Book a session" },
]

export function SiteFooter() {
  return (
    <footer className="bg-background">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-12 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-3xl uppercase leading-none">
              BeAnne<span className="text-signal">Stoppable</span>
            </p>
            <p className="mt-3 text-muted">{copy.footer.tagline}</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {footerLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition-colors hover:text-foreground">
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{copy.footer.copyright}</p>
          <p>
            <a href={site.phoneHref} className="transition-colors hover:text-foreground">
              {site.phoneDisplay}
            </a>
            <span aria-hidden="true"> · </span>
            <a href={site.emailHref} className="transition-colors hover:text-foreground">
              {site.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
