import { Languages, MapPin, GraduationCap } from 'lucide-react'
import Section from '../components/Section'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { profile } from '../data/portfolio'

export default function About() {
  return (
    <Section id="about">
      <SectionHeading title="About me" />
      <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <Reveal className="space-y-4 text-lg leading-relaxed">
          {profile.summary.map((p) => <p key={p}>{p}</p>)}
        </Reveal>
        <Reveal delay={0.1} className="glass space-y-5 self-start rounded-2xl p-6">
          <div className="flex gap-3"><GraduationCap className="mt-0.5 shrink-0 text-accent-soft" size={20} /><p>MCA student, University of Mumbai (2025–27)</p></div>
          <div className="flex gap-3"><MapPin className="mt-0.5 shrink-0 text-accent-soft" size={20} /><p>{profile.location}</p></div>
          <div className="flex gap-3"><Languages className="mt-0.5 shrink-0 text-accent-soft" size={20} /><p>{profile.languages.join(', ')}</p></div>
        </Reveal>
      </div>
    </Section>
  )
}
