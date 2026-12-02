import Section from '../components/Section'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { education } from '../data/portfolio'

export default function Education() {
  return (
    <Section id="education">
      <SectionHeading title="Education" />
      <ol className="relative ml-3 border-l border-white/15">
        {education.map((e, i) => (
          <Reveal key={e.degree} delay={i * 0.08} className="mb-10 ml-8 last:mb-0">
            <li className="list-none">
              <span aria-hidden className="absolute -left-[7px] mt-2 h-3 w-3 rounded-full bg-gradient-to-br from-accent to-violet-glow ring-4 ring-ink-900" />
              <p className="text-sm font-semibold text-accent-soft">{e.period}</p>
              <h3 className="mt-1 text-xl font-bold">{e.degree}</h3>
              <p className="mt-1 text-slate-400">{e.school}</p>
              <p className="glass mt-3 inline-block rounded-lg px-3 py-1 text-sm text-white">{e.score}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
