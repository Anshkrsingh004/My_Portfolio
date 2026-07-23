import { useState } from "react";
import { about, stats, profile } from "../data/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal, { StaggerGroup, StaggerItem } from "./ui/Reveal";
import Counter from "./ui/Counter";
import Icon from "./ui/Icons";

function PhotoFrame() {
  const [errored, setErrored] = useState(false);
  return (
    <div className="gradient-border animate-float">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[var(--color-surface-2)]">
        {!errored ? (
          <img
            src="/profile.jpg"
            alt={profile.name}
            onError={() => setErrored(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-grid text-center">
            <div className="grid h-16 w-16 place-items-center rounded-full glass text-[var(--accent)]">
              <Icon name="spark" size={26} />
            </div>
            <p className="px-6 text-sm text-[var(--color-muted)]">
              Drop <span className="font-mono text-[var(--accent)]">profile.jpg</span> in the{" "}
              <span className="font-mono">/public</span> folder
              <br />to show your photo here.
            </p>
          </div>
        )}
        {/* corner accents */}
        <span className="absolute left-3 top-3 h-6 w-6 rounded-tl-lg border-l-2 border-t-2 border-[var(--accent)]/60" />
        <span className="absolute bottom-3 right-3 h-6 w-6 rounded-br-lg border-b-2 border-r-2 border-[var(--accent-2)]/60" />
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="section-pad relative">
      <div className="container-x">
        <SectionHeading index="01" label="About" title="Turning ideas into shipped products." />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-start">
          {/* left: text */}
          <div>
            <div className="space-y-5 text-lg leading-relaxed text-[var(--color-muted)]">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <div className="mt-8">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
                  What I enjoy
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {about.interests.map((it) => (
                    <span key={it} className="chip">
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* quick facts */}
            <StaggerGroup className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-2">
              {about.facts.map((f) => (
                <StaggerItem key={f.label}>
                  <div className="card p-4">
                    <p className="font-mono text-[0.7rem] uppercase tracking-wide text-[var(--color-muted)]">
                      {f.label}
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold">{f.value}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          {/* right: photo */}
          <Reveal delay={0.15} className="mx-auto w-full max-w-sm lg:sticky lg:top-28">
            <PhotoFrame />
          </Reveal>
        </div>

        {/* stats band */}
        <StaggerGroup className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s) => (
            <StaggerItem key={s.label}>
              <div className="card p-6 text-center">
                <div className="gradient-text font-display text-4xl font-bold sm:text-5xl">
                  <Counter value={s.value} suffix={s.suffix} decimals={s.decimals || 0} />
                </div>
                <p className="mt-2 text-sm text-[var(--color-muted)]">{s.label}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
