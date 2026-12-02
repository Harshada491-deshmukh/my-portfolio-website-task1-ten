import { Github, Linkedin, Mail } from 'lucide-react'
import { navLinks, profile } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-extrabold text-white">{profile.name}</p>
          <p className="mt-1 text-sm text-slate-400">{profile.headline}</p>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {navLinks.map((l) => (
            <li key={l.id}><a href={`#${l.id}`} className="text-slate-400 hover:text-white">{l.label}</a></li>
          ))}
        </ul>
        <div className="flex gap-3 text-slate-400">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-white"><Github size={20} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-white"><Linkedin size={20} /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:text-white"><Mail size={20} /></a>
        </div>
      </div>
      <p className="pb-8 text-center text-xs text-slate-500">© {new Date().getFullYear()} {profile.name}. Built with React, Vite, Tailwind CSS and Framer Motion.</p>
    </footer>
  )
}
