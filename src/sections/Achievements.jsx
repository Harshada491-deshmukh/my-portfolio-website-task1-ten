import Section from "../components/Section";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import { achievements } from "../data/portfolio";
import { iconMap } from "../utils/icons";

export default function Achievements() {
  return (
    <Section id="achievements">
      <SectionHeading
        title="Achievements"
        description="Academic ranks and hackathon results."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((a, i) => {
          const Icon = iconMap[a.icon];
          return (
            <Reveal
              key={a.title}
              delay={i * 0.05}
              className="glass flex gap-4 rounded-2xl p-5 transition hover:border-accent/40"
            >
              <span className="h-fit rounded-xl bg-gradient-to-br from-accent/30 to-violet-glow/30 p-3 text-white">
                <Icon size={22} />
              </span>
              <div>
                <h3 className="font-bold leading-snug">{a.title}</h3>
                <p className="mt-1 text-sm text-slate-400">{a.detail}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {a.description}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
