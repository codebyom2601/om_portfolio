import { useEffect, useRef, useState } from "react";
import { Terminal, Code, Brain, Shield } from "lucide-react";

// ── FadeIn Utility ────────────────────────────────────────────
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

// ── Experience Data ───────────────────────────────────────────
const experiences = [
  {
    role: "Backend Engineer (Project-Based)",
    context: "Self-Driven Development",
    duration: "2024 – Present",
    icon: Terminal,
    desc: "Designed and built scalable backend systems including a multi-tenant SaaS platform and microservices-based applications.",
    responsibilities: [
      "Developed 14+ REST APIs using Java and Spring Boot with role-based authentication.",
      "Designed microservices architecture with Kafka and gRPC for inter-service communication.",
      "Built AI-powered backend systems integrating LangChain and PostgreSQL.",
    ],
    impactTitle: "Impact",
    impact: [
      "Focused on performance optimization, reducing query latency by <span class='text-[#C3E41D] font-bold'>34%</span>.",
    ],
    tech: ["Java", "Spring Boot", "Kafka", "gRPC", "LangChain", "PostgreSQL"],
    featured: true,
  },
  {
    role: "AI Strategy & BI Intern",
    context: "AICTE & IBM SkillsBuild (CSRBOX)",
    duration: "Mar 2025 – Apr 2025",
    icon: Brain,
    desc: "Worked on AI-driven automation and scalable pipeline development for business use cases.",
    responsibilities: [
      "Developed automation workflows using Python for real-world applications.",
      "Built scalable AI pipelines focusing on performance and deployment.",
    ],
    impactTitle: "Focus",
    impact: [
      "Explored integration of AI systems into advanced backend workflows.",
    ],
    tech: ["Python", "AI Pipelines", "Workflow Automation"],
  },
  {
    role: "Cyber Security Intern",
    context: "CDAC",
    duration: "Nov 2022 – Mar 2023",
    icon: Shield,
    desc: "Worked on improving backend system security, hardening, and reliability.",
    responsibilities: [
      "Identified and precisely mitigated system vulnerabilities.",
      "Contributed to secure API design and debugging at the system level.",
    ],
    impactTitle: "Focus",
    impact: [
      "Strengthened understanding of backend reliability and network security principles.",
    ],
    tech: ["System Security", "API Security", "Vulnerability Mitigation"],
  },
  {
    role: "Hackathon Developer",
    context: "National-Level Competitions",
    duration: "2025 – 2026",
    icon: Code,
    desc: "Built complete backend systems under strict time constraints in extremely competitive environments.",
    responsibilities: [
      "Developed end-to-end backend solutions including APIs, architecture, and complex integrations.",
      "Delivered working production-ready prototypes within 24–36 hours under immense pressure.",
    ],
    impactTitle: "Achievements",
    impact: [
      "<span class='text-[#C3E41D] font-bold'>Finalist:</span> Top 50 / 1700 teams (Acropolis Prayatna 3.0)",
      "<span class='text-[#C3E41D] font-bold'>Top 10</span> / 981 teams (TechEchelons)",
      "<span class='text-[#C3E41D] font-bold'>Winner:</span> HackNex 24-hour hackathon",
    ],
    tech: ["APIs", "System Architecture", "Rapid Execution"],
  },
];

export default function Experience() {
  const fg    = "hsl(0 0% 96%)";
  const muted = "hsl(0 0% 55%)";
  const accent = "#C3E41D";

  return (
    <section
      id="experience"
      className="relative w-full py-24 md:py-32 px-6 overflow-hidden"
      style={{ backgroundColor: "hsl(0 0% 0%)", color: fg }}
    >
      <div className="relative max-w-4xl mx-auto">
        
        {/* ── Section Header ─────────────────────────────── */}
        <FadeIn delay={0} className="mb-16">
          <div className="flex items-center gap-3 mb-5">
            <span
              className="text-[10px] font-mono tracking-[0.4em] uppercase"
              style={{ color: "hsl(0 0% 38%)" }}
            >
              04 &nbsp;/&nbsp; Experience
            </span>
            <div
              className="flex-1 h-px max-w-sm"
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
            Engineering Experience
          </h2>
          <p
            className="text-sm md:text-base max-w-xl"
            style={{ color: muted, fontFamily: "'Antic', sans-serif", lineHeight: 1.8 }}
          >
            Applying backend engineering principles across real-world systems, internships, and highly competitive environments.
          </p>
        </FadeIn>

        {/* ── Timeline ───────────────────────────────────── */}
        <div className="relative border-l border-[rgba(255,255,255,0.08)] ml-3 md:ml-6 pl-6 md:pl-10 space-y-12 md:space-y-16">
          {experiences.map((exp, i) => (
            <FadeIn key={exp.role} delay={150 + i * 150} className="relative">
              
              {/* Timeline Node */}
              <div 
                className="absolute -left-[35px] md:-left-[51px] top-1 w-5 h-5 rounded-full flex items-center justify-center z-10"
                style={{ backgroundColor: "hsl(0 0% 0%)", border: exp.featured ? `2px solid ${accent}` : `2px solid rgba(195,228,29,0.3)` }}
              >
                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accent, opacity: exp.featured ? 1 : 0.6 }} />
              </div>

              {/* Card Content */}
              <div 
                className="relative p-6 md:p-8 rounded-2xl transition-all duration-300 group cursor-default"
                style={{
                  backgroundColor: exp.featured ? "rgba(195,228,29,0.03)" : "rgba(255,255,255,0.02)",
                  border: exp.featured ? "1px solid rgba(195,228,29,0.15)" : "1px solid rgba(255,255,255,0.05)",
                  boxShadow: exp.featured ? "0 4px 20px rgba(195,228,29,0.03)" : "none",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.backgroundColor = "rgba(195,228,29,0.03)";
                  el.style.borderColor = "rgba(195,228,29,0.15)";
                  el.style.transform = "translateY(-4px)";
                  el.style.boxShadow = "0 8px 30px rgba(195,228,29,0.05)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.backgroundColor = "rgba(255,255,255,0.02)";
                  el.style.borderColor = "rgba(255,255,255,0.05)";
                  el.style.transform = "translateY(0)";
                  el.style.boxShadow = "none";
                }}
              >
                {/* Header: Role & Context */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
                  <div className="flex items-center gap-4">
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)] transition-colors duration-300 group-hover:border-[rgba(195,228,29,0.2)]"
                    >
                      <exp.icon className="w-5 h-5" style={{ color: accent }} />
                    </div>
                    <div>
                      <h3 className="text-lg md:text-xl font-bold" style={{ color: fg, fontFamily: "'Fira Code', monospace" }}>
                        {exp.role}
                      </h3>
                      <p className="text-xs uppercase tracking-wider font-mono mt-1" style={{ color: "hsl(0 0% 65%)" }}>
                        {exp.context}
                      </p>
                    </div>
                  </div>
                  <div 
                    className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono self-start md:self-auto"
                    style={{ backgroundColor: "rgba(195,228,29,0.08)", color: accent, border: "1px solid rgba(195,228,29,0.2)" }}
                  >
                    {exp.duration}
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: fg, fontFamily: "'Antic', sans-serif" }}>
                  {exp.desc}
                </p>

                {/* Responsibilities */}
                <div className="mb-6 space-y-2">
                  {exp.responsibilities.map((req, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <span className="mt-1.5 w-1 h-1 rounded flex-shrink-0" style={{ backgroundColor: "rgba(195,228,29,0.6)" }} />
                      <p className="text-sm leading-relaxed" style={{ color: muted, fontFamily: "'Antic', sans-serif" }}>
                        {req}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Impact */}
                <div className="p-4 rounded-xl border mb-6" style={{ backgroundColor: "rgba(195,228,29,0.02)", borderColor: "rgba(195,228,29,0.1)" }}>
                  <h4 className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: accent, fontFamily: "'Fira Code', monospace" }}>
                    {exp.impactTitle}
                  </h4>
                  <div className="space-y-2">
                    {exp.impact.map((imp, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: accent, opacity: 0.8 }} />
                        <p 
                          className="text-sm leading-relaxed" 
                          style={{ color: "hsl(0 0% 90%)", fontFamily: "'Antic', sans-serif" }}
                          dangerouslySetInnerHTML={{ __html: imp }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies used */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {exp.tech.map(tech => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs rounded transition-colors group-hover:border-[rgba(195,228,29,0.2)]"
                      style={{ 
                        backgroundColor: "rgba(255,255,255,0.03)", 
                        color: "hsl(0 0% 70%)", 
                        border: "1px solid rgba(255,255,255,0.05)",
                        fontFamily: "'Fira Code', monospace" 
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>
            </FadeIn>
          ))}
        </div>

      </div>
    </section>
  );
}
