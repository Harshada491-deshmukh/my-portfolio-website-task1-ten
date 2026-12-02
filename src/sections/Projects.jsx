import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Github, ExternalLink, Check } from 'lucide-react'
import Section from '../components/Section'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { projects, profile } from '../data/portfolio'

function ProjectCard({ p, index }) {
  const [open, setOpen] = useState(false)
  return (
    <Reveal delay={index * 0.05}>
      <article className="glass flex h-full flex-col rounded-2xl p-6 transition hover:border-accent/40 hover:shadow-xl hover:shadow-accent/10">
        <h3 className="text-2xl font-extrabold">{p.title}</h3>
        <p className="mt-1 text-sm font-medium text-accent-soft">{p.subtitle}</p>
        <p className="mt-4 leading-relaxed">{p.description}</p>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
          {p.highlights.map((h) => (
            <div key={h.label}>
              <p className="font-display text-xl font-bold text-white">{h.value}</p>
              <p className="text-xs text-slate-400">{h.label}</p>
            </div>
          ))}
        </div>
        <AnimatePresence initial={false}>
          {open && (
            <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="mt-4 space-y-2 overflow-hidden text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-accent-soft" />{f}</li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
        <button onClick={() => setOpen(!open)} aria-expanded={open} className="mt-4 inline-flex items-center gap-1 self-start text-sm font-semibold text-accent-soft hover:text-white">
          {open ? 'Hide features' : 'Show features'} <ChevronDown size={16} className={`transition ${open ? 'rotate-180' : ''}`} />
        </button>
        <div className="mt-5 flex flex-wrap gap-2">
          {p.tech.map((t) => <span key={t} className="chip">{t}</span>)}
        </div>
        <div className="mt-auto flex gap-3 pt-6">
          <a href={p.github || profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost px-4 py-2">
            <Github size={16} /> {p.github ? 'Source code' : 'GitHub profile'}
          </a>
          {p.live && (
            <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-primary px-4 py-2"><ExternalLink size={16} /> Live demo</a>
          )}
        </div>
      </article>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeading title="Projects" description="Full-stack products that combine web development with AI and machine learning." />
      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((p, i) => <ProjectCard key={p.title} p={p} index={i} />)}
      </div>
    </Section>
  )
}
