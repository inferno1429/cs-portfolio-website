import { Award, BookOpen, Code2, GraduationCap } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

const STATS = [
  { label: "LeetCode", value: "Active", icon: Code2, color: "text-primary" },
  { label: "Focus", value: "AI+DSA", icon: BookOpen, color: "text-purple-400" },
  { label: "Mindset", value: "Builder", icon: Award, color: "text-green-400" },
  {
    label: "Stack",
    value: "JS+Py",
    icon: GraduationCap,
    color: "text-yellow-400",
  },
];

const INTERESTS = [
  "AI Product Engineering",
  "LLM Applications",
  "Full-Stack Development",
  "Data Structures & Algorithms",
  "API Development",
  "Problem Solving",
];

export function About() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref as React.RefObject<Element>, {
    once: true,
    amount: 0.15,
  });

  return (
    <section id="about" ref={ref} className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-2">
            Who I Am
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-12">
            About Me
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="space-y-5"
          >
            <p className="text-base text-muted-foreground leading-relaxed">
              I&apos;m Santhosh, a Computer Science student currently focused on
              becoming an{" "}
              <span className="text-foreground font-medium">
                AI Product Engineer
              </span>
              .
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              I am actively learning full-stack development (React, Node.js)
              along with Data Structures and Algorithms. Alongside this,
              I&apos;m exploring the LLM product layer — learning how to build
              real-world applications using AI models.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              Right now, my focus is on building strong fundamentals and
              applying them by creating practical projects. I regularly solve
              problems on{" "}
              <span className="text-foreground font-medium">LeetCode</span> and
              work on improving my problem-solving and development skills.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              I believe in learning by building, and my goal is to create useful
              AI-powered applications that solve real problems.
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              {STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                  className="panel p-4 text-center rounded-2xl"
                  style={{ boxShadow: "0 2px 12px oklch(0 0 0 / 0.15)" }}
                >
                  <stat.icon
                    size={20}
                    className={`mx-auto mb-2 ${stat.color}`}
                  />
                  <p className="text-xl font-bold text-foreground">
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Interests */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="space-y-4"
          >
            <div className="panel p-6 rounded-2xl">
              <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wide">
                Interests & Focus Areas
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {INTERESTS.map((interest, i) => (
                  <motion.div
                    key={interest}
                    initial={{ opacity: 0, x: 12 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.4 + i * 0.07 }}
                    className="flex items-center gap-2.5 p-3 rounded-xl bg-muted/30 hover:bg-muted/60 transition-colors"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: "oklch(0.6 0.22 255)" }}
                    />
                    <span className="text-sm text-foreground font-medium">
                      {interest}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="panel p-6 rounded-2xl">
              <h3 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
                Career Goal
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                I&apos;m a beginner focused on learning by building. My goal is
                to develop strong fundamentals and eventually create AI-powered
                products that solve real problems. Currently open to learning
                opportunities, collaborations, and mentorship.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
