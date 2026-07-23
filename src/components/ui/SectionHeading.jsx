import Reveal from "./Reveal";

/* Consistent section header: a small mono "index" label + big display title. */
export default function SectionHeading({ index, label, title, description, align = "left" }) {
  return (
    <div className={align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl"}>
      <Reveal>
        <div
          className={`flex items-center gap-3 ${
            align === "center" ? "justify-center" : ""
          }`}
        >
          {index && (
            <span className="font-mono text-xs text-[var(--accent)]">{index}</span>
          )}
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--color-muted)]">
            {label}
          </span>
          <span className="h-px w-10 bg-gradient-to-r from-[var(--accent)] to-transparent" />
        </div>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="font-display mt-4 text-4xl md:text-5xl font-bold tracking-tight text-balance">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.1}>
          <p className="mt-4 text-[var(--color-muted)] leading-relaxed">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
