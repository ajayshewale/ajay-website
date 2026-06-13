import { Sidebar } from "@/components/sidebar"
import { Hero } from "@/components/sections/hero"
import { About } from "@/components/sections/about"
import { Experience } from "@/components/sections/experience"
import { Projects } from "@/components/sections/projects"
import { Skills } from "@/components/sections/skills"
import { Research } from "@/components/sections/research"
import { Honors } from "@/components/sections/honors"
import { Education } from "@/components/sections/education"
import { Contact } from "@/components/sections/contact"

function App() {
  return (
    <div className="lg:flex">
      <Sidebar />
      <main className="lg:ml-[420px] lg:flex-1">
        <div className="mx-auto max-w-2xl px-6 sm:px-10 lg:px-16 lg:pr-24">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Research />
          <Honors />
          <Education />
          <Contact />
        </div>
      </main>
    </div>
  )
}

export default App
