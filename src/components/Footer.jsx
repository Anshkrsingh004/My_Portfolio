import { profile, socials, navLinks, brand } from "../data/content";
import Icon from "./ui/Icons";

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--color-line)]">
      <div className="container-x py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a href="#top" className="font-display text-xl font-bold">
              <span className="text-[var(--color-ink)]">{brand.primary}</span>
              <span className="gradient-text">{brand.accent}</span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
              {profile.role}. {profile.availability}.
            </p>
            <div className="mt-5 flex items-center gap-4">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.name}
                  className="text-[var(--color-muted)] transition-colors hover:text-[var(--accent)]"
                >
                  <Icon name={s.icon} size={20} />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
              Navigate
            </p>
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-ink)]"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
              Get in touch
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--accent)]"
            >
              {profile.email}
            </a>
            <a
              href={`tel:${profile.phoneRaw}`}
              className="text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--accent)]"
            >
              {profile.phone}
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-flex items-center gap-1.5 text-sm text-[var(--accent)]"
            >
              <Icon name="download" size={15} /> Résumé
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[var(--color-line)] pt-6 text-xs text-[var(--color-muted)] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono">Built with React · Three.js · Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
