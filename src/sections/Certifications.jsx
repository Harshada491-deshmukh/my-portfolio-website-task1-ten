import { BadgeCheck } from "lucide-react";
import Section from "../components/Section";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import { certifications } from "../data/portfolio";

export default function Certifications() {
  return (
    <Section id="certifications">
      <SectionHeading title="Certifications" />
      <div className="grid gap-4 sm:grid-cols-2">
        {certifications.map((c, i) => (
          <Reveal
            key={c.title}
            delay={i * 0.05}
            className="glass flex items-start gap-4 rounded-2xl p-5"
          >
            <BadgeCheck
              className="mt-0.5 shrink-0 text-accent-soft"
              size={22}
            />
            <div>
              <h3 className="font-bold leading-snug">{c.title}</h3>
              <p className="mt-1 text-sm text-slate-400">
                {c.issuer}, {c.year}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {c.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
