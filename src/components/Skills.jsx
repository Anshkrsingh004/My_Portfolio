import { skills } from "../data/content";
import SectionHeading from "./ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "./ui/Reveal";
import Icon from "./ui/Icons";

const categoryIcon = {
  Languages: "terminal",
  Frontend: "layers",
  Backend: "server",
  "AI / ML": "brain",
  Databases: "database",
  "Tools & DevOps": "wrench",
};

export default function Skills() {
  return (
    <section id="skills" className="section-pad relative bg-grid">
      <div className="container-x">
        <SectionHeading
          index="02"
          label="Skills"
          title="My toolkit."
          description="The languages, frameworks, and tools I reach for to build full-stack apps and AI systems."
        />

        <StaggerGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => (
            <StaggerItem key={group.category}>
              <div className="card group h-full p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)] transition-colors group-hover:bg-[var(--accent)]/20">
                    <Icon name={categoryIcon[group.category] || "spark"} size={18} />
                  </span>
                  <h3 className="font-display text-lg font-semibold">{group.category}</h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
