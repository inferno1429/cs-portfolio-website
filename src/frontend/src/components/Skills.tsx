import { SKILLS_DATA } from "@/data/portfolio";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

type SkillItem = { name: string; level: number; icon: string };

function SkillRow({
  skill,
  animate,
  index,
}: { skill: SkillItem; animate: boolean; index: number }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span
            className="w-7 h-7 rounded-lg flex items-center justify-center text-sm flex-shrink-0"
            style={{ background: "oklch(0.6 0.22 255 / 0.08)" }}
            role="img"
            aria-label={skill.name}
          >
            {skill.icon}
          </span>
          <span className="text-sm font-medium text-foreground">
            {skill.name}
          </span>
        </div>
        <span className="text-xs text-muted-foreground tabular-nums font-mono">
          {skill.level}%
        </span>
      </div>
      <div
        className="h-1.5 rounded-full overflow-hidden"
        style={{ background: "oklch(0.6 0.22 255 / 0.1)" }}
      >
        <div
          className="h-full rounded-full transition-all ease-out"
          style={{
            width: animate ? `${skill.level}%` : "0%",
            transitionDuration: "1100ms",
            transitionDelay: animate ? `${120 + index * 60}ms` : "0ms",
            background:
              "linear-gradient(90deg, oklch(0.58 0.22 255), oklch(0.72 0.19 205))",
          }}
        />
      </div>
    </div>
  );
}

const CARD_ACCENTS = [
  { stripe: "oklch(0.58 0.22 255)", glow: "oklch(0.58 0.22 255 / 0.12)" }, // blue
  { stripe: "oklch(0.68 0.19 205)", glow: "oklch(0.68 0.19 205 / 0.12)" }, // cyan
  { stripe: "oklch(0.62 0.2 280)", glow: "oklch(0.62 0.2 280 / 0.12)" }, // purple
  { stripe: "oklch(0.72 0.18 150)", glow: "oklch(0.72 0.18 150 / 0.12)" }, // green
  { stripe: "oklch(0.76 0.18 60)", glow: "oklch(0.76 0.18 60 / 0.12)" }, // amber
];

function SkillCard({
  title,
  skills,
  animate,
  delay,
  accentIndex,
}: {
  title: string;
  skills: SkillItem[];
  animate: boolean;
  delay: number;
  accentIndex: number;
}) {
  const accent = CARD_ACCENTS[accentIndex % CARD_ACCENTS.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={animate ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className="panel rounded-2xl overflow-hidden flex flex-col"
      style={{ boxShadow: "0 4px 24px oklch(0 0 0 / 0.18)" }}
    >
      {/* Accent stripe header */}
      <div
        className="px-6 pt-5 pb-4 border-b border-border"
        style={{ background: accent.glow }}
      >
        <div className="flex items-center gap-2.5">
          <span
            className="w-2 h-5 rounded-full flex-shrink-0"
            style={{ background: accent.stripe }}
          />
          <h3 className="text-sm font-bold tracking-wide text-foreground">
            {title}
          </h3>
        </div>
      </div>

      {/* Skills list */}
      <div className="p-6 space-y-5 flex-1">
        {skills.map((s, i) => (
          <SkillRow key={s.name} skill={s} animate={animate} index={i} />
        ))}
      </div>
    </motion.div>
  );
}

export function Skills() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, {
    once: true,
    amount: 0.1,
  });

  return (
    <section id="skills" ref={ref} className="py-20 lg:py-28 bg-muted/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-2">
            What I&apos;m Learning
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Skills
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <SkillCard
            title="Programming Languages"
            skills={SKILLS_DATA.languages}
            animate={isInView}
            delay={0.1}
            accentIndex={0}
          />
          <SkillCard
            title="Frontend"
            skills={SKILLS_DATA.frontend}
            animate={isInView}
            delay={0.2}
            accentIndex={1}
          />
          <SkillCard
            title="Backend"
            skills={SKILLS_DATA.backend}
            animate={isInView}
            delay={0.3}
            accentIndex={2}
          />
          <SkillCard
            title="Tools"
            skills={SKILLS_DATA.tools}
            animate={isInView}
            delay={0.4}
            accentIndex={3}
          />
          <SkillCard
            title="Core Focus"
            skills={SKILLS_DATA.coreFocus}
            animate={isInView}
            delay={0.5}
            accentIndex={4}
          />
        </div>
      </div>
    </section>
  );
}
