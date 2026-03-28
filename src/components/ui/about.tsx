import { useEffect, useRef, useState } from "react";
import { Server, Layers, Brain, Trophy, Zap, Shield } from "lucide-react";

// ── FadeIn utility ────────────────────────────────────────────
interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}
const FadeIn: React.FC<FadeInProps> = ({ children, delay = 0, className = "" }) => {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => { if (ref.current) observer.unobserve(ref.current); };
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.65s ease-out ${delay}ms, transform 0.65s ease-out ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
};

// ── Accent text helper ─────────────────────────────────────────
const A = ({ children }: { children: React.ReactNode }) => (
  <span style={{ color: "#C3E41D", fontWeight: 600 }}>{children}</span>
);

// ── Cards ──────────────────────────────────────────────────────
const cards = [
  {
    icon: Server,
    title: "SaaS Systems",
    desc: "Multi-tenant architecture with role-based access and isolated tenant data pipelines.",
    featured: true,
  },
  {
    icon: Layers,
    title: "Microservices",
    desc: "Event-driven communication using Kafka and gRPC across distributed services.",
    featured: true,
  },
  {
    icon: Zap,
    title: "Backend APIs",
    desc: "Scalable REST APIs with authentication, rate limiting, and structured error handling.",
    featured: false,
  },
  {
    icon: Brain,
    title: "AI Integration",
    desc: "LangChain-powered backends enabling intelligent data retrieval and LLM interaction.",
    featured: false,
  },
  {
    icon: Shield,
    title: "System Performance",
    desc: "Reduced query latency by 34% through database indexing and caching strategies.",
    featured: false,
  },
  {
    icon: Trophy,
    title: "Hackathons",
    desc: "Top placements at national-level competitions — shipping full solutions under pressure.",
    featured: false,
  },
];

// ── Main Export ────────────────────────────────────────────────
export default function About() {
  const accent = "#C3E41D";
  const fg     = "hsl(0 0% 96%)";
  const muted  = "hsl(0 0% 55%)";

  return (
    <section
      id="about"
      className="relative w-full py-24 md:py-32 px-6 overflow-hidden"
      style={{ backgroundColor: "hsl(0 0% 0%)", color: fg }}
    >
      {/* Reduced-opacity background glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[220px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, rgba(195,228,29,0.035) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative max-w-4xl mx-auto">

        {/* ── Header block ────────────────────────────────── */}
        <FadeIn delay={0} className="mb-12">
          {/* Section label */}
          <div className="flex items-center gap-3 mb-5">
            <span
              className="text-[10px] font-mono tracking-[0.4em] uppercase"
              style={{ color: "hsl(0 0% 38%)" }}
            >
              01 &nbsp;/&nbsp; About
            </span>
            <div
              className="flex-1 h-px"
              style={{ background: "linear-gradient(to right, rgba(195,228,29,0.18), transparent)" }}
            />
          </div>

          {/* Title + personality in same block */}
          <h2
            className="font-bold tracking-tight mb-3"
            style={{
              fontSize: "clamp(2rem, 4.5vw, 3rem)",
              fontFamily: "'Fira Code', monospace",
              letterSpacing: "-0.02em",
              color: fg,
            }}
          >
            About Me
          </h2>

          {/* Personality line — anchored near title */}
          <p
            className="text-xs"
            style={{
              color: "hsl(0 0% 40%)",
              fontFamily: "'Fira Code', monospace",
              fontStyle: "italic",
              letterSpacing: "0.04em",
            }}
          >
            "I don't just write code — I think in systems."
          </p>
        </FadeIn>

        {/* ── Body text ────────────────────────────────────── */}
        <div className="flex flex-col gap-5 max-w-2xl mb-14">
          <FadeIn delay={100}>
            <p
              className="text-base md:text-[1.05rem] leading-[1.85]"
              style={{ color: muted, fontFamily: "'Antic', sans-serif" }}
            >
              I'm a <A>backend-focused software engineer</A> who builds scalable,
              reliable systems for real-world performance demands. My work spans
              backend architecture, API design, and highly scalable systems.
            </p>
          </FadeIn>

          <FadeIn delay={180}>
            <p
              className="text-base md:text-[1.05rem] leading-[1.85]"
              style={{ color: muted, fontFamily: "'Antic', sans-serif" }}
            >
              I've shipped a <A>multi-tenant SaaS platform</A>, microservices with
              Kafka and gRPC, and AI-powered backends using LangChain — reducing
              query latency by <A>34%</A> through caching and indexing optimizations.
              I primarily work with <A>Java and Spring Boot</A>.
            </p>
          </FadeIn>

          {/* CTA — border-only, minimal fill */}
          <FadeIn delay={270}>
            <div
              className="mt-1 pl-4 py-2.5"
              style={{
                borderLeft: `2px solid rgba(195,228,29,0.5)`,
              }}
            >
              <p
                className="text-[0.9rem] leading-relaxed"
                style={{ color: "hsl(0 0% 72%)", fontFamily: "'Antic', sans-serif" }}
              >
                Seeking <strong style={{ color: accent }}>backend or software engineering roles</strong> focused
                on building scalable systems where I can contribute from day one.
              </p>
            </div>
          </FadeIn>
        </div>

        {/* ── Card grid ─────────────────────────────────────── */}
        <FadeIn delay={350}>
          <p
            className="text-[10px] font-mono tracking-[0.4em] uppercase mb-6"
            style={{ color: "hsl(0 0% 38%)" }}
          >
            What I Build
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {cards.map(({ icon: Icon, title, desc, featured }, i) => (
            <FadeIn key={title} delay={390 + i * 65}>
              <div
                className="flex items-start gap-4 p-5 rounded-xl"
                style={{
                  backgroundColor: featured
                    ? "rgba(195,228,29,0.04)"
                    : "rgba(255,255,255,0.02)",
                  border: featured
                    ? "1px solid rgba(195,228,29,0.22)"
                    : "1px solid rgba(255,255,255,0.06)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.borderColor = "rgba(195,228,29,0.35)";
                  el.style.backgroundColor = "rgba(195,228,29,0.05)";
                  el.style.transform = "translateY(-2px)";
                  el.style.boxShadow = featured
                    ? "0 8px 32px rgba(195,228,29,0.1)"
                    : "0 6px 20px rgba(195,228,29,0.06)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.borderColor = featured
                    ? "rgba(195,228,29,0.22)"
                    : "rgba(255,255,255,0.06)";
                  el.style.backgroundColor = featured
                    ? "rgba(195,228,29,0.04)"
                    : "rgba(255,255,255,0.02)";
                  el.style.transform = "translateY(0)";
                  el.style.boxShadow = "none";
                }}
              >
                {/* Icon */}
                <div
                  className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center mt-0.5"
                  style={{
                    backgroundColor: featured
                      ? "rgba(195,228,29,0.12)"
                      : "rgba(195,228,29,0.07)",
                  }}
                >
                  <Icon
                    className="w-4 h-4"
                    style={{ color: featured ? accent : "hsl(0 0% 55%)" }}
                    strokeWidth={1.8}
                  />
                </div>

                {/* Content */}
                <div>
                  <p
                    className="text-sm font-semibold mb-1"
                    style={{
                      color: featured ? fg : "hsl(0 0% 78%)",
                      fontFamily: "'Fira Code', monospace",
                      letterSpacing: "0.02em",
                    }}
                  >
                    {title}
                    {featured && (
                      <span
                        className="ml-2 text-[9px] tracking-widest uppercase font-mono px-1.5 py-0.5 rounded"
                        style={{
                          color: accent,
                          backgroundColor: "rgba(195,228,29,0.1)",
                          verticalAlign: "middle",
                        }}
                      >
                        Core
                      </span>
                    )}
                  </p>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: muted, fontFamily: "'Antic', sans-serif" }}
                  >
                    {desc}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Bottom divider */}
        <FadeIn delay={850}>
          <div
            className="mt-16 h-px"
            style={{ background: "linear-gradient(to right, rgba(195,228,29,0.12), transparent)" }}
          />
        </FadeIn>

      </div>
    </section>
  );
}
