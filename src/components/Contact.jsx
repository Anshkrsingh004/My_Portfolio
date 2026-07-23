import { useState } from "react";
import { profile, socials } from "../data/content";
import Reveal from "./ui/Reveal";
import Icon from "./ui/Icons";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <section id="contact" className="section-pad relative overflow-hidden bg-radial">
      <div className="container-x">
        <div className="gradient-border overflow-hidden">
          <div className="relative rounded-2xl bg-[var(--color-surface)]/60 px-6 py-16 text-center sm:px-16">
            <div className="absolute inset-0 bg-grid opacity-30" />
            <div className="relative">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm text-[var(--color-muted)]">
                  <span className="pulse-dot h-2 w-2 rounded-full bg-emerald-400" />
                  {profile.availability}
                </span>
              </Reveal>

              <Reveal delay={0.05}>
                <h2 className="font-display mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-6xl">
                  Let's build something <span className="gradient-text">great</span> together.
                </h2>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="mx-auto mt-5 max-w-xl text-lg text-[var(--color-muted)]">
                  I'm open to full-stack & AI/ML roles and interesting collaborations. Reach out — I
                  usually reply within a day.
                </p>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                  <a href={`mailto:${profile.email}`} className="btn btn-primary">
                    <Icon name="mail" size={18} />
                    {profile.email}
                  </a>
                  <button onClick={copyEmail} className="btn btn-ghost" aria-label="Copy email">
                    {copied ? "Copied ✓" : "Copy"}
                  </button>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-[var(--color-muted)]">
                  <a
                    href={`tel:${profile.phoneRaw}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-[var(--accent)]"
                  >
                    <Icon name="phone" size={16} /> {profile.phone}
                  </a>
                  <span className="inline-flex items-center gap-2">
                    <Icon name="location" size={16} /> {profile.location}
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.25}>
                <div className="mt-8 flex items-center justify-center gap-5">
                  {socials.map((s) => (
                    <a
                      key={s.name}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.name}
                      className="grid h-11 w-11 place-items-center rounded-full glass text-[var(--color-muted)] transition-all hover:-translate-y-0.5 hover:text-[var(--accent)]"
                    >
                      <Icon name={s.icon} size={20} />
                    </a>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
