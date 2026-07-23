import { certificates } from "../data/content";
import SectionHeading from "./ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "./ui/Reveal";
import Icon from "./ui/Icons";

export default function Certificates() {
  return (
    <section id="certificates" className="section-pad relative">
      <div className="container-x">
        <SectionHeading
          index="05"
          label="Credentials"
          title="Certifications."
          description="Professional certificates I've earned — click any to view the credential."
        />

        <StaggerGroup className="mt-14 grid gap-4 sm:grid-cols-2">
          {certificates.map((c) => (
            <StaggerItem key={c.title}>
              <a
                href={c.file}
                target="_blank"
                rel="noreferrer"
                className="card group flex items-center gap-4 p-5"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[var(--accent)]/20 to-[var(--accent-2)]/20 text-[var(--accent)]">
                  <Icon name="certificate" size={24} />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display font-semibold leading-snug">{c.title}</h3>
                  <p className="mt-1 text-sm text-[var(--color-muted)]">
                    {c.issuer} · {c.year}
                  </p>
                </div>
                <span className="shrink-0 text-[var(--color-muted)] transition-all group-hover:translate-x-0.5 group-hover:text-[var(--accent)]">
                  <Icon name="external" size={18} />
                </span>
              </a>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
