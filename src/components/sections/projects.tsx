import { projects } from "@/data/content"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"

export function Projects() {
  return (
    <section id="projects" className="py-24">
      <SectionHeading title="Projects" />

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={Math.min(index * 0.06, 0.24)} className="h-full">
            <article className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[0_12px_40px_-12px_rgba(0,217,192,0.25)] sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h3 className="font-display text-xl font-bold text-fg sm:text-2xl">
                  {project.title}
                </h3>
                {project.metric && (
                  <span className="shrink-0 rounded-full border border-accent/30 px-3 py-1 font-mono text-xs text-accent">
                    {project.metric}
                  </span>
                )}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
                {project.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2 pt-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-surface-hover px-3 py-1 font-mono text-xs text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
