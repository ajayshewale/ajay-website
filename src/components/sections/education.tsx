import { education } from "@/data/content"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"

export function Education() {
  return (
    <section id="education" className="py-24">
      <SectionHeading title="Education" />

      <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2">
        {education.map((edu, index) => (
          <Reveal key={edu.school} delay={Math.min(index * 0.08, 0.16)}>
            <h3 className="font-display text-lg font-bold leading-snug text-fg sm:text-xl">
              {edu.school}
            </h3>
            <p className="mt-2 text-sm text-accent">{edu.degree}</p>
            <p className="mt-2 font-mono text-xs uppercase tracking-widest text-muted">
              {edu.period} · {edu.location}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
