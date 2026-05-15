import { ChevronDown, ExternalLink, Github, Linkedin } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

function ConstellationCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    const particles: Particle[] = [];
    const PARTICLE_COUNT = 60;
    const MAX_DIST = 140;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(96,160,255,0.5)";
        ctx.fill();
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MAX_DIST) {
            const alpha = (1 - dist / MAX_DIST) * 0.25;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(96,160,255,${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full opacity-40"
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top, behavior: "smooth" });
  }
}

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.11 0.03 240) 0%, oklch(0.14 0.025 240) 50%, oklch(0.12 0.04 260) 100%)",
        }}
        aria-hidden="true"
      />

      <ConstellationCanvas />

      {/* Radial glow */}
      <div
        className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, oklch(0.6 0.22 255) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div>
            {/* Eyebrow */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-xs font-semibold tracking-[0.2em] uppercase text-muted-foreground mb-5"
            >
              AI PRODUCT ENGINEER&nbsp;&nbsp;|&nbsp;&nbsp;IN PROGRESS
            </motion.p>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight text-foreground mb-6"
            >
              SANTHOSH
              <br />
              <span className="gradient-text">V</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl font-semibold text-foreground/80 mb-4"
            >
              AI Product Engineer (in progress)
            </motion.p>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base text-muted-foreground max-w-lg leading-relaxed mb-8"
            >
              Building real-world AI-powered applications using React, Node.js,
              and LLMs. Currently focused on DSA, full-stack development, and AI
              product building.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-3 mb-8"
            >
              <button
                type="button"
                onClick={() => scrollTo("projects")}
                data-ocid="hero.primary_button"
                className="px-7 py-3.5 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:scale-[1.03] hover:brightness-110 active:scale-[0.98]"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.58 0.22 255), oklch(0.63 0.2 255))",
                  boxShadow:
                    "0 8px 28px oklch(0.6 0.22 255 / 0.4), 0 2px 6px oklch(0.6 0.22 255 / 0.2)",
                }}
              >
                View Projects
              </button>
              <button
                type="button"
                onClick={() => scrollTo("contact")}
                data-ocid="hero.secondary_button"
                className="px-7 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
                style={{
                  background: "oklch(0.22 0.04 240 / 0.7)",
                  border: "1.5px solid oklch(0.55 0.1 255 / 0.5)",
                  color: "oklch(0.88 0.02 240)",
                  backdropFilter: "blur(6px)",
                  boxShadow: "0 2px 10px oklch(0 0 0 / 0.25)",
                }}
                onMouseEnter={(e) => {
                  const t = e.currentTarget;
                  t.style.background = "oklch(0.28 0.06 255 / 0.6)";
                  t.style.borderColor = "oklch(0.65 0.18 255 / 0.7)";
                  t.style.color = "oklch(0.95 0.01 240)";
                }}
                onMouseLeave={(e) => {
                  const t = e.currentTarget;
                  t.style.background = "oklch(0.22 0.04 240 / 0.7)";
                  t.style.borderColor = "oklch(0.55 0.1 255 / 0.5)";
                  t.style.color = "oklch(0.88 0.02 240)";
                }}
              >
                Get In Touch
              </button>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex items-center gap-2"
            >
              <a
                href="https://github.com/santhoshv"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/50 hover:border-primary/40 transition-all"
              >
                <Github size={16} />
              </a>
              <a
                href="https://linkedin.com/in/santhoshv"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/50 hover:border-primary/40 transition-all"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="mailto:santhosh.v@example.com"
                aria-label="Email"
                className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/50 hover:border-primary/40 transition-all"
              >
                <ExternalLink size={16} />
              </a>
            </motion.div>
          </div>

          {/* Right: Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Outer glow ring */}
              <div
                className="absolute inset-0 rounded-full animate-pulse"
                style={{
                  background:
                    "radial-gradient(circle, oklch(0.72 0.18 200 / 0.25) 0%, transparent 70%)",
                  transform: "scale(1.3)",
                }}
                aria-hidden="true"
              />
              {/* Blue ring */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  padding: "3px",
                  background:
                    "linear-gradient(135deg, oklch(0.6 0.22 255), oklch(0.72 0.18 200))",
                  borderRadius: "50%",
                  transform: "scale(1.06)",
                }}
                aria-hidden="true"
              />
              {/* Avatar image */}
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-full overflow-hidden border-4 border-background animate-float">
                <img
                  src="/assets/santhu1-019d5e0d-bbc8-73c0-be78-77769f41b041.jpeg"
                  alt="Santhosh V"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating badge */}
              <div
                className="absolute -bottom-3 -right-3 px-3 py-2 rounded-xl border border-primary/30 text-xs font-semibold text-primary"
                style={{
                  background: "oklch(0.18 0.04 240 / 0.95)",
                  backdropFilter: "blur(8px)",
                  boxShadow: "0 4px 16px oklch(0.6 0.22 255 / 0.2)",
                }}
              >
                <span className="text-green-400 mr-1" aria-hidden="true">
                  ●
                </span>{" "}
                Open to Work
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground animate-bounce"
        aria-hidden="true"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown size={16} />
      </motion.div>
    </section>
  );
}
