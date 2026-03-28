import { useEffect, useRef, useState } from "react";
import emailjs from "emailjs-com";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import Beams from "./beams-react-bits";

// ── Custom Social Icons ──────────────────────────────────────
const GithubIcon = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg 
    viewBox="0 0 24 24" 
    className={className} 
    style={style} 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedinIcon = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg 
    viewBox="0 0 24 24" 
    className={className} 
    style={style} 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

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

export default function Contact() {
  const fg    = "hsl(0 0% 96%)";
  const muted = "hsl(0 0% 55%)";
  const accent = "#C3E41D";

  const form = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  // Initialize EmailJS once on mount
  useEffect(() => {
    emailjs.init("KK-QjKsxlouzm4zvS");
  }, []);

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.current) return;
    
    // Spam protection: if hidden honeypot field is filled, silently ignore
    const formData = new FormData(form.current);
    if (formData.get("honeypot")) return;

    setLoading(true);
    setSuccess(false);
    setError(false);

    emailjs
      .sendForm(
        "service_w35e7bz",
        "template_89f9q2o",
        form.current,
        "KK-QjKsxlouzm4zvS"
      )
      .then(
        () => {
          setLoading(false);
          setSuccess(true);
          form.current!.reset();
          setTimeout(() => setSuccess(false), 5000); // Hide success after 5s
        },
        (err) => {
          setLoading(false);
          setError(true);
          console.error("EmailJS Error:", err);
          setTimeout(() => setError(false), 5000); // Hide error after 5s
        }
      );
  };

  return (
    <section
      id="contact"
      className="relative w-full py-24 md:py-32 px-6 overflow-hidden"
      style={{ backgroundColor: "black", color: fg }}
    >
      {/* ── React Bits Beams Background ────────────────── */}
      <div className="absolute inset-0 z-0 opacity-40">
        <Beams
          beamWidth={2.5}
          beamHeight={40}
          beamNumber={15}
          lightColor="#C3E41D"
          speed={1.5}
          noiseIntensity={1.5}
          scale={0.15}
          rotation={25}
        />
      </div>

      {/* ── Dark Readability Overlay ────────────────── */}
      <div className="absolute inset-0 z-1 bg-black/40 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        
        {/* ── Section Header (Tiny Label) ────────────────── */}
        <FadeIn delay={0} className="mb-12">
          <div className="flex items-center gap-3">
            <span
              className="text-[10px] font-mono tracking-[0.4em] uppercase"
              style={{ color: "hsl(0 0% 38%)" }}
            >
              05 &nbsp;/&nbsp; Contact
            </span>
            <div
              className="flex-1 h-px max-w-sm"
              style={{ background: "linear-gradient(to right, rgba(195,228,29,0.18), transparent)" }}
            />
          </div>
        </FadeIn>

        <div className="flex flex-col lg:flex-row justify-between gap-16 lg:gap-20">
          
          {/* ── LEFT COLUMN: Details ───────────────────────── */}
          <div className="flex-1 flex flex-col gap-10">
            <FadeIn delay={100}>
              <h2
                className="font-bold tracking-tight mb-4"
                style={{
                  fontSize: "clamp(2rem, 4vw, 3.5rem)",
                  fontFamily: "'Fira Code', monospace",
                  letterSpacing: "-0.02em",
                  color: fg,
                  lineHeight: 1.1
                }}
              >
                Let's Build Together
              </h2>
              <p
                className="text-sm md:text-base max-w-md"
                style={{ color: muted, fontFamily: "'Antic', sans-serif", lineHeight: 1.8 }}
              >
                I’m currently open to backend engineering roles, internships, and collaborative projects. 
                If you’re building scalable systems or interesting products, I’d love to connect.
              </p>
            </FadeIn>

            {/* Divider */}
            <FadeIn delay={200}>
              <div
                className="w-12 h-px"
                style={{ backgroundColor: accent, opacity: 0.3 }}
              />
            </FadeIn>

            {/* Contact Details List */}
            <FadeIn delay={300}>
              <h3 className="text-lg font-bold mb-6" style={{ fontFamily: "'Fira Code', monospace", color: fg }}>
                Contact Details
              </h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-4 text-sm md:text-base">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)]">
                    <Phone className="w-4 h-4" style={{ color: accent }} />
                  </div>
                  <span style={{ color: fg, fontFamily: "'Fira Code', monospace" }}>+91 9302771317</span>
                </li>
                <li className="flex items-center gap-4 text-sm md:text-base">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)]">
                    <Mail className="w-4 h-4" style={{ color: accent }} />
                  </div>
                  <a href="mailto:omajaypampattiwar99@gmail.com" className="hover:underline transition-all" style={{ color: fg, fontFamily: "'Fira Code', monospace" }}>
                    omajaypampattiwar99@gmail.com
                  </a>
                </li>
                <li className="flex items-center gap-4 text-sm md:text-base">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)]">
                    <MapPin className="w-4 h-4" style={{ color: accent }} />
                  </div>
                  <span style={{ color: fg, fontFamily: "'Antic', sans-serif" }}>Yavatmal, Maharashtra, India</span>
                </li>
              </ul>
            </FadeIn>

            {/* Social Links */}
            <FadeIn delay={400}>
              <ul className="space-y-4 max-w-sm">
                <li className="flex items-center gap-4 text-sm md:text-base">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)]">
                    <GithubIcon className="w-4 h-4" style={{ color: accent }} />
                  </div>
                  <a href="https://github.com/codebyom2601" target="_blank" rel="noopener noreferrer" className="hover:underline transition-all" style={{ color: fg, fontFamily: "'Fira Code', monospace" }}>
                    github.com/codebyom2601
                  </a>
                </li>
                <li className="flex items-center gap-4 text-sm md:text-base">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)]">
                    <LinkedinIcon className="w-4 h-4" style={{ color: accent }} />
                  </div>
                  <a href="https://linkedin.com/in/ompampattiwar" target="_blank" rel="noopener noreferrer" className="hover:underline transition-all" style={{ color: fg, fontFamily: "'Fira Code', monospace" }}>
                    linkedin.com/in/ompampattiwar
                  </a>
                </li>
              </ul>
            </FadeIn>

            {/* Quick Actions */}
            <FadeIn delay={500} className="pt-4 flex flex-wrap gap-4">
              <a
                href="mailto:omajaypampattiwar99@gmail.com"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-bold tracking-wide transition-all duration-300 hover:scale-105 active:scale-95"
                style={{
                  backgroundColor: "rgba(195,228,29,0.1)",
                  border: `1.5px solid rgba(195,228,29,0.4)`,
                  color: accent,
                  fontFamily: "'Fira Code', monospace",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgba(195,228,29,0.2)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgba(195,228,29,0.1)"; }}
              >
                <Mail className="w-4 h-4" />
                Email Me
              </a>
            </FadeIn>
          </div>

          {/* ── RIGHT COLUMN: Form ─────────────────────────── */}
          <div className="flex-1 lg:max-w-md w-full">
            <FadeIn delay={400} className="h-full">
              <div 
                className="p-8 md:p-10 rounded-2xl h-full flex flex-col"
                style={{
                  backgroundColor: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  boxShadow: "0 10px 40px rgba(0,0,0,0.5)"
                }}
              >
                <h3 className="text-xl font-bold mb-8" style={{ fontFamily: "'Fira Code', monospace", color: fg }}>
                  Send a Message
                </h3>

                <form ref={form} className="flex flex-col gap-5 flex-1" onSubmit={sendEmail}>
                  
                  {/* Hidden anti-spam field */}
                  <input type="text" name="honeypot" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />

                  <div className="flex flex-col gap-2">
                    <label htmlFor="user_name" className="text-sm font-semibold" style={{ color: fg, fontFamily: "'Antic', sans-serif" }}>Name</label>
                    <input 
                      type="text" 
                      id="user_name" 
                      name="user_name"
                      placeholder="Your Name" 
                      required
                      className="w-full px-4 py-3 rounded-lg outline-none transition-all duration-300"
                      style={{ 
                        backgroundColor: "rgba(0,0,0,0.3)", 
                        border: "1px solid rgba(255,255,255,0.1)",
                        color: fg,
                        fontFamily: "'Fira Code', monospace"
                      }}
                      onFocus={(e) => e.target.style.borderColor = accent}
                      onBlur={(e) => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="user_email" className="text-sm font-semibold" style={{ color: fg, fontFamily: "'Antic', sans-serif" }}>Email</label>
                    <input 
                      type="email" 
                      id="user_email" 
                      name="user_email"
                      placeholder="you@domain.com" 
                      required
                      pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$"
                      className="w-full px-4 py-3 rounded-lg outline-none transition-all duration-300"
                      style={{ 
                        backgroundColor: "rgba(0,0,0,0.3)", 
                        border: "1px solid rgba(255,255,255,0.1)",
                        color: fg,
                        fontFamily: "'Fira Code', monospace"
                      }}
                      onFocus={(e) => e.target.style.borderColor = accent}
                      onBlur={(e) => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
                    />
                  </div>

                  <div className="flex flex-col gap-2 flex-1">
                    <label htmlFor="message" className="text-sm font-semibold" style={{ color: fg, fontFamily: "'Antic', sans-serif" }}>Message</label>
                    <textarea 
                      id="message" 
                      name="message"
                      rows={4}
                      placeholder="Let me know how we can collaborate..." 
                      required
                      className="w-full px-4 py-3 rounded-lg outline-none transition-all duration-300 resize-none flex-1"
                      style={{ 
                        backgroundColor: "rgba(0,0,0,0.3)", 
                        border: "1px solid rgba(255,255,255,0.1)",
                        color: fg,
                        fontFamily: "'Fira Code', monospace"
                      }}
                      onFocus={(e) => e.target.style.borderColor = accent}
                      onBlur={(e) => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
                    />
                  </div>

                  <button 
                    type="submit"
                    disabled={loading}
                    className="mt-4 w-full flex items-center justify-center gap-2 py-3.5 rounded-lg text-sm font-bold tracking-wide transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed"
                    style={{
                      backgroundColor: accent,
                      color: "hsl(0 0% 5%)",
                      fontFamily: "'Fira Code', monospace",
                      boxShadow: `0 0 20px rgba(195,228,29,0.3)`
                    }}
                    onMouseEnter={(e) => { if(!loading) e.currentTarget.style.boxShadow = "0 0 30px rgba(195,228,29,0.5)"; }}
                    onMouseLeave={(e) => { if(!loading) e.currentTarget.style.boxShadow = `0 0 20px rgba(195,228,29,0.3)`; }}
                  >
                    {loading ? "Sending..." : "Send Message"} {!loading && <Send className="w-4 h-4 ml-1" />}
                  </button>

                  <div className="h-6 mt-1 text-center">
                    {success && (
                      <p className="text-sm font-mono tracking-wide" style={{ color: accent }}>
                        ✔ Message sent successfully!
                      </p>
                    )}
                    {error && (
                      <p className="text-sm font-mono tracking-wide" style={{ color: "#ef4444" }}>
                        ❌ Failed to send. Try again.
                      </p>
                    )}
                    {!success && !error && (
                      <p className="text-xs opacity-60 font-mono tracking-wide mt-1" style={{ color: muted }}>
                        I usually respond within 24–48 hours.
                      </p>
                    )}
                  </div>
                </form>

              </div>
            </FadeIn>
          </div>

        </div>
      </div>
      
      {/* ── Footer ─────────────────────────────────────── */}
      <FadeIn delay={600} className="mt-32 w-full text-center border-t border-[rgba(255,255,255,0.05)] pt-8">
        <p className="text-[11px] font-mono opacity-40 uppercase tracking-widest">
           Built by Om Pampattiwar
        </p>
      </FadeIn>
    </section>
  );
}
