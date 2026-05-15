import { PROJECTS_DATA } from "@/data/portfolio";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

type Project = (typeof PROJECTS_DATA)[0] & { status?: string };

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, {
    once: true,
    amount: 0.15,
  });

  const isPlanned = project.status === "planned";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
      data-ocid={`projects.item.${index + 1}`}
      className="panel rounded-2xl overflow-hidden group transition-all duration-300 hover:-translate-y-1.5 flex flex-col"
      style={{ boxShadow: "0 4px 24px oklch(0 0 0 / 0.18)" }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.boxShadow =
          "0 12px 40px oklch(0.6 0.22 255 / 0.22), 0 4px 16px oklch(0 0 0 / 0.22)";
        el.style.borderColor = "oklch(0.6 0.22 255 / 0.45)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.boxShadow = "0 4px 24px oklch(0 0 0 / 0.18)";
        el.style.borderColor = "";
      }}
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden bg-muted/20">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="absolute inset-0 opacity-30 group-hover:opacity-10 transition-opacity"
          style={{
            background:
              "linear-gradient(to bottom, transparent 50%, oklch(0.18 0.03 240))",
          }}
        />
        {/* Planned overlay badge on image */}
        {isPlanned && (
          <div
            className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-xs font-semibold"
            style={{
              background: "oklch(0.18 0.04 240 / 0.9)",
              border: "1px solid oklch(0.55 0.1 255 / 0.4)",
              color: "oklch(0.65 0.18 255)",
              backdropFilter: "blur(6px)",
            }}
          >
            Planned
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-base font-semibold text-foreground mb-2">
          {project.title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed flex-1">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mt-4">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-md text-xs font-medium text-muted-foreground bg-muted/50 border border-border"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Footer: Coming Soon badge for planned projects */}
        <div
          className="flex items-center gap-2 mt-5 pt-4"
          style={{ borderTop: "1px solid oklch(var(--border))" }}
        >
          {isPlanned ? (
            <span
              className="px-3 py-1.5 rounded-lg text-xs font-medium"
              style={{
                background: "oklch(0.22 0.03 240 / 0.6)",
                border: "1px solid oklch(0.45 0.06 240 / 0.5)",
                color: "oklch(0.55 0.05 240)",
              }}
            >
              Coming Soon
            </span>
          ) : null}
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, {
    once: true,
    amount: 0.05,
  });

  return (
    <section id="projects" ref={ref} className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-8"
        >
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-2">
            What I&apos;m Building
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Projects
          </h2>
        </motion.div>

        {/* Status banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mb-10 px-5 py-4 rounded-xl flex items-start gap-3"
          style={{
            background: "oklch(0.18 0.04 255 / 0.5)",
            border: "1px solid oklch(0.55 0.1 255 / 0.25)",
          }}
        >
          <span className="text-base mt-0.5" aria-hidden="true">
            🚧
          </span>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Currently working on building real-world projects.{" "}
            <span className="text-foreground font-medium">
              This section will be updated as I complete them.
            </span>
          </p>
        </motion.div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          data-ocid="projects.list"
        >
          {PROJECTS_DATA.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
