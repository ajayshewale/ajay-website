import { about } from "@/data/content"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"

export function About() {
  return (
    <section id="about" className="py-24">
      <SectionHeading title="About" />

      <div className="mt-10 max-w-2xl space-y-5">
        {about.paragraphs.map((paragraph, index) => (
          <Reveal key={paragraph.slice(0, 24)} delay={index * 0.08}>
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              {paragraph}
            </p>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2}>
        <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-border pt-10 sm:grid-cols-2">
          {about.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="font-mono text-xs uppercase tracking-widest text-muted">
                {fact.label}
              </dt>
              <dd className="mt-2 text-sm text-fg sm:text-base">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  )
}
