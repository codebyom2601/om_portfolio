import * as React from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

// ── Stat item ─────────────────────────────────────────────────
const StatItem = ({ label, value }: { label: string; value: string }) => (
  <div className="flex flex-col gap-0.5">
    <span
      className="text-sm font-bold"
      style={{ color: "#C3E41D", fontFamily: "'Fira Code', monospace" }}
    >
      {value}
    </span>
    <span
      className="text-[10px] tracking-wider uppercase"
      style={{ color: "hsl(0 0% 45%)", fontFamily: "'Fira Code', monospace" }}
    >
      {label}
    </span>
  </div>
);

// ── Tag badge ─────────────────────────────────────────────────
const Tag = ({ label }: { label: string }) => (
  <span
    className="inline-flex px-2 py-0.5 rounded text-[10px] font-mono tracking-wide"
    style={{
      backgroundColor: "rgba(195,228,29,0.08)",
      border: "1px solid rgba(195,228,29,0.2)",
      color: "hsl(0 0% 65%)",
    }}
  >
    {label}
  </span>
);

// ── Props ─────────────────────────────────────────────────────
export interface ProjectCardProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  imageUrl?: string;
  gradientClass?: string;
  name: string;
  tagline: string;
  roleContext?: string;
  description: string;
  tags: string[];
  stats: { label: string; value: string }[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

// ── Component ─────────────────────────────────────────────────
const ProjectCard = React.forwardRef<HTMLAnchorElement, ProjectCardProps>(
  (
    {
      className,
      imageUrl,
      gradientClass,
      name,
      tagline,
      roleContext,
      description,
      tags,
      stats,
      githubUrl,
      liveUrl,
      featured,
      ...props
    },
    ref
  ) => {
    const [hovered, setHovered] = React.useState(false);
    
    // Default link is GitHub, fallback to liveUrl, or #
    const href = githubUrl || liveUrl || "#";

    return (
      <motion.a
        href={href}
        target={href !== "#" ? "_blank" : "_self"}
        rel={href !== "#" ? "noopener noreferrer" : ""}
        ref={ref}
        className={cn(
          "w-full overflow-hidden rounded-2xl flex flex-col group cursor-pointer",
          className
        )}
        style={{
          backgroundColor: featured ? "rgba(195,228,29,0.03)" : "hsl(0 0% 5%)",
          border: featured 
            ? "1px solid rgba(195,228,29,0.25)" 
            : "1px solid rgba(255,255,255,0.07)",
          boxShadow: hovered 
            ? (featured ? "0 10px 40px rgba(195,228,29,0.12)" : "0 10px 30px rgba(255,255,255,0.03)") 
            : "none",
        }}
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 280, damping: 22 }}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        {...(props as any)}
      >
        {/* ── Image/Gradient area ───────────────────────────────── */}
        <div className={cn("relative h-48 w-full overflow-hidden", gradientClass || "bg-neutral-900")}>
          {imageUrl && (
            <motion.img
              src={imageUrl}
              alt={name}
              className="h-full w-full object-cover"
              animate={{ scale: hovered ? 1.05 : 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          )}
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />

          {/* Accent glow top-right on hover */}
          <motion.div
            className="absolute top-0 right-0 w-32 h-32 pointer-events-none"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            style={{
              background: "radial-gradient(circle at top right, rgba(195,228,29,0.25), transparent 70%)",
            }}
          />

          {/* "View Project" centered overlay */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.9 }}
            transition={{ duration: 0.2 }}
            style={{ backdropFilter: "blur(2px)", backgroundColor: "rgba(0,0,0,0.3)" }}
          >
            <div 
              className="flex items-center gap-2 px-4 py-2 rounded-full font-mono text-xs tracking-wide"
              style={{
                backgroundColor: "rgba(0,0,0,0.6)",
                border: "1px solid rgba(255,255,255,0.15)",
                color: "hsl(0 0% 98%)",
                boxShadow: "0 4px 12px rgba(0,0,0,0.5)"
              }}
            >
              View Project
              <ArrowUpRight className="w-3.5 h-3.5" style={{ color: "#C3E41D" }} />
            </div>
          </motion.div>

          {/* Name & tagline overlay */}
          <div className="absolute bottom-0 left-0 w-full p-4 pointer-events-none">
            <h3
              className="text-lg font-bold leading-tight mb-1"
              style={{ color: "hsl(0 0% 98%)", fontFamily: "'Fira Code', monospace" }}
            >
              {name}
            </h3>
            <p
              className="text-xs"
              style={{ color: "hsl(0 0% 70%)", fontFamily: "'Antic', sans-serif" }}
            >
              {tagline}
            </p>
          </div>
          
          {/* Featured badge */}
          {featured && (
            <div className="absolute top-4 left-4">
              <span
                className="inline-flex px-2 py-1 rounded text-[9px] font-mono tracking-widest uppercase font-bold"
                style={{
                  backgroundColor: "rgba(195,228,29,0.15)",
                  color: "#C3E41D",
                  border: "1px solid rgba(195,228,29,0.3)",
                }}
              >
                Featured
              </span>
            </div>
          )}
        </div>

        {/* ── Body ─────────────────────────────────────── */}
        <div className="flex flex-col flex-1 p-5 gap-4">

          {/* Role Context */}
          {roleContext && (
            <p 
              className="text-xs font-semibold tracking-wide uppercase" 
              style={{ color: "#C3E41D", fontFamily: "'Antic', sans-serif" }}
            >
              {roleContext}
            </p>
          )}

          {/* Description */}
          <p
            className="text-[0.8rem] leading-relaxed"
            style={{ color: "hsl(0 0% 60%)", fontFamily: "'Antic', sans-serif" }}
          >
            {description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mt-auto">
            {tags.map((t) => <Tag key={t} label={t} />)}
          </div>

          {/* Divider */}
          <div
            className="h-px w-full my-1"
            style={{ backgroundColor: "rgba(255,255,255,0.05)" }}
          />

          {/* Stats */}
          <div className="flex justify-between">
            {stats.map((s) => (
              <StatItem key={s.label} label={s.label} value={s.value} />
            ))}
          </div>
        </div>
      </motion.a>
    );
  }
);

ProjectCard.displayName = "ProjectCard";
export { ProjectCard };
