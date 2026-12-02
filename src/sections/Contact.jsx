import { Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react'
import Section from '../components/Section'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { profile } from '../data/portfolio'

export default function Contact() {
  const info = [
    { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: profile.phone, href: `tel:${profile.phone}` },
    { icon: MapPin, label: profile.location },
    { icon: Github, label: 'GitHub', href: profile.github },
    { icon: Linkedin, label: 'LinkedIn', href: profile.linkedin },
  ]

  return (
    <Section id="contact">
      <SectionHeading title="Contact" description="I'm open to Frontend and Software Developer roles. " />
      <Reveal className="grid gap-4 sm:grid-cols-2 lg:max-w-3xl">
        {info.map(({ icon: Icon, label, href }) => {
          const inner = (<><Icon size={20} className="text-accent-soft" /><span>{label}</span></>)
          const cls = 'glass flex items-center gap-4 rounded-xl px-5 py-4'
          return href
            ? <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={`${cls} transition hover:border-accent/40`}>{inner}</a>
            : <div key={label} className={cls}>{inner}</div>
        })}
      </Reveal>
    </Section>
  )
}