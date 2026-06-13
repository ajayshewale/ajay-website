import { ArrowUpRight, Mail } from "lucide-react"

import { profile } from "@/data/content"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { Button } from "@/components/ui/button"

export function Contact() {
  return (
    <section id="contact" className="py-24 pb-32">
      <SectionHeading title="Contact" />

      <Reveal delay={0.1}>
        <h3 className="mt-6 max-w-xl font-display text-3xl font-bold leading-tight tracking-tight text-fg sm:text-4xl">
          Always happy to talk distributed systems, observability, or applied
          GenAI. Reach out.
        </h3>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button asChild>
            <a href={`mailto:${profile.email}`}>
              Say hello <Mail size={16} />
            </a>
          </Button>
          <Button asChild variant="outline">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={16} />
            </a>
          </Button>
        </div>
      </Reveal>

      <footer className="mt-24 border-t border-border pt-8">
        <p className="font-mono text-xs text-muted">
          Built with React, TypeScript, Tailwind CSS &amp; Framer Motion.
        </p>
      </footer>
    </section>
  )
}
