import { experience } from "@/data/content"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { cn } from "@/lib/utils"

export function Experience() {
  return (
    <section id="experience" className="py-24">
      <SectionHeading title="Experience" />

      <div className="relative mt-12 space-y-14 border-l border-border pl-8 sm:pl-10">
        {experience.map((item, index) => {
          const isCurrent = item.period.includes("Present")
          return (
            <Reveal key={item.company} delay={Math.min(index * 0.06, 0.3)} className="relative">
              <span
                className={cn(
                  "absolute -left-[2.42rem] top-1.5 h-3 w-3 rounded-full border-2 bg-bg sm:-left-[2.92rem]",
                  isCurrent ? "border-accent" : "border-muted"
                )}
              />
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-display text-xl font-bold text-fg sm:text-2xl">
                  {item.role}
                </h3>
                <span className="shrink-0 font-mono text-xs uppercase tracking-widest text-muted">
                  {item.period}
                </span>
              </div>
              <p className="mt-1 text-sm text-accent">
                {item.company} <span className="text-muted">· {item.location}</span>
              </p>

              <ul className="mt-4 space-y-2.5">
                {item.bullets.map((bullet) => (
                  <li key={bullet.slice(0, 30)} className="flex gap-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                    <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {bullet}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
