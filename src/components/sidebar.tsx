import { Mail, ArrowUpRight } from "lucide-react"

import { nav, profile } from "@/data/content"
import { useActiveSection } from "@/hooks/use-active-section"
import { ThemeToggle } from "@/components/theme-toggle"
import { LinkedInIcon } from "@/components/icons"
import { cn } from "@/lib/utils"

const socials = [
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
  { label: "LinkedIn", href: profile.linkedin, icon: LinkedInIcon },
]

export function Sidebar() {
  const activeId = useActiveSection(["hero", ...nav.map((item) => item.id)])

  return (
    <>
      {/* Mobile top bar */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-border bg-bg/80 px-6 py-4 backdrop-blur-md lg:hidden">
        <a href="#hero" className="font-display text-lg font-bold leading-none">
          {profile.name}
        </a>
        <ThemeToggle />
      </header>
      <nav className="sticky top-[57px] z-30 flex gap-5 overflow-x-auto border-b border-border bg-bg/80 px-6 py-3 backdrop-blur-md lg:hidden">
        {nav.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={cn(
              "shrink-0 font-mono text-xs uppercase tracking-widest transition-colors",
              activeId === item.id ? "text-accent" : "text-muted"
            )}
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* Desktop sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:h-screen lg:w-[420px] lg:flex-col lg:justify-between lg:px-14 lg:py-16">
        <div>
          <a href="#hero" className="inline-block">
            <h1 className="font-display text-4xl font-bold tracking-tight text-fg">
              {profile.name}
            </h1>
          </a>
          <p className="mt-3 font-mono text-sm text-accent">{profile.role}</p>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted">
            Building observability and GenAI-powered tooling for a planet-scale
            cloud fleet — previously a founding engineer at a YC-backed startup.
          </p>
        </div>

        <nav>
          <ul className="flex flex-col gap-3">
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="group flex items-center gap-4 py-1"
                >
                  <span
                    className={cn(
                      "h-px transition-all duration-300",
                      activeId === item.id
                        ? "w-10 bg-accent"
                        : "w-5 bg-muted group-hover:w-10 group-hover:bg-fg"
                    )}
                  />
                  <span
                    className={cn(
                      "font-mono text-xs uppercase tracking-widest transition-colors duration-200",
                      activeId === item.id
                        ? "text-fg"
                        : "text-muted group-hover:text-fg"
                    )}
                  >
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <div className="flex items-center gap-3">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
              >
                <Icon size={16} />
              </a>
            ))}
            <ThemeToggle />
          </div>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-muted transition-colors duration-200 hover:text-accent"
          >
            Resume <ArrowUpRight size={14} />
          </a>
        </div>
      </aside>
    </>
  )
}
