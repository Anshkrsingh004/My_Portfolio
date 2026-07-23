import { experience, education, achievements, involvement } from "../data/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import Icon from "./ui/Icons";

function TimelineItem({ children, last }) {
  return (
    <div className="relative pl-8">
      {/* line */}
      {!last && (
        <span className="absolute left-[6.5px] top-3 h-full w-px bg-gradient-to-b from-[var(--accent)]/50 to-transparent" />
      )}
      {/* dot */}
      <span className="absolute left-0 top-1.5 grid h-3.5 w-3.5 place-items-center rounded-full bg-[var(--accent)]">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-bg)]" />
      </span>
      <div className="pb-8">{children}</div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section-pad relative bg-radial">
      <div className="container-x">
        <SectionHeading
          index="04"
          label="Journey"
          title="Experience & education."
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          {/* Left: Experience + Involvement */}
          <div>
            <Reveal>
              <h3 className="font-mono mb-6 text-xs uppercase tracking-[0.25em] text-[var(--accent)]">
                Experience
              </h3>
            </Reveal>
            {experience.map((exp, i) => (
              <Reveal key={exp.company} delay={i * 0.08}>
                <TimelineItem last={i === experience.length - 1 && involvement.length === 0}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-lg font-semibold">{exp.role}</h4>
                    <span className="font-mono text-xs text-[var(--color-muted)]">{exp.period}</span>
                  </div>
                  <p className="mt-0.5 text-[var(--accent)]">{exp.company}</p>
                  <ul className="mt-3 space-y-1.5">
                    {exp.points.map((pt, j) => (
                      <li key={j} className="flex gap-2 text-sm leading-relaxed text-[var(--color-muted)]">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]/70" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </TimelineItem>
              </Reveal>
            ))}

            <Reveal>
              <h3 className="font-mono mb-6 mt-2 text-xs uppercase tracking-[0.25em] text-[var(--accent)]">
                Leadership & Community
              </h3>
            </Reveal>
            {involvement.map((inv, i) => (
              <Reveal key={inv.org} delay={i * 0.06}>
                <TimelineItem last={i === involvement.length - 1}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-medium">{inv.role}</h4>
                    <span className="font-mono text-xs text-[var(--color-muted)]">{inv.period}</span>
                  </div>
                  <p className="mt-0.5 text-sm text-[var(--color-muted)]">{inv.org}</p>
                </TimelineItem>
              </Reveal>
            ))}
          </div>

          {/* Right: Education + Achievements */}
          <div>
            <Reveal>
              <h3 className="font-mono mb-6 text-xs uppercase tracking-[0.25em] text-[var(--accent-2)]">
                Education
              </h3>
            </Reveal>
            <div className="space-y-4">
              {education.map((ed, i) => (
                <Reveal key={ed.institution + i} delay={i * 0.06}>
                  <div className="card p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display font-semibold">{ed.course}</h4>
                      <span className="chip !text-[var(--accent-2)]">{ed.score}</span>
                    </div>
                    <p className="mt-1 text-sm text-[var(--color-muted)]">{ed.institution}</p>
                    <p className="mt-0.5 font-mono text-xs text-[var(--color-muted)]">{ed.period}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <h3 className="font-mono mb-6 mt-10 text-xs uppercase tracking-[0.25em] text-[var(--accent-2)]">
                Achievements
              </h3>
            </Reveal>
            <div className="space-y-3">
              {achievements.map((a, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <div className="flex gap-3 rounded-xl border border-[var(--color-line)] p-4">
                    <span className="mt-0.5 shrink-0 text-[var(--accent)]">
                      <Icon name="spark" size={18} />
                    </span>
                    <p className="text-sm leading-relaxed text-[var(--color-muted)]">{a}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
