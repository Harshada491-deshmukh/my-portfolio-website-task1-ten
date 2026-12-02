import { motion } from 'framer-motion'
import { Download, Github, Linkedin, ArrowDown, MapPin } from 'lucide-react'
import { profile } from '../data/portfolio'
import useTypewriter from '../hooks/useTypewriter'
import profileImg from '../assets/images/profile.jpeg'

export default function Hero() {
  const role = useTypewriter(profile.roles)
  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-0 h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -right-32 top-40 h-[26rem] w-[26rem] rounded-full bg-violet-glow/20 blur-[120px]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:pt-40">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm text-slate-300">
            <MapPin size={14} className="text-accent-soft" /> {profile.location}
          </p>
          <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Hi, I'm {profile.name}
          </h1>
          <p className="mt-5 h-9 font-display text-2xl font-bold text-accent-soft sm:text-3xl" aria-live="off">
            {role}<span className="ml-0.5 animate-pulse text-violet-glow">|</span>
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">View projects <ArrowDown size={16} /></a>
            <a href={profile.resume} download={profile.resumeFileName} className="btn btn-ghost"><Download size={16} /> Download resume</a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="btn btn-ghost px-3.5"><Github size={18} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="btn btn-ghost px-3.5"><Linkedin size={18} /></a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }} className="relative mx-auto w-full max-w-sm">
          <div aria-hidden className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-accent to-violet-glow opacity-60 blur-lg" />
          <div className="glass relative overflow-hidden rounded-[2rem] p-3">
            <img src={profileImg} alt={`${profile.name} profile`} className="aspect-square w-full rounded-3xl object-cover" />
            <div className="grid grid-cols-3 gap-2 p-2 pt-4 text-center">
              {profile.heroStats.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-lg font-bold text-white">{s.value}</p>
                  <p className="text-[11px] leading-tight text-slate-400">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
