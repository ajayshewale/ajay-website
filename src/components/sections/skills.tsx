import { skills } from "@/data/content"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"

export function Skills() {
  return (
    <section id="skills" className="py-24">
      <SectionHeading title="Skills" />

      <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2">
        {skills.map((group, index) => (
          <Reveal key={group.group} delay={Math.min(index * 0.05, 0.25)}>
            <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
              {group.group}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border px-3 py-1.5 text-sm text-fg"
                >
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
