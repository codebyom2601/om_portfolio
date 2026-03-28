import { useEffect, useRef, useState } from "react";
import OrbitingSkills from "@/components/ui/orbiting-skills";
import { Server, Layers, Zap, Database, Brain, Cpu } from "lucide-react";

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

// ── Static Skill Groups ───────────────────────────────────────
const skillGroups = [
  {
    id: "backend-dev",
    title: "Backend Core",
    icon: Server,
    desc: "Implementing secure RESTful APIs and optimized business logic for high-traffic environments.",
    items: ["Java", "Spring Boot", "REST APIs"],
  },
  {
    id: "architecture",
    title: "Architecture",
    icon: Layers,
    desc: "Designing stateless microservices, API gateways, and isolated multi-tenant SaaS topologies.",
    items: ["Microservices", "Scalable Infrastructure", "SaaS Infrastructure"],
  },
  {
    id: "data",
    title: "Data & Storage",
    icon: Database,
    desc: "Optimizing relational schemas, query performance, and NoSQL document data modeling.",
    items: ["MySQL", "PostgreSQL", "MongoDB"],
  },
  {
    id: "messaging",
    title: "Event-Driven Comm.",
    icon: Zap,
    desc: "Building real-time pub/sub pipelines and low-latency RPC communication between services.",
    items: ["Kafka", "gRPC", "WebSockets"],
  },
  {
    id: "ai",
    title: "AI & Data Systems",
    icon: Brain,
    desc: "Orchestrating agentic LLM workflows and context-aware retrieval augmented generation.",
    items: ["LangChain", "RAG", "Vector Embeddings"],
  },
  {
    id: "infra",
    title: "Infrastructure",
    icon: Cpu,
    desc: "Containerizing backend services and managing immutable deployments across environments.",
    items: ["Docker", "Git", "Linux"],
  },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const fg    = "hsl(0 0% 96%)";
  const muted = "hsl(0 0% 55%)";

  return (
    <section
      id="skills"
      className="relative w-full py-24 md:py-32 px-6 overflow-hidden"
      style={{ backgroundColor: "hsl(0 0% 0%)", color: fg }} // Solid black to alternate with Projects
    >
      <div className="relative max-w-6xl mx-auto">
        
        {/* ── Section Header ─────────────────────────────── */}
        <FadeIn delay={0} className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span
              className="text-[10px] font-mono tracking-[0.4em] uppercase"
              style={{ color: "hsl(0 0% 38%)" }}
            >
              02 &nbsp;/&nbsp; Capabilities
            </span>
            <div
              className="flex-1 h-px max-w-sm"
              style={{ background: "linear-gradient(to right, rgba(195,228,29,0.18), transparent)" }}
            />
          </div>
          <h2
            className="font-bold tracking-tight mb-2"
            style={{
              fontSize: "clamp(2rem, 4.5vw, 3rem)",
              fontFamily: "'Fira Code', monospace",
              letterSpacing: "-0.02em",
              color: fg,
            }}
          >
            Backend System Map
          </h2>
          <p
            className="text-sm md:text-base max-w-xl"
            style={{ color: muted, fontFamily: "'Antic', sans-serif", lineHeight: 1.7 }}
          >
            Hover over the orbit map or category cards to see the technology stack topology. 
            Focused on robust application architecture, scalable messaging, and performant data storage.
          </p>
        </FadeIn>

        {/* ── 2-Column Split Layout ──────────────────────── */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Left: Orbiting Visual */}
          <FadeIn delay={200} className="w-full lg:w-[45%] flex justify-center lg:justify-start -mt-4 lg:mt-0">
            <OrbitingSkills activeCategory={activeCategory} onHoverCategory={setActiveCategory} />
          </FadeIn>

          {/* Right: Static Lists Grid */}
          <div className="w-full lg:w-[55%] flex flex-col gap-4 relative z-10 lg:pl-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skillGroups.map((group, index) => {
                const isActive = activeCategory === group.id;
                
                return (
                  <FadeIn key={group.id} delay={300 + index * 60}>
                    <div 
                      className="p-5 rounded-2xl transition-all duration-300 h-full flex flex-col cursor-default"
                      style={{
                        backgroundColor: isActive ? "rgba(195,228,29,0.04)" : "rgba(255,255,255,0.015)",
                        border: isActive ? "1px solid rgba(195,228,29,0.25)" : "1px solid rgba(255,255,255,0.05)",
                        transform: isActive ? "translateY(-4px)" : "translateY(0)",
                        boxShadow: isActive ? "0 8px 30px rgba(195,228,29,0.08)" : "none",
                      }}
                      onMouseEnter={() => setActiveCategory(group.id)}
                      onMouseLeave={() => setActiveCategory(null)}
                    >
                      <div className="mb-4 flex-grow">
                        <h3 
                          className="text-sm font-bold mb-1.5 transition-colors duration-300 flex items-center gap-2" 
                          style={{ color: isActive ? "#C3E41D" : fg, fontFamily: "'Fira Code', monospace" }}
                        >
                          <group.icon className="w-4 h-4" />
                          {group.title}
                        </h3>
                        <p 
                          className="text-[11px] leading-relaxed font-mono opacity-80"
                          style={{ color: isActive ? "hsl(0 0% 90%)" : "hsl(0 0% 55%)", transition: "color 0.3s" }}
                        >
                          {group.desc}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2 mt-auto">
                        {group.items.map(item => (
                          <span
                            key={item}
                            className="inline-flex px-2.5 py-1 rounded text-[11px] tracking-wide transition-colors duration-300"
                            style={{
                              backgroundColor: isActive ? "rgba(195,228,29,0.12)" : "rgba(255,255,255,0.04)",
                              color: isActive ? "#C3E41D" : "hsl(0 0% 70%)",
                              border: isActive ? "1px solid rgba(195,228,29,0.2)" : "1px solid rgba(255,255,255,0.06)",
                              fontFamily: "'Fira Code', monospace"
                            }}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>

        </div>
        
        {/* Bottom divider */}
        <FadeIn delay={800}>
          <div
            className="mt-24 h-px"
            style={{ background: "linear-gradient(to right, rgba(195,228,29,0.12), transparent)" }}
          />
        </FadeIn>
      </div>
    </section>
  );
}
