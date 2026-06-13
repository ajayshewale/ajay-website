import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight, Download } from "lucide-react"

import { hero, profile } from "@/data/content"
import { StatCounter } from "@/components/stat-counter"
import { Button } from "@/components/ui/button"

export function Hero() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="hero"
      className="flex min-h-[92vh] flex-col justify-center py-24 lg:py-32"
    >
      <motion.p
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="font-mono text-sm uppercase tracking-widest text-accent"
      >
        {hero.eyebrow}
      </motion.p>

      <motion.h1
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="mt-6 max-w-2xl font-display text-4xl font-bold leading-[1.1] tracking-tight text-fg sm:text-5xl lg:text-6xl"
      >
        {hero.headline}
      </motion.h1>

      <motion.p
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
      >
        {hero.subhead}
      </motion.p>

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="mt-10 flex flex-wrap gap-4"
      >
        <Button asChild>
          <a href="#contact">
            Get in touch <ArrowRight size={16} />
          </a>
        </Button>
        <Button asChild variant="outline">
          <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
            Resume <Download size={16} />
          </a>
        </Button>
      </motion.div>

      <div className="mt-20 grid grid-cols-1 gap-10 border-t border-border pt-12 sm:grid-cols-3 sm:gap-8">
        {hero.stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="font-display text-4xl font-bold tabular-nums text-fg sm:text-5xl">
              <StatCounter value={stat.value} suffix={stat.suffix} />
            </div>
            <p className="mt-3 max-w-[20ch] text-sm leading-snug text-muted">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
