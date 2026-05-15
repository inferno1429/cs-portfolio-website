import { TIMELINE_DATA } from "@/data/portfolio";
import { Briefcase, GitBranch, GraduationCap } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

const TYPE_CONFIG: Record<
  string,
  { icon: React.ElementType; color: string; bg: string }
> = {
  work: {
    icon: Briefcase,
    color: "text-primary",
    bg: "bg-primary/10 border-primary/30",
  },
  education: {
    icon: GraduationCap,
    color: "text-yellow-400",
    bg: "bg-yellow-400/10 border-yellow-400/30",
  },
  "open-source": {
    icon: GitBranch,
    color: "text-green-400",
    bg: "bg-green-400/10 border-green-400/30",
  },
};

export function Timeline() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, {
    once: true,
    amount: 0.08,
  });

  return (
    <section id="experience" ref={ref} className="py-20 lg:py-28 bg-muted/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-2">
            Learning Path
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Learning Journey
          </h2>
        </motion.div>

        <div className="relative max-w-3xl">
          {/* Vertical line */}
          <div
            className="absolute left-[3.25rem] top-0 bottom-0 w-px"
            style={{
              background:
                "linear-gradient(to bottom, transparent, oklch(0.6 0.22 255 / 0.4) 10%, oklch(0.6 0.22 255 / 0.4) 90%, transparent)",
            }}
            aria-hidden="true"
          />

          <div className="space-y-8">
            {TIMELINE_DATA.map((entry, i) => {
              const config = TYPE_CONFIG[entry.type] ?? TYPE_CONFIG.work;
              const Icon = config.icon;
              const entryKey = `${entry.year}-${entry.title}`;

              return (
                <motion.div
                  key={entryKey}
                  initial={{ opacity: 0, x: -24 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.12 }}
                  data-ocid={`experience.item.${i + 1}`}
                  className="flex gap-6"
                >
                  {/* Year */}
                  <div className="flex-shrink-0 w-12 pt-3 text-right">
                    <span className="text-xs font-mono font-semibold text-muted-foreground">
                      {entry.year}
                    </span>
                  </div>

                  {/* Dot */}
                  <div className="relative flex-shrink-0 mt-2.5">
                    <div
                      className={`w-9 h-9 rounded-xl border flex items-center justify-center ${config.bg}`}
                      style={{ boxShadow: "0 2px 12px oklch(0 0 0 / 0.2)" }}
                    >
                      <Icon size={15} className={config.color} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="panel p-5 rounded-2xl flex-1 mb-1">
                    <h3 className="text-sm font-semibold text-foreground">
                      {entry.title}
                    </h3>
                    <p className="text-xs text-primary mt-0.5 font-medium">
                      {entry.org}
                    </p>
                    <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                      {entry.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
