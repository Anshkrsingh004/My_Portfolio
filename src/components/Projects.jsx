import { useState, useMemo } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { projects, projectCategories } from "../data/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import Icon from "./ui/Icons";

const filters = ["All", ...projectCategories];

const coverGradient = {
  "AI/ML": "from-cyan-500/25 via-sky-500/10 to-transparent",
  "Full-Stack": "from-violet-500/25 via-fuchsia-500/10 to-transparent",
  "Computer Vision": "from-teal-400/25 via-emerald-500/10 to-transparent",
};

function ProjectCard({ project }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`card group flex h-full flex-col overflow-hidden ${
        project.featured ? "ring-1 ring-[var(--accent)]/15" : ""
      }`}
    >
      {/* cover */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${
            coverGradient[project.category] || coverGradient["AI/ML"]
          }`}
        />
        <div className="absolute inset-0 bg-grid opacity-40" />
        {/* big faded initials */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display select-none text-7xl font-bold text-white/5 transition-transform duration-500 group-hover:scale-110">
            {project.title.slice(0, 2).toUpperCase()}
          </span>
        </div>
        {/* top row */}
        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
          <span className="chip !text-[var(--accent)]">{project.category}</span>
          <div className="flex items-center gap-2">
            {project.featured && (
              <span className="chip flex items-center gap-1 !text-amber-300">
                <Icon name="spark" size={11} /> Featured
              </span>
            )}
            <span className="font-mono text-xs text-[var(--color-muted)]">{project.year}</span>
          </div>
        </div>
        {/* hover overlay links */}
        <div className="absolute inset-0 flex items-center justify-center gap-3 bg-[var(--color-bg)]/60 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary !px-4 !py-2 text-sm"
            >
              Live demo <Icon name="external" size={15} />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost !px-4 !py-2 text-sm"
            >
              <Icon name="github" size={15} /> Code
            </a>
          )}
        </div>
      </div>

      {/* body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-semibold">{project.title}</h3>
        <p className="mt-0.5 text-sm text-[var(--accent)]/80">{project.subtitle}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--color-muted)]">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 5).map((t) => (
            <span key={t} className="chip !py-1 !text-[0.68rem]">
              {t}
            </span>
          ))}
          {project.tech.length > 5 && (
            <span className="chip !py-1 !text-[0.68rem]">+{project.tech.length - 5}</span>
          )}
        </div>

        {/* footer links (always visible for touch devices) */}
        <div className="mt-5 flex items-center gap-4 border-t border-[var(--color-line)] pt-4 text-sm">
          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[var(--color-ink)] transition-colors hover:text-[var(--accent)]"
            >
              <Icon name="external" size={15} /> Live
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-[var(--color-muted)]/50">
              <Icon name="external" size={15} /> Demo soon
            </span>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[var(--color-ink)] transition-colors hover:text-[var(--accent)]"
            >
              <Icon name="github" size={15} /> Source
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [active, setActive] = useState("All");

  const filtered = useMemo(
    () => (active === "All" ? projects : projects.filter((p) => p.category === active)),
    [active]
  );

  return (
    <section id="work" className="section-pad relative">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="03"
            label="Selected Work"
            title="Projects I've built."
            description="A mix of full-stack products, AI/ML systems, and computer-vision models — filter by what interests you."
          />

          {/* filters */}
          <Reveal delay={0.1}>
            <LayoutGroup>
              <div className="flex flex-wrap gap-2">
                {filters.map((f) => (
                  <button
                    key={f}
                    onClick={() => setActive(f)}
                    className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      active === f ? "text-[#04121a]" : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"
                    }`}
                  >
                    {active === f && (
                      <motion.span
                        layoutId="active-filter"
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)]"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{f}</span>
                  </button>
                ))}
              </div>
            </LayoutGroup>
          </Reveal>
        </div>

        <div className="mt-8 font-mono text-xs text-[var(--color-muted)]">
          {filtered.length} project{filtered.length !== 1 ? "s" : ""}
          {active !== "All" ? ` in ${active}` : ""}
        </div>

        <motion.div layout className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
