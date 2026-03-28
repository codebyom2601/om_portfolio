import { useEffect, useRef, useState } from "react";
import { ProjectCard } from "@/components/ui/project-card";

// ── FadeIn ────────────────────────────────────────────────────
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
      { threshold: 0.08 }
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
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.65s ease-out ${delay}ms, transform 0.65s ease-out ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
};

// ── Project data ──────────────────────────────────────────────
const projects = [
  {
    name: "Multi-Tenant SaaS Platform",
    tagline: "Role-based access · Isolated data pipelines",
    roleContext: "Built end-to-end backend architecture",
    gradientClass: "bg-gradient-to-br from-[#121212] via-[#1a2e0a] to-[#2c3e1a]",
    description: "Designed multi-tenant infrastructure handling diverse workloads with strict data isolation. Migrated legacy endpoints to scale securely.",
    tags: ["Java", "Spring Boot", "PostgreSQL", "JWT"],
    stats: [
      { label: "APIs Built", value: "18+" },
      { label: "Auth", value: "JWT + RBAC" },
      { label: "Pattern", value: "Multi-tenant" },
    ],
    githubUrl: "https://github.com/codebyom2601",
    featured: true,
  },
  {
    name: "Microservices E-Commerce",
    tagline: "Kafka · gRPC · Scalable Systems",
    roleContext: "Backend events implementation",
    gradientClass: "bg-gradient-to-br from-[#121212] via-[#0a1b2e] to-[#122b46]",
    description: "Split monolith into 6 independent services communicating via Kafka and gRPC, improving deployment speed and fault tolerance.",
    tags: ["Java", "Spring Boot", "Kafka", "gRPC"],
    stats: [
      { label: "Services", value: "6+" },
      { label: "Messaging", value: "Kafka" },
      { label: "RPC", value: "gRPC" },
    ],
    githubUrl: "https://github.com/codebyom2601",
  },
  {
    name: "AI-Powered Backend",
    tagline: "LangChain · Intelligent retrieval",
    roleContext: "Integration & optimization",
    gradientClass: "bg-gradient-to-br from-[#121212] via-[#2e0a29] to-[#3f163a]",
    description: "Integrated LangChain for context-aware responses and vector embeddings. Reduced overall database query latency by 34%.",
    tags: ["Java", "Spring Boot", "LangChain", "Vector DB"],
    stats: [
      { label: "Latency Cut", value: "34%" },
      { label: "Stack", value: "LangChain" },
      { label: "Retrieval", value: "RAG" },
    ],
    githubUrl: "https://github.com/codebyom2601",
  },
];

// ── Main Export ───────────────────────────────────────────────
export default function Projects() {
  const fg    = "hsl(0 0% 96%)";
  const muted = "hsl(0 0% 55%)";
  const accent = "#C3E41D";

  return (
    <section
      id="projects"
      className="relative w-full py-24 md:py-32 px-6 overflow-hidden"
      style={{ backgroundColor: "hsl(0 0% 2%)", color: fg }}
    >
      {/* Subtle BG glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, rgba(195,228,29,0.03) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative max-w-5xl mx-auto">

        {/* ── Section header ─────────────────────────────── */}
        <FadeIn delay={0} className="mb-14">
          <div className="flex items-center gap-3 mb-5">
            <span
              className="text-[10px] font-mono tracking-[0.4em] uppercase"
              style={{ color: "hsl(0 0% 38%)" }}
            >
              03 &nbsp;/&nbsp; Work
            </span>
            <div
              className="flex-1 h-px"
              style={{ background: "linear-gradient(to right, rgba(195,228,29,0.18), transparent)" }}
            />
          </div>
          <h2
            className="font-bold tracking-tight mb-3"
            style={{
              fontSize: "clamp(2rem, 4.5vw, 3rem)",
              fontFamily: "'Fira Code', monospace",
              letterSpacing: "-0.02em",
              color: fg,
            }}
          >
            What I've Built
          </h2>
          <p
            className="text-sm md:text-base max-w-lg"
            style={{ color: muted, fontFamily: "'Antic', sans-serif", lineHeight: 1.8 }}
          >
            Production-style systems focused on scalability, clean architecture,
            and real-world backend engineering.
          </p>
        </FadeIn>

        {/* ── Cards grid ─────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <FadeIn key={project.name} delay={150 + i * 100} className={project.featured ? "lg:col-span-1" : ""}>
              <ProjectCard {...project} className="h-full" />
            </FadeIn>
          ))}
        </div>

        {/* ── View more CTA ───────────────────────────────── */}
        <FadeIn delay={600} className="mt-12 flex justify-center">
          <a
            href="https://github.com/codebyom2601"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold tracking-wide transition-all duration-300 hover:scale-105 active:scale-95"
            style={{
              border: `1.5px solid rgba(195,228,29,0.4)`,
              color: accent,
              fontFamily: "'Fira Code', monospace",
              backgroundColor: "transparent",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgba(195,228,29,0.06)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "transparent"; }}
          >
            Explore All Projects →
          </a>
        </FadeIn>

        {/* Bottom divider */}
        <FadeIn delay={700}>
          <div
            className="mt-16 h-px"
            style={{ background: "linear-gradient(to right, rgba(195,228,29,0.12), transparent)" }}
          />
        </FadeIn>

      </div>
    </section>
  );
}
