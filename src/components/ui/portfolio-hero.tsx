import React, { useState, useEffect, useRef, useMemo } from "react";
import { Menu, X, ChevronDown, ExternalLink } from "lucide-react";
import { BeamsBackground } from "@/components/ui/beams-background";

// ── BlurText ─────────────────────────────────────────────────
interface BlurTextProps {
  text: string;
  delay?: number;
  animateBy?: "words" | "letters";
  direction?: "top" | "bottom";
  className?: string;
  style?: React.CSSProperties;
}

const BlurText: React.FC<BlurTextProps> = ({
  text,
  delay = 50,
  animateBy = "words",
  direction = "top",
  className = "",
  style,
}) => {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => { if (ref.current) observer.unobserve(ref.current); };
  }, []);

  const segments = useMemo(
    () => (animateBy === "words" ? text.split(" ") : text.split("")),
    [text, animateBy]
  );

  return (
    <p ref={ref} className={`inline-flex flex-wrap ${className}`} style={style}>
      {segments.map((segment, i) => (
        <span
          key={i}
          style={{
            display: "inline-block",
            filter: inView ? "blur(0px)" : "blur(10px)",
            opacity: inView ? 1 : 0,
            transform: inView
              ? "translateY(0)"
              : `translateY(${direction === "top" ? "-20px" : "20px"})`,
            transition: `all 0.55s ease-out ${i * delay}ms`,
          }}
        >
          {segment}
          {animateBy === "words" && i < segments.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </p>
  );
};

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
        transform: inView ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 0.6s ease-out ${delay}ms, transform 0.6s ease-out ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
};

// ── Main Component ────────────────────────────────────────────
export default function Component() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMenuOpen &&
        menuRef.current &&
        buttonRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen]);

  const menuItems = [
    { label: "HOME",       href: "#",           highlight: true },
    { label: "ABOUT",      href: "#about" },
    { label: "CAPABILITIES",href: "#skills" },
    { label: "WORK",       href: "#projects" },
    { label: "EXPERIENCE", href: "#experience" },
    { label: "CONTACT",    href: "#contact" },
  ];

  const accent = "#C3E41D";
  const fg     = "hsl(0 0% 100%)";
  const muted  = "hsl(0 0% 55%)";

  return (
    <BeamsBackground intensity="strong">

      {/* ── Header ──────────────────────────────────── */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-5">
        <nav className="flex items-center justify-between max-w-screen-xl mx-auto">

          {/* Hamburger */}
          <div className="relative">
            <button
              ref={buttonRef}
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-neutral-400 hover:text-white transition-colors duration-200"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen
                ? <X className="w-7 h-7" strokeWidth={2} />
                : <Menu className="w-7 h-7" strokeWidth={2} />}
            </button>

            {isMenuOpen && (
              <div
                ref={menuRef}
                className="absolute top-full left-0 w-52 mt-2 ml-2 p-3 rounded-xl z-[100]"
                style={{
                  backgroundColor: "hsl(0 0% 4%)",
                  border: `1px solid rgba(195,228,29,0.25)`,
                  boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
                }}
              >
                {menuItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-base font-bold tracking-widest py-1.5 px-2 rounded-md transition-colors duration-200"
                    style={{ color: item.highlight ? accent : fg }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = accent; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = item.highlight ? accent : fg; }}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Empty right slot for balance */}
          <div className="w-14" />
        </nav>
      </header>

      {/* ── Hero Content ────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-24 pb-16">

        {/* Ghost BG initials — decorative only, z-0 relative to section */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none"
          aria-hidden="true"
        >
          {["OM", "P"].map((word) => (
            <span
              key={word}
              className="font-bold leading-none"
              style={{
                fontSize: "clamp(110px, 26vw, 300px)",
                fontFamily: "'Fira Code', monospace",
                color: "transparent",
                WebkitTextStroke: "1.5px rgba(195,228,29,0.07)",
                letterSpacing: "-0.04em",
                lineHeight: 0.88,
              }}
            >
              {word}
            </span>
          ))}
        </div>

        {/* Two-column layout */}
        <div className="relative w-full max-w-screen-lg mx-auto flex flex-col md:flex-row items-center justify-center gap-12 md:gap-20">

          {/* ── LEFT: Text Content ─────────────────── */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-5 flex-1">

            {/* Full Name */}
            <BlurText
              text="Om Pampattiwar"
              delay={100}
              animateBy="words"
              direction="top"
              className="font-bold justify-center md:justify-start"
              style={{
                fontSize: "clamp(2.2rem, 5.5vw, 4.5rem)",
                fontFamily: "'Fira Code', monospace",
                letterSpacing: "-0.02em",
                color: fg,
                lineHeight: 1.05,
              }}
            />

            {/* Role */}
            <FadeIn delay={350}>
              <span
                className="text-xs sm:text-sm md:text-[0.8rem] tracking-[0.15em] uppercase font-semibold"
                style={{ color: accent, fontFamily: "'Fira Code', monospace" }}
              >
                Software Engineer&nbsp;&nbsp;|&nbsp;&nbsp;Backend Development
              </span>
            </FadeIn>

            {/* Accent rule */}
            <FadeIn delay={480}>
              <div
                className="w-12 h-px rounded-full md:mx-0 mx-auto"
                style={{ backgroundColor: accent, opacity: 0.45 }}
              />
            </FadeIn>

            {/* Tagline */}
            <FadeIn delay={580} className="max-w-lg">
              <p
                className="text-sm sm:text-base md:text-[1.05rem] leading-relaxed"
                style={{ color: muted, fontFamily: "'Antic', sans-serif" }}
              >
                Building scalable backend systems with Java, Spring Boot &amp; Microservices.
              </p>
            </FadeIn>

            {/* CTA Buttons */}
            <FadeIn
              delay={750}
              className="flex flex-row flex-wrap gap-3 justify-center md:justify-start mt-1"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold tracking-wide transition-all duration-300 hover:scale-105 active:scale-95"
                style={{
                  backgroundColor: accent,
                  color: "hsl(0 0% 5%)",
                  fontFamily: "'Fira Code', monospace",
                  boxShadow: `0 0 24px rgba(195,228,29,0.4)`,
                }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 0 42px rgba(195,228,29,0.7)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "0 0 24px rgba(195,228,29,0.4)"; }}
              >
                <ExternalLink className="w-4 h-4" />
                View Projects
              </a>

            </FadeIn>
          </div>

          {/* ── RIGHT: Avatar (desktop only) ───────── */}
          {/*
            TO ADD YOUR PHOTO:
            Replace the inner <div> (initials block) with:
            <img src="YOUR_PHOTO_URL" alt="Om Pampattiwar" className="w-full h-full object-cover" />
          */}
          <FadeIn delay={300} className="hidden md:flex flex-shrink-0 items-center justify-center">
            <div className="relative w-72 h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden">
              <img
                src="/avtar.jpg"
                alt="Om Pampattiwar"
                className="w-full h-full object-cover"
              />
            </div>
          </FadeIn>

        </div>

        {/* Scroll hint */}
        <button
          type="button"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
          aria-label="Scroll down"
        >
          <ChevronDown className="w-6 h-6 md:w-7 md:h-7" style={{ color: muted }} />
        </button>
      </section>
    </BeamsBackground>
  );
}
