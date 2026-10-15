import React, { useState, useEffect, useRef, useMemo } from "react";
import { Menu, X, ArrowUpRight, Mail } from "lucide-react";
import Lenis from "lenis";
import { ProgressiveBlur } from "./components/ui/progressive-blur";
import { Gallery4, type Gallery4Item } from "./components/ui/gallery4";
import { FaXTwitter, FaBluesky, FaYoutube, FaTwitch, FaDiscord } from "react-icons/fa6";

// ─── usePrefersReducedMotion ───────────────────────────────────────────────

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return reduced;
}

// ─── BlurText ────────────────────────────────────────────────────────────────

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
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.unobserve(el);
  }, []);

  const segments = useMemo(
    () => (animateBy === "words" ? text.split(" ") : text.split("")),
    [text, animateBy]
  );

  return (
    <p ref={ref} className={className} style={{ display: "inline-flex", flexWrap: "wrap", ...style }}>
      {segments.map((segment, i) => (
        <span
          key={i}
          style={
            prefersReducedMotion
              ? {
                  display: "inline-block",
                  opacity: inView ? 1 : 0,
                  transition: "opacity 200ms ease",
                }
              : {
                  display: "inline-block",
                  filter: inView ? "blur(0px)" : "blur(10px)",
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translateY(0)" : `translateY(${direction === "top" ? "-20px" : "20px"})`,
                  transition: `all 0.5s ease-out ${i * delay}ms`,
                }
          }
        >
          {segment}
          {animateBy === "words" && i < segments.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </p>
  );
};

// ─── FadeIn ──────────────────────────────────────────────────────────────────

const FadeIn: React.FC<{ children: React.ReactNode; className?: string; delay?: number }> = ({
  children, className = "", delay = 0,
}) => {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.unobserve(el);
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={
        prefersReducedMotion
          ? { opacity: inView ? 1 : 0, transition: `opacity 250ms ease ${delay}ms` }
          : {
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(30px)",
              transition: `all 0.7s ease-out ${delay}ms`,
            }
      }
    >
      {children}
    </div>
  );
};

// ─── SectionHeading ──────────────────────────────────────────────────────────

const SectionHeading: React.FC<{ children: string; isDark: boolean }> = ({ children, isDark }) => (
  <div style={{ marginBottom: "3rem" }}>
    <h2
      style={{
        fontFamily: "'Luckiest Guy', cursive",
        fontSize: "clamp(2rem, 5vw, 3.5rem)",
        fontWeight: 400,
        letterSpacing: "0.02em",
        color: "#7B9BF4",
        marginBottom: "0.5rem",
      }}
    >
      {children}
    </h2>
    <div
      style={{
        width: "60px",
        height: "3px",
        backgroundColor: isDark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.15)",
      }}
    />
  </div>
);

// ─── Data ────────────────────────────────────────────────────────────────────

const whatIDo = [
  {
    title: "Community Management",
    description: "building and maintaining communities where people feel valued and connected.",
    bullets: [
      "designing clear, intuitive server structures",
      "recruiting, training, and supporting staff teams",
      "planning and hosting community events",
      "conflict resolution and community safety",
      "fostering a positive, inclusive environment",
    ],
    note: "i care about clarity, fairness, and engagement. making sure every space i run feels safe, consistent, and enjoyable for everyone.",
  },
  {
    title: "Server Administration",
    description: "managing minecraft servers from the ground up.",
    bullets: [
      "configuring papermc/spigot setups",
      "installing and maintaining plugins",
      "optimizing performance and stability",
      "ensuring smooth cross-play experiences",
      "supporting players and keeping the community secure",
    ],
    note: "my focus is to deliver smooth gameplay, consistent uptime, and features that make a server feel exciting and long-term.",
  },
  {
    title: "Discord Management",
    description: "building clean, intuitive discord servers made for growth and safety.",
    bullets: [
      "channel and role structure design",
      "moderation systems and staff tooling",
      "bot setup and automation",
      "efficient workflows for staff teams",
    ],
    note: "i create servers that feel easy to navigate and organized, giving members a great experience and staff the tools they need to keep things running smoothly.",
  },
];

const projectItems: Gallery4Item[] = [
  {
    id: "backstreets",
    title: "The Backstreets",
    description:
      "a welcoming, community-focused discord server built around connection and conversation. i manage structure, staffing, moderation, and events to keep it welcoming and inclusive.",
    href: "https://discord.gg/",
    image:
      "/images/backstreets.webp",
  },
  {
    id: "nirblx",
    title: "nirblx Manager",
    description:
      "i handle commission requests, client messages, and scheduling for nirblx. i make sure inquiries are organized, responses are quick, and project communication stays smooth and professional.",
    href: "https://discord.com/users/950616786657771600",
    image:
      "/images/nirblx.webp",
  },
  {
    id: "ghostiesmp",
    title: "GhostieSMP",
    description:
      "a cross-play smp for the badboyhalo community. i worked with other admins to manage papermc setup, maintain plugins (including geysermc), optimize performance, and handle player support.",
    href: "https://twitter.com/ghostiesmp",
    image:
      "/images/ghostiesmp.webp",
  },
];

const links = [
  { label: "Twitter", href: "https://twitter.com/misclassifyy", icon: <FaXTwitter size={18} /> },
  { label: "Bluesky", href: "https://bsky.app/profile/misclassify.org", icon: <FaBluesky size={18} /> },
  { label: "YouTube", href: "https://youtube.com/@misclassify", icon: <FaYoutube size={18} /> },
  { label: "Twitch", href: "https://twitch.tv/misclassify", icon: <FaTwitch size={18} /> },
  { label: "Discord", href: "https://discord.com/users/787525664809943071", icon: <FaDiscord size={18} /> },
];

// ─── Main ────────────────────────────────────────────────────────────────────

// ─── LatestPosts ─────────────────────────────────────────────────────────────

interface BlogPost {
  title: string;
  url: string;
  date: string;
  summary: string;
}

// Reads the Zola blog feed at /blog/rss.xml. If there is no feed (e.g. on the
// Vite dev server) or it has no posts, the section simply doesn't render.
function useLatestPosts(limit: number): BlogPost[] {
  const [posts, setPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    const controller = new AbortController();

    (async () => {
      try {
        const res = await fetch("/blog/rss.xml", { signal: controller.signal });
        if (!res.ok) return;
        const doc = new DOMParser().parseFromString(await res.text(), "application/xml");
        const items = Array.from(doc.querySelectorAll("item")).slice(0, limit);
        setPosts(
          items.map((item) => {
            const text = (tag: string) => item.querySelector(tag)?.textContent?.trim() ?? "";
            const plain = (new DOMParser().parseFromString(text("description"), "text/html").body.textContent ?? "")
              .replace(/\s+/g, " ")
              .trim();
            const date = new Date(text("pubDate"));
            let url = text("link");
            try {
              url = new URL(url).pathname;
            } catch {
              /* keep as-is */
            }
            return {
              title: text("title"),
              url,
              date: isNaN(date.getTime())
                ? ""
                : date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }),
              summary: plain.length > 140 ? `${plain.slice(0, 140).trimEnd()}…` : plain,
            };
          })
        );
      } catch {
        /* no feed available: render nothing */
      }
    })();

    return () => controller.abort();
  }, [limit]);

  return posts;
}

const LatestPosts: React.FC<{
  isDark: boolean;
  sectionStyle: React.CSSProperties;
  cardBg: string;
  cardBorder: string;
  fg: string;
  muted: string;
}> = ({ isDark, sectionStyle, cardBg, cardBorder, fg, muted }) => {
  const posts = useLatestPosts(3);
  if (posts.length === 0) return null;

  return (
    <section id="blog" style={sectionStyle}>
      <FadeIn>
        <SectionHeading isDark={isDark}>LATEST POSTS</SectionHeading>
      </FadeIn>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}>
        {posts.map((post, i) => (
          <FadeIn key={post.url} delay={i * 80}>
            <a
              href={post.url}
              className="card-lift-sm"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                padding: "24px",
                borderRadius: "16px",
                backgroundColor: cardBg,
                border: `1px solid ${cardBorder}`,
                color: fg,
                textDecoration: "none",
              }}
            >
              {post.date && <span style={{ fontSize: "12px", color: muted }}>{post.date}</span>}
              <span style={{ fontSize: "18px", fontWeight: 600 }}>{post.title}</span>
              <span style={{ fontSize: "14px", lineHeight: 1.6, color: muted }}>{post.summary}</span>
            </a>
          </FadeIn>
        ))}
      </div>
      <FadeIn delay={300}>
        <a
          href="/blog/"
          className="nav-link"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            marginTop: "24px",
            color: "#7B9BF4",
            fontSize: "14px",
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          All posts <ArrowUpRight size={16} />
        </a>
      </FadeIn>
    </section>
  );
};

const AVATAR_SIZE = "clamp(80px, 14vw, 128px)";

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  useEffect(() => {
    // Respect the OS-level reduced-motion setting: skip the eased/hijacked
    // scroll entirely and let the browser scroll natively.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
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

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  const bg = isDark ? "#121212" : "#f8f8f8";
  const fg = isDark ? "#fff" : "#111";
  const muted = isDark ? "#888" : "#666";
  const cardBg = isDark ? "#1a1a1a" : "#fff";
  const cardBorder = isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";
  const inputBg = isDark ? "#151515" : "#fff";
  const inputBorder = isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.12)";

  const menuItems = [
    { label: "HOME", href: "#hero" },
    { label: "ABOUT", href: "#about" },
    { label: "WHAT I DO", href: "#skills" },
    { label: "PROJECTS", href: "#projects" },
    { label: "BLOG", href: "/blog/" },
    { label: "LINKS", href: "#links" },
    { label: "CONTACT", href: "#contact" },
  ];

  const sectionStyle: React.CSSProperties = {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "120px 24px",
  };

  return (
    <div
      style={{
        backgroundColor: bg,
        color: fg,
        transition: "background-color 0.3s, color 0.3s",
        minHeight: "100vh",
        position: "relative",
      }}
    >
      {/* Noise overlay */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          pointerEvents: "none",
          opacity: isDark ? 0.05 : 0.03,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
      />
      {/* ── Progressive Blur Overlay (top only) ─────────────── */}
      <div className="fixed inset-x-0 top-0 z-40">
        <ProgressiveBlur position="top" backgroundColor={bg} height="120px" blurAmount="6px" />
      </div>

      {/* ── Header ──────────────────────────────────────────────── */}
      <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, padding: "24px" }}>
        <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", maxWidth: "1400px", margin: "0 auto" }}>
          <div style={{ position: "relative" }}>
            <button
              ref={buttonRef}
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              className="icon-btn"
              style={{ padding: "8px", color: "var(--muted-foreground)", borderRadius: "8px" }}
            >
              {isMenuOpen ? <X size={32} strokeWidth={2} /> : <Menu size={32} strokeWidth={2} />}
            </button>

            {/* Always mounted so it can materialize/dematerialize from the
                button's position instead of hard-toggling in and out. */}
            <div
              ref={menuRef}
              role="menu"
              aria-hidden={!isMenuOpen}
              className="menu-panel"
              style={{
                position: "absolute", top: "100%", left: 0, width: "220px",
                marginTop: "8px", marginLeft: "16px", padding: "16px", borderRadius: "12px",
                backgroundColor: bg,
                boxShadow: isDark ? "0 20px 60px rgba(0,0,0,0.8)" : "0 20px 60px rgba(0,0,0,0.15)",
                zIndex: 100,
                transformOrigin: "top left",
                opacity: isMenuOpen ? 1 : 0,
                transform: isMenuOpen ? "scale(1) translateY(0)" : "scale(0.9) translateY(-8px)",
                pointerEvents: isMenuOpen ? "auto" : "none",
              }}
            >
              {menuItems.map((item, i) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  tabIndex={isMenuOpen ? 0 : -1}
                  className="nav-link"
                  style={{
                    display: "block", fontSize: "18px", fontWeight: 700,
                    letterSpacing: "-0.02em", padding: "6px 8px", borderRadius: "6px",
                    color: i === 0 ? "#7B9BF4" : fg,
                  }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            aria-pressed={isDark}
            className="interactive"
            style={{
              position: "relative", width: "64px", height: "32px", borderRadius: "9999px",
              backgroundColor: isDark ? "#222" : "#ddd",
              transition: "background-color 0.3s, transform 150ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <div
              className="theme-knob"
              style={{
                position: "absolute", top: "4px", left: "4px", width: "24px", height: "24px",
                borderRadius: "9999px", backgroundColor: isDark ? "#fff" : "#111",
                transform: isDark ? "translateX(32px)" : "translateX(0)", transition: "transform 0.3s",
              }}
            />
          </button>
        </nav>
      </header>

      {/* ── Hero ────────────────────────────────────────────────── */}
      <section id="hero" style={{ position: "relative", minHeight: "100vh", display: "flex", flexDirection: "column", overflow: "hidden", backgroundColor: "#c8ced8" }}>
        {/* Background image */}
        <img
          src="/images/hero-bg.webp"
          alt=""
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 1,
            pointerEvents: "none",
          }}
        />
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "100%", padding: "0 16px", textAlign: "center", zIndex: 1 }}>
          <div style={{ position: "relative" }}>
            <div>
              <BlurText
                text="MIS"
                delay={100}
                animateBy="letters"
                direction="top"
                style={{
                  color: "#7B9BF4",
                  fontFamily: "'Luckiest Guy', cursive",
                  fontWeight: 400,
                  fontSize: "clamp(70px, 16vw, 200px)",
                  lineHeight: 0.9,
                  letterSpacing: "0.03em",
                  textTransform: "uppercase",
                  justifyContent: "center",
                  whiteSpace: "nowrap",
                }}
              />
            </div>
            <div>
              <BlurText
                text="CLASSIFY"
                delay={100}
                animateBy="letters"
                direction="top"
                style={{
                  color: "#7B9BF4",
                  fontFamily: "'Luckiest Guy', cursive",
                  fontWeight: 400,
                  fontSize: "clamp(70px, 16vw, 200px)",
                  lineHeight: 0.9,
                  letterSpacing: "0.03em",
                  textTransform: "uppercase",
                  justifyContent: "center",
                  whiteSpace: "nowrap",
                }}
              />
            </div>

            {/* Profile picture */}
            <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", zIndex: 10 }}>
              <div
                style={{
                  width: "clamp(80px, 12vw, 150px)",
                  height: "clamp(80px, 12vw, 150px)",
                  borderRadius: "9999px",
                  overflow: "hidden",
                  boxShadow: "0 0 40px rgba(123,155,244,0.25), 0 20px 60px rgba(0,0,0,0.5)",
                  transition: "transform 0.3s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              >
                <img
                  src="/images/pfp.webp"
                  alt="misclassify"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Tagline */}
        <div style={{ position: "absolute", bottom: "clamp(64px, 10vh, 144px)", left: "50%", transform: "translateX(-50%)", width: "100%", padding: "0 24px", textAlign: "center", zIndex: 1 }}>
          <BlurText
            text="Community Manager & Server Administrator"
            delay={100}
            animateBy="words"
            direction="top"
            style={{
              fontFamily: "'Antic', sans-serif",
              fontSize: "clamp(14px, 2.5vw, 22px)",
              color: muted,
              justifyContent: "center",
              transition: "color 0.3s",
            }}
          />
        </div>

      </section>

      {/* ── About ───────────────────────────────────────────────── */}
      <section id="about" style={sectionStyle}>
        <FadeIn>
          <SectionHeading isDark={isDark}>ABOUT</SectionHeading>
        </FadeIn>
        <FadeIn>
          <div style={{ borderRadius: "24px", overflow: "hidden", backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}>
            {/* Banner: add public/images/banner.webp (3:1, e.g. 1500x500). The gradient shows until then. */}
            <div
              style={{
                height: "clamp(120px, 24vw, 240px)",
                backgroundImage: "url(/images/banner.webp), linear-gradient(135deg, #7B9BF4 0%, #c8ced8 100%)",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            <div style={{ padding: "0 clamp(20px, 4vw, 40px) clamp(24px, 4vw, 40px)" }}>
              <img
                src="/images/pfp.webp"
                alt="misclassify"
                style={{
                  display: "block",
                  width: AVATAR_SIZE,
                  height: AVATAR_SIZE,
                  borderRadius: "9999px",
                  objectFit: "cover",
                  border: `4px solid ${cardBg}`,
                  marginTop: `calc(${AVATAR_SIZE} / -2)`,
                }}
              />
              <div style={{ marginTop: "16px", fontFamily: "'Luckiest Guy', cursive", fontSize: "clamp(28px, 5vw, 40px)", letterSpacing: "0.02em", color: "#7B9BF4" }}>
                misclassify
              </div>
              <div style={{ fontSize: "14px", color: muted, marginBottom: "20px" }}>@misclassify.org</div>
        <BlurText
          text="hey, i'm mis (or misc). i manage minecraft servers and discord communities, focusing on creating spaces that feel welcoming, organized, and fun. i handle everything from infrastructure and moderation to events, systems, and community culture."
          delay={30}
          animateBy="words"
          direction="bottom"
          style={{
            fontSize: "clamp(18px, 2.5vw, 24px)",
            lineHeight: 1.7,
            color: muted,
            maxWidth: "720px",
          }}
        />
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ── Latest posts (from the Zola blog feed) ──────────────── */}
      <LatestPosts isDark={isDark} sectionStyle={sectionStyle} cardBg={cardBg} cardBorder={cardBorder} fg={fg} muted={muted} />

      {/* ── What I Do ───────────────────────────────────────────── */}
      <section id="skills" style={{ ...sectionStyle, overflow: "visible" }}>
        <FadeIn>
          <SectionHeading isDark={isDark}>WHAT I DO</SectionHeading>
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", gap: "24px" }}>
          {whatIDo.map((skill, i) => (
            <FadeIn key={skill.title} delay={i * 100}>
              <div
                className="card-border-hover"
                style={{
                  padding: "32px",
                  borderRadius: "16px",
                  backgroundColor: cardBg,
                  border: "1px solid var(--border)",
                  height: "100%",
                  position: "relative",
                  overflow: "visible",
                }}
              >
                <h3 style={{ fontSize: "20px", fontWeight: 600, color: "#7B9BF4", marginBottom: "8px" }}>
                  {skill.title}
                </h3>
                <p style={{ fontSize: "15px", lineHeight: 1.6, color: muted, marginBottom: "16px" }}>
                  {skill.description}
                </p>
                <ul style={{ marginBottom: "16px" }}>
                  {skill.bullets.map((b) => (
                    <li
                      key={b}
                      style={{
                        fontSize: "14px",
                        lineHeight: 1.8,
                        color: muted,
                        paddingLeft: "16px",
                        position: "relative",
                      }}
                    >
                      <span style={{ position: "absolute", left: 0, color: "#7B9BF4" }}>-</span>
                      {b}
                    </li>
                  ))}
                </ul>
                <p style={{ fontSize: "13px", lineHeight: 1.6, color: isDark ? "#555" : "#999", fontStyle: "italic" }}>
                  {skill.note}
                </p>
                {skill.title === "Community Management" && (
                  <img
                    src="/images/community-decor.webp"
                    alt=""
                    style={{
                      position: "absolute",
                      left: "-70px",
                      bottom: "-60px",
                      width: "150px",
                      height: "150px",
                      objectFit: "contain",
                      pointerEvents: "none",
                      zIndex: 3,
                    }}
                  />
                )}
                {skill.title === "Discord Management" && (
                  <img
                    src="/images/clyde.webp"
                    alt="Discord Clyde"
                    style={{
                      position: "absolute",
                      right: "-30px",
                      top: "-60px",
                      width: "150px",
                      height: "150px",
                      objectFit: "contain",
                      pointerEvents: "none",
                      zIndex: 3,
                    }}
                  />
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ── Projects ────────────────────────────────────────────── */}
      <div id="projects">
        <Gallery4
          title="Projects"
          items={projectItems}
        />
      </div>

      {/* ── Links ───────────────────────────────────────────────── */}
      <section id="links" style={sectionStyle}>
        <FadeIn>
          <SectionHeading isDark={isDark}>LINKS</SectionHeading>
        </FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "16px", position: "relative" }}>
          {links.map((link, i) => (
            <FadeIn key={link.label} delay={i * 80}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="card-lift-sm"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "16px 20px",
                  borderRadius: "12px",
                  backgroundColor: cardBg,
                  border: "1px solid var(--border)",
                  color: fg,
                  fontSize: "16px",
                  fontWeight: 500,
                }}
              >
                <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ color: "#7B9BF4" }}>{link.icon}</span>
                  {link.label}
                </span>
                <ArrowUpRight size={16} style={{ color: muted }} />
              </a>
            </FadeIn>
          ))}

        </div>
      </section>

      {/* ── Contact ─────────────────────────────────────────────── */}
      <section
        id="contact"
        style={{
          padding: "120px 24px 80px",
          width: "100%",
          borderTop: `1px solid ${cardBorder}`,
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <FadeIn>
            <SectionHeading isDark={isDark}>GET IN TOUCH</SectionHeading>
          </FadeIn>

          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "64px" }}>
            {/* Left: info */}
            <FadeIn delay={100}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", gap: "48px" }}>
                {/* CTA text */}
                <div>
                  <p style={{ fontSize: "clamp(20px, 3vw, 28px)", lineHeight: 1.5, color: fg, fontWeight: 600, marginBottom: "24px" }}>
                    interested in collaborating?
                  </p>
                  <p style={{ fontSize: "15px", lineHeight: 1.7, color: muted, marginBottom: "32px" }}>
                    whether you're building something new or improving an existing space, i'd love to help
                    create a space that feels polished, immersive, and genuinely welcoming.
                  </p>

                  {/* Service cards */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {[
                      { title: "Server Setup", desc: "minecraft server setup and management" },
                      { title: "Community Design", desc: "discord community design and organization" },
                      { title: "Consulting", desc: "moderation systems, growth, and structure" },
                    ].map((service) => (
                      <div
                        key={service.title}
                        className="card-border-hover"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "16px",
                          padding: "16px 20px",
                          borderRadius: "12px",
                          backgroundColor: cardBg,
                          border: "1px solid var(--border)",
                        }}
                      >
                        <div>
                          <p style={{ fontSize: "14px", fontWeight: 600, color: fg, marginBottom: "2px" }}>
                            {service.title}
                          </p>
                          <p style={{ fontSize: "13px", color: muted }}>{service.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Email */}
                  <a
                    href="mailto:misc@misclassify.org"
                    className="pill-lift"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "10px",
                      marginTop: "32px",
                      padding: "14px 28px",
                      borderRadius: "12px",
                      backgroundColor: "rgba(123,155,244,0.1)",
                      border: "1px solid rgba(123,155,244,0.2)",
                      color: "#7B9BF4",
                      fontSize: "15px",
                      fontWeight: 500,
                    }}
                  >
                    <Mail size={18} />
                    misc@misclassify.org
                  </a>
                </div>

                {/* Right: form */}
                <div
                  style={{
                    padding: "32px",
                    borderRadius: "16px",
                    backgroundColor: cardBg,
                    border: `1px solid ${cardBorder}`,
                  }}
                >
                  <h3 style={{ fontSize: "18px", fontWeight: 600, color: fg, marginBottom: "24px" }}>
                    Send a message
                  </h3>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      window.location.href = `mailto:misc@misclassify.org?subject=Contact from ${formData.name}&body=${encodeURIComponent(formData.message)}%0A%0AFrom: ${formData.name} (${formData.email})`;
                    }}
                    style={{ display: "flex", flexDirection: "column", gap: "16px" }}
                  >
                    <div>
                      <label style={{ display: "block", fontSize: "13px", fontWeight: 500, color: muted, marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                        Name
                      </label>
                      <input
                        type="text"
                        placeholder="Your name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        style={{
                          width: "100%", padding: "12px 16px", borderRadius: "10px",
                          border: `1px solid ${inputBorder}`, backgroundColor: inputBg,
                          color: fg, fontSize: "15px", outline: "none", transition: "border-color 0.3s",
                        }}
                        onFocus={(e) => (e.currentTarget.style.borderColor = "#7B9BF4")}
                        onBlur={(e) => (e.currentTarget.style.borderColor = inputBorder)}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "13px", fontWeight: 500, color: muted, marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                        Email
                      </label>
                      <input
                        type="email"
                        placeholder="Your email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        style={{
                          width: "100%", padding: "12px 16px", borderRadius: "10px",
                          border: `1px solid ${inputBorder}`, backgroundColor: inputBg,
                          color: fg, fontSize: "15px", outline: "none", transition: "border-color 0.3s",
                        }}
                        onFocus={(e) => (e.currentTarget.style.borderColor = "#7B9BF4")}
                        onBlur={(e) => (e.currentTarget.style.borderColor = inputBorder)}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "13px", fontWeight: 500, color: muted, marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                        Message
                      </label>
                      <textarea
                        placeholder="What's on your mind?"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        style={{
                          width: "100%", padding: "12px 16px", borderRadius: "10px",
                          border: `1px solid ${inputBorder}`, backgroundColor: inputBg,
                          color: fg, fontSize: "15px", outline: "none", resize: "vertical",
                          fontFamily: "inherit", transition: "border-color 0.3s",
                        }}
                        onFocus={(e) => (e.currentTarget.style.borderColor = "#7B9BF4")}
                        onBlur={(e) => (e.currentTarget.style.borderColor = inputBorder)}
                      />
                    </div>
                    <button
                      type="submit"
                      className="btn-primary"
                      style={{
                        width: "100%", padding: "14px", borderRadius: "10px",
                        backgroundColor: "#7B9BF4", color: "#fff", fontSize: "16px",
                        fontWeight: 600,
                      }}
                    >
                      Send Message
                    </button>
                  </form>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────────── */}
      <footer style={{ padding: "32px 24px", textAlign: "center", borderTop: `1px solid ${cardBorder}` }}>
        <p style={{ fontSize: "13px", color: muted }}>
          &copy; 2026 misclassify
          {" · "}
          <a href="/blog/" className="nav-link" style={{ color: muted, textDecoration: "none" }}>blog</a>
          {" · "}
          <a href="/blog/rss.xml" className="nav-link" style={{ color: muted, textDecoration: "none" }}>rss</a>
        </p>
      </footer>
    </div>
  );
}
