import { honors } from "@/data/content"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"

export function Honors() {
  return (
    <section id="honors" className="py-24">
      <SectionHeading title="Honors" />

      <div className="mt-12 border-t border-border">
        {honors.map((honor, index) => (
          <Reveal key={honor.title} delay={Math.min(index * 0.04, 0.16)}>
            <div className="flex flex-col gap-1 border-b border-border py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              <div>
                <h3 className="font-display text-base font-bold text-fg sm:text-lg">
                  {honor.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{honor.org}</p>
              </div>
              <span className="shrink-0 font-mono text-xs uppercase tracking-widest text-muted">
                {honor.year}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
