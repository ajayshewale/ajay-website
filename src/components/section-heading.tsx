import { Reveal } from "@/components/reveal"

export function SectionHeading({ title }: { title: string }) {
  return (
    <Reveal>
      <h2 className="font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl">
        {title}
      </h2>
    </Reveal>
  )
}
