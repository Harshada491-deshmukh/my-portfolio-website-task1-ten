import Section from '../components/Section'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { skills } from '../data/portfolio'
import { iconMap } from '../utils/icons'

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading title="Technical skills" description="The languages, frameworks and tools I use to build and ship web products." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => {
          const Icon = iconMap[g.icon]
          return (
            <Reveal key={g.category} delay={i * 0.05} className="glass rounded-2xl p-6 transition hover:border-accent/40">
              <div className="mb-4 flex items-center gap-3">
                <span className="rounded-xl bg-gradient-to-br from-accent/30 to-violet-glow/30 p-2.5 text-white"><Icon size={20} /></span>
                <h3 className="text-lg font-bold">{g.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {g.items.map((s) => <span key={s} className="chip">{s}</span>)}
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
