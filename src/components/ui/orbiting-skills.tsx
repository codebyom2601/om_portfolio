"use client";
import { useEffect, useState, memo } from "react";
import {
  Coffee,
  Server,
  Network,
  Layers,
  MessageSquare,
  ArrowRightLeft,
  Box,
  Brain,
  Database,
  Cpu,
  HardDrive,
  Leaf,
} from "lucide-react";

// --- Type Definitions ---
type GlowColor = "accent" | "muted";

interface SkillConfig {
  id: string;
  categoryId: string;
  orbitRadius: number;
  size: number;
  speed: number;
  icon: any;
  phaseShift: number;
  glowColor: GlowColor;
  label: string;
}

interface OrbitingSkillProps {
  config: SkillConfig;
  angle: number;
  isActive: boolean;
  onHover: (categoryId: string | null) => void;
}

interface GlowingOrbitPathProps {
  radius: number;
  glowColor?: GlowColor;
}

interface OrbitingSkillsProps {
  activeCategory?: string | null;
  onHoverCategory?: (categoryId: string | null) => void;
}

// --- Configuration for the Orbiting Skills ---
const skillsConfig: SkillConfig[] = [
  // Inner Orbit: Core Backend (radius 90)
  {
    id: "java",
    categoryId: "backend-dev",
    orbitRadius: 90,
    size: 46,
    speed: 0.6,
    icon: Coffee,
    phaseShift: 0,
    glowColor: "accent",
    label: "Java",
  },
  {
    id: "spring",
    categoryId: "backend-dev",
    orbitRadius: 90,
    size: 46,
    speed: 0.6,
    icon: Server,
    phaseShift: (2 * Math.PI) / 3,
    glowColor: "accent",
    label: "Spring Boot",
  },
  {
    id: "apis",
    categoryId: "backend-dev",
    orbitRadius: 90,
    size: 46,
    speed: 0.6,
    icon: Network,
    phaseShift: (4 * Math.PI) / 3,
    glowColor: "accent",
    label: "REST APIs",
  },

  // Middle Orbit: Systems & Messaging (radius 155)
  {
    id: "microservices",
    categoryId: "architecture",
    orbitRadius: 155,
    size: 42,
    speed: -0.4,
    icon: Layers,
    phaseShift: 0,
    glowColor: "muted",
    label: "Microservices",
  },
  {
    id: "kafka",
    categoryId: "messaging",
    orbitRadius: 155,
    size: 42,
    speed: -0.4,
    icon: MessageSquare,
    phaseShift: (2 * Math.PI) / 3,
    glowColor: "muted",
    label: "Kafka",
  },
  {
    id: "grpc",
    categoryId: "messaging",
    orbitRadius: 155,
    size: 42,
    speed: -0.4,
    icon: ArrowRightLeft,
    phaseShift: (4 * Math.PI) / 3,
    glowColor: "muted",
    label: "gRPC",
  },

  // Outer Orbit: Data, Infra, AI (radius 220)
  {
    id: "postgres",
    categoryId: "data",
    orbitRadius: 220,
    size: 40,
    speed: 0.25,
    icon: Database,
    phaseShift: 0,
    glowColor: "muted",
    label: "PostgreSQL",
  },
  {
    id: "mysql",
    categoryId: "data",
    orbitRadius: 220,
    size: 40,
    speed: 0.25,
    icon: HardDrive,
    phaseShift: Math.PI / 3,
    glowColor: "muted",
    label: "MySQL",
  },
  {
    id: "mongodb",
    categoryId: "data",
    orbitRadius: 220,
    size: 40,
    speed: 0.25,
    icon: Leaf,
    phaseShift: (2 * Math.PI) / 3,
    glowColor: "muted",
    label: "MongoDB",
  },
  {
    id: "docker",
    categoryId: "infra",
    orbitRadius: 220,
    size: 40,
    speed: 0.25,
    icon: Box,
    phaseShift: Math.PI,
    glowColor: "muted",
    label: "Docker",
  },
  {
    id: "langchain",
    categoryId: "ai",
    orbitRadius: 220,
    size: 40,
    speed: 0.25,
    icon: Brain,
    phaseShift: (4 * Math.PI) / 3,
    glowColor: "muted",
    label: "LangChain",
  },
  {
    id: "rag",
    categoryId: "ai",
    orbitRadius: 220,
    size: 40,
    speed: 0.25,
    icon: Database,
    phaseShift: (5 * Math.PI) / 3,
    glowColor: "muted",
    label: "RAG",
  },
];

// --- Memoized Orbiting Skill Component ---
const OrbitingSkill = memo(({ config, angle, isActive, onHover }: OrbitingSkillProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const { orbitRadius, size, icon: Icon, label, glowColor, categoryId } = config;

  const x = Math.cos(angle) * orbitRadius;
  const y = Math.sin(angle) * orbitRadius;
  
  const isAccent = glowColor === "accent";
  const iconColor = (isAccent || isActive) ? "#C3E41D" : "hsl(0 0% 50%)";
  const glowHex = (isAccent || isActive) ? "195,228,29" : "255,255,255";
  
  // Active/Hover logic
  const visuallyActive = isHovered || isActive;

  return (
    <div
      className="absolute top-1/2 left-1/2 transition-all duration-300 ease-out"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        transform: `translate(calc(${x}px - 50%), calc(${y}px - 50%))`,
        zIndex: visuallyActive ? 30 : 20,
      }}
      onMouseEnter={() => {
        setIsHovered(true);
        if (onHover) onHover(categoryId);
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        if (onHover) onHover(null);
      }}
    >
      <div
        className={`
          relative w-full h-full flex items-center justify-center rounded-full
          transition-all duration-300 cursor-default
          ${visuallyActive ? "scale-110" : "scale-100 opacity-85 hover:opacity-100"}
        `}
        style={{
          backgroundColor: (isAccent || visuallyActive) ? "rgba(195,228,29,0.08)" : "rgba(255,255,255,0.02)",
          border: (isAccent || visuallyActive) ? "1px solid rgba(195,228,29,0.3)" : "1px solid rgba(255,255,255,0.05)",
          backdropFilter: "blur(4px)",
          boxShadow: visuallyActive
            ? `0 0 24px rgba(${glowHex}, 0.25), inset 0 0 12px rgba(${glowHex}, 0.15)`
            : "none",
        }}
      >
        <Icon size={size * 0.45} color={iconColor} strokeWidth={visuallyActive ? 2 : 1.5} className="transition-all duration-300" />
        
        {/* Tooltip Label */}
        <div 
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded text-[10px] font-mono whitespace-nowrap pointer-events-none transition-opacity duration-200"
          style={{
            backgroundColor: "rgba(0,0,0,0.8)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "hsl(0 0% 90%)",
            opacity: isHovered ? 1 : 0,
            transform: isHovered ? "translate(-50%, 0)" : "translate(-50%, -4px)",
          }}
        >
          {label}
        </div>
      </div>
    </div>
  );
});
OrbitingSkill.displayName = "OrbitingSkill";

// --- Optimized Orbit Path Component ---
const GlowingOrbitPath = memo(({ radius, glowColor = "muted" }: GlowingOrbitPathProps) => {
  const isAccent = glowColor === "accent";
  const borderCol = isAccent ? "rgba(195,228,29,0.25)" : "rgba(255,255,255,0.05)";
  const shadow = isAccent ? "0 0 30px rgba(195,228,29,0.05) inset" : "none";

  return (
    <div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
      style={{
        width: `${radius * 2}px`,
        height: `${radius * 2}px`,
        border: `1px dashed ${borderCol}`,
        boxShadow: shadow,
      }}
    />
  );
});
GlowingOrbitPath.displayName = "GlowingOrbitPath";

// --- Main Component ---
export default function OrbitingSkills({ activeCategory, onHoverCategory }: OrbitingSkillsProps) {
  const [time, setTime] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    let animationFrameId: number;
    let lastTime = performance.now();

    const animate = (currentTime: number) => {
      const deltaTime = (currentTime - lastTime) / 1000;
      lastTime = currentTime;
      setTime((prevTime) => prevTime + deltaTime);
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused]);

  return (
    <div
      className="relative w-full max-w-[500px] aspect-square flex items-center justify-center scale-90 sm:scale-100"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Central Node */}
      <div 
        className="relative z-10 flex flex-col items-center justify-center w-24 h-24 rounded-full shadow-2xl"
        style={{
          backgroundColor: "#111",
          border: "1px solid rgba(195,228,29,0.2)",
          boxShadow: "0 0 40px rgba(195,228,29,0.08), inset 0 0 20px rgba(195,228,29,0.05)"
        }}
      >
        <Cpu size={24} color="#C3E41D" strokeWidth={1.5} className="mb-1" />
        <span 
          className="text-[9px] font-mono tracking-widest text-center uppercase leading-tight"
          style={{ color: "hsl(0 0% 80%)" }}
        >
          Scalable<br/>Backend
        </span>
      </div>

      {/* Orbits */}
      <GlowingOrbitPath radius={90} glowColor="accent" />
      <GlowingOrbitPath radius={155} glowColor="muted" />
      <GlowingOrbitPath radius={220} glowColor="muted" />

      {/* Orbiting Icons */}
      {skillsConfig.map((config) => {
        const angle = time * config.speed + config.phaseShift;
        const isActive = activeCategory === config.categoryId;
        return (
          <OrbitingSkill
            key={config.id}
            config={config}
            angle={angle}
            isActive={isActive}
            onHover={(cat) => onHoverCategory && onHoverCategory(cat)}
          />
        );
      })}
    </div>
  );
}
