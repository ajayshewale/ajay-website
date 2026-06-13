import { research } from "@/data/content"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"

export function Research() {
  return (
    <section id="research" className="py-24">
      <SectionHeading title="Research" />

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {research.map((paper, index) => (
          <Reveal key={paper.title} delay={Math.min(index * 0.08, 0.16)} className="h-full">
            <article className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <span className="font-mono text-xs text-muted">{paper.year}</span>
              <h3 className="mt-3 font-display text-lg font-bold leading-snug text-fg">
                {paper.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted">{paper.venue}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
