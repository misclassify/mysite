import React, { useState, useEffect, useRef, useMemo } from "react";
import { Menu, X, ArrowUpRight, Mail } from "lucide-react";
import { ProgressiveBlur } from "./components/ui/progressive-blur";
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

// Plain-CSS fade-in (see .fade-in in index.css); the delay prop is kept so call sites don't change.
const FadeIn: React.FC<{ children: React.ReactNode; className?: string; delay?: number }> = ({ children, className = "" }) => (
  <div className={`fade-in ${className}`}>{children}</div>
);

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

// Add a banner with `cover: "/images/projects/<name>-cover.webp"`; without one the logo is blurred as the backdrop.
// Add `server: "play.example.net"` to show a live player count (Minecraft Java/Bedrock, via mcsrvstat.us).
type Project = { id: string; title: string; description: string; href: string; logo: string; cover?: string; server?: string };

const projectItems: Project[] = [
  {
    id: "backstreets",
    title: "The Backstreets",
    description:
      "a welcoming, community-focused discord server built around connection and conversation. i manage structure, staffing, moderation, and events to keep it welcoming and inclusive.",
    href: "https://discord.gg/",
    logo:
      "/images/backstreets.webp",
  },
  {
    id: "nirblx",
    title: "nirblx Manager",
    description:
      "i handle commission requests, client messages, and scheduling for nirblx. i make sure inquiries are organized, responses are quick, and project communication stays smooth and professional.",
    href: "https://discord.com/users/950616786657771600",
    logo:
      "/images/nirblx.webp",
  },
  {
    id: "ghostiesmp",
    title: "GhostieSMP",
    description:
      "a cross-play smp for the badboyhalo community. i worked with other admins to manage papermc setup, maintain plugins (including geysermc), optimize performance, and handle player support.",
    href: "https://twitter.com/ghostiesmp",
    logo:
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


const STATUS: Record<string, string> = { online: "#43b581", idle: "#faa61a", dnd: "#f04747", offline: "#747f8d" };

const TZ = "America/Los_Angeles";
const DISCORD_ID = "787525664809943071";
// Your Koito base URL (e.g. "https://koito.example.com"). Leave empty to fall back to Spotify via Discord.
const KOITO_URL = "";

type Lanyard = { discord_status: string; discord_user: { username: string }; spotify: { song: string; artist: string; album_art_url?: string } | null };
type Track = { title: string; artist: string; url?: string; cover?: string; playing: boolean };
const PREFERRED = "Discord"; // gets a star in the contact section
const LAST_KEY = "last-track";

function useLanyard(): Lanyard | null {
  const [data, setData] = useState<Lanyard | null>(null);
  useEffect(() => {
    const c = new AbortController();
    fetch(`https://api.lanyard.rest/v1/users/${DISCORD_ID}`, { signal: c.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => { if (j?.success) setData(j.data); })
      .catch(() => {});
    return () => c.abort();
  }, []);
  return data;
}

function useNowPlaying(spotify: Lanyard["spotify"] | undefined): Track | null {
  const [koito, setKoito] = useState<Track | null>(null);
  const [last, setLast] = useState<Track | null>(() => {
    try { const v = localStorage.getItem(LAST_KEY); return v ? JSON.parse(v) : null; } catch { return null; }
  });
  useEffect(() => {
    if (!KOITO_URL) return;
    let alive = true;
    const abs = (u?: string) => (u ? (u.startsWith("http") ? u : `${KOITO_URL}${u}`) : undefined);
    const get = () =>
      fetch(`${KOITO_URL}/apis/web/v1/now-playing`)
        .then((r) => (r.ok ? r.json() : null))
        .then((j) => {
          if (!alive) return;
          setKoito(j?.currently_playing ? { title: j.track.title, artist: (j.track.artists ?? []).map((a: { name: string }) => a.name).join(", "), url: `${KOITO_URL}/track/${j.track.id}`, cover: abs(j.track.image?.small), playing: true } : null);
        })
        .catch(() => {});
    get();
    const t = setInterval(get, 30000);
    return () => { alive = false; clearInterval(t); };
  }, []);
  const live: Track | null = koito ?? (spotify ? { title: spotify.song, artist: spotify.artist.replace(/;\s*/g, ", "), cover: spotify.album_art_url, playing: true } : null);
  useEffect(() => {
    if (!live) return;
    const saved = { ...live, playing: false };
    setLast(saved);
    try { localStorage.setItem(LAST_KEY, JSON.stringify(saved)); } catch { /* storage unavailable */ }
  }, [live?.title, live?.artist]);
  return live ?? last;
}

function useClock(): string {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(t);
  }, []);
  return now.toLocaleTimeString("en-US", { timeZone: TZ, hour: "numeric", minute: "2-digit" }).toLowerCase();
}

function usePlayers(server?: string): { online: number; max: number } | null {
  const [players, setPlayers] = useState<{ online: number; max: number } | null>(null);
  useEffect(() => {
    if (!server) return;
    const c = new AbortController();
    fetch(`https://api.mcsrvstat.us/3/${server}`, { signal: c.signal })
      .then((r) => r.json())
      .then((j) => { if (j?.online && j.players) setPlayers({ online: j.players.online, max: j.players.max }); })
      .catch(() => {});
    return () => c.abort();
  }, [server]);
  return players;
}

// Now-playing card: cover art, a disc that slides out and spins while playing, "last played" otherwise.
const NowPlaying: React.FC<{ track: Track; border: string; muted: string }> = ({ track, border, muted }) => {
  const body = (
    <>
      <span className="np-cover">
        <span className="np-slide"><span className="np-disc" /></span>
        {track.cover ? <img src={track.cover} alt="" width={64} height={64} /> : <span className="np-nocover" />}
      </span>
      <span className="np-text">
        <small style={{ color: muted }}>{track.playing ? "Now playing" : "Last played"}</small>
        <strong title={track.title}>{track.title}</strong>
        <span title={track.artist} style={{ color: muted }}>{track.artist}</span>
      </span>
    </>
  );
  const cls = `np${track.playing ? " playing" : ""}${track.cover ? " has-cover" : ""}`;
  const style = { border: `1px solid ${border}`, "--blurnail": track.cover ? `url("${track.cover}")` : "none" } as React.CSSProperties;
  return track.url
    ? <a className={cls} style={style} href={track.url} target="_blank" rel="noreferrer">{body}</a>
    : <div className={cls} style={style}>{body}</div>;
};

// "Right now" strip: local time, Discord status, copyable username, and the now-playing card.
const NowStrip: React.FC<{ border: string; muted: string; lanyard: Lanyard | null; time: string }> = ({ border, muted, lanyard, time }) => {
  const track = useNowPlaying(lanyard?.spotify);
  const [copied, setCopied] = useState(false);
  const status = lanyard?.discord_status;
  const chip: React.CSSProperties = { display: "inline-flex", alignItems: "center", gap: "8px", padding: "6px 14px", borderRadius: "9999px", border: `1px solid ${border}`, fontSize: "13px", color: muted, background: "none", maxWidth: "100%" };
  const copy = () => {
    if (!lanyard) return;
    navigator.clipboard.writeText(lanyard.discord_user.username).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500); }).catch(() => {});
  };
  return (
    <div className="fade-in" style={{ marginTop: "16px" }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px" }}>
        <span style={chip}>it's {time} for me</span>
        {status && (
          <span style={chip}>
            <span aria-hidden style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: STATUS[status] ?? STATUS.offline }} />
            {status === "dnd" ? "busy" : status} on discord
          </span>
        )}
        {lanyard && (
          <button type="button" onClick={copy} style={{ ...chip, cursor: "pointer" }} title="Copy my Discord username">
            {copied ? "copied!" : `@${lanyard.discord_user.username}`}
          </button>
        )}
      </div>
      {track && <NowPlaying track={track} border={border} muted={muted} />}
    </div>
  );
};

// Contact sentence: "for me it's currently 9:41 pm and i'm [online]."
const Presence: React.FC<{ time: string; status?: string; muted: string }> = ({ time, status, muted }) => {
  const color = status ? STATUS[status] ?? STATUS.offline : null;
  return (
    <p style={{ fontSize: "15px", lineHeight: 1.8, color: muted, marginBottom: "20px" }}>
      for me it's currently <strong>{time}</strong>
      {color && (
        <>
          {" "}and i'm{" "}
          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "2px 10px", borderRadius: "9999px", fontWeight: 600, color, backgroundColor: `${color}22` }}>
            <span aria-hidden style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: color }} />
            {status === "dnd" ? "busy" : status}
          </span>
        </>
      )}
      .
    </p>
  );
};

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  const players = usePlayers(project.server);
  return (
    <a href={project.href} target="_blank" rel="noreferrer" className="proj">
      <img className={project.cover ? "proj-cover" : "proj-cover proj-cover-fallback"} src={project.cover ?? project.logo} alt="" loading="lazy" />
      <div className="proj-shade" />
      <img className="proj-logo" src={project.logo} alt="" />
      <ArrowUpRight className="proj-arrow" size={26} />
      <div className="proj-info">
        <h3>{project.title}</h3>
        {players && <span className="proj-live">{"\u25cf"} {players.online}/{players.max} online</span>}
        <p>{project.description}</p>
      </div>
    </a>
  );
};

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const lanyard = useLanyard();
  const clock = useClock();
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

  const menuItems = [
    { label: "HOME", href: "#hero" },
    { label: "PROJECTS", href: "#projects" },
    { label: "BLOG", href: "/blog/" },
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

      {/* ── Hero: banner + pfp ─────────────────────────────────── */}
      <section id="hero">
        <div style={{ height: "clamp(220px, 36vw, 440px)", backgroundColor: "#c7d1e1", overflow: "hidden" }}>
          <img src="/images/banner.png" alt="misclassify" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div style={{ maxWidth: "720px", margin: "0 auto", padding: "0 24px 24px", textAlign: "center" }}>
          <img
            src="/images/pfp.webp"
            alt="misclassify's profile picture"
            style={{ width: "clamp(96px, 16vw, 148px)", height: "clamp(96px, 16vw, 148px)", borderRadius: "9999px", objectFit: "cover", margin: "calc(-1 * clamp(48px, 8vw, 74px)) auto 20px", border: `6px solid ${bg}`, position: "relative" }}
          />
          <h1 style={{ fontFamily: "'Luckiest Guy', cursive", fontWeight: 400, fontSize: "clamp(2.2rem, 7vw, 3.6rem)", letterSpacing: "0.02em", color: "#7B9BF4", marginBottom: "8px" }}>
            hey, i'm mis
          </h1>
          <p style={{ fontSize: "clamp(16px, 2.4vw, 19px)", lineHeight: 1.6, color: muted }}>
            community manager &amp; server admin. i build cozy corners of the internet :3
          </p>
          <NowStrip border={cardBorder} muted={muted} lanyard={lanyard} time={clock} />
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap", marginTop: "28px" }}>
            <a href="/blog/" className="pill-lift" style={{ padding: "14px 28px", borderRadius: "9999px", backgroundColor: "#7B9BF4", color: "#111", fontSize: "15px", fontWeight: 600 }}>Read the blog</a>
            <a href="#contact" className="pill-lift" style={{ padding: "14px 28px", borderRadius: "9999px", border: `1px solid ${muted}`, color: fg, fontSize: "15px", fontWeight: 600 }}>Say hi</a>
          </div>
        </div>
      </section>

      {/* ── Latest posts (from the Zola blog feed) ──────────────── */}
      <LatestPosts isDark={isDark} sectionStyle={sectionStyle} cardBg={cardBg} cardBorder={cardBorder} fg={fg} muted={muted} />

      {/* ── About ───────────────────────────────────────────────── */}
      <section id="about" style={sectionStyle}>
        <FadeIn>
          <SectionHeading isDark={isDark}>ABOUT</SectionHeading>
        </FadeIn>
        <BlurText
          text="hey, i'm mis (or misc). i manage minecraft servers and discord communities, focusing on creating spaces that feel welcoming, organized, and fun. i handle everything from infrastructure and moderation to events, systems, and community culture."
          delay={30}
          animateBy="words"
          direction="bottom"
          style={{
            fontSize: "clamp(20px, 3vw, 28px)",
            lineHeight: 1.7,
            color: muted,
            maxWidth: "820px",
          }}
        />
      </section>

      {/* ── Projects ────────────────────────────────────────────── */}
      <section id="projects" style={sectionStyle}>
        <FadeIn><SectionHeading isDark={isDark}>PROJECTS</SectionHeading></FadeIn>
        <div className="proj-row">
          {projectItems.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </section>

      {/* ── What I Do ───────────────────────────────────────────── */}
      <section id="skills" style={sectionStyle}>
        <FadeIn><SectionHeading isDark={isDark}>WHAT I DO</SectionHeading></FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "32px" }}>
          {whatIDo.map((item) => (
            <div key={item.title}>
              <h3 style={{ fontSize: "20px", fontWeight: 600, color: "#7B9BF4", marginBottom: "8px" }}>{item.title}</h3>
              <p style={{ fontSize: "15px", lineHeight: 1.7, color: muted }}>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Contact ─────────────────────────────────────────────── */}
      <section id="contact" style={{ ...sectionStyle, borderTop: `1px solid ${cardBorder}` }}>
        <FadeIn><SectionHeading isDark={isDark}>GET IN TOUCH</SectionHeading></FadeIn>
        <p style={{ fontSize: "clamp(18px, 2.6vw, 24px)", lineHeight: 1.6, maxWidth: "620px", marginBottom: "24px" }}>
          building something new or fixing up an existing space? email me, or dm me on discord and i'll get back to you.
        </p>
        <Presence time={clock} status={lanyard?.discord_status} muted={muted} />
        <button type="button" className="pill-lift" onClick={() => { window.location.href = "mailto:" + atob("bWlzY0BtaXNjbGFzc2lmeS5vcmc="); }} style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "14px 28px", borderRadius: "12px", backgroundColor: "rgba(123,155,244,0.1)", border: "1px solid rgba(123,155,244,0.2)", color: "#7B9BF4", fontSize: "15px", fontWeight: 500, cursor: "pointer" }}>
          <Mail size={18} />
          email me
        </button>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "20px" }}>
          {links.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="pill-lift" style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "10px 18px", borderRadius: "9999px", border: `1px solid ${cardBorder}`, fontSize: "14px" }}>
              {link.icon}
              {link.label}
              {link.label === PREFERRED && <span title="my favorite way to reach me" style={{ color: "#7B9BF4" }}>★</span>}
            </a>
          ))}
        </div>
      </section>

      {/* ── Footer / colophon ───────────────────────────────────── */}
      <footer style={{ padding: "32px 24px", textAlign: "center", borderTop: `1px solid ${cardBorder}` }}>
        <div style={{ display: "flex", justifyContent: "center", gap: "18px", marginBottom: "14px", color: muted }}>
          {links.map((link) => <a key={link.label} href={link.href} target="_blank" rel="noreferrer" aria-label={link.label} className="nav-link">{link.icon}</a>)}
        </div>
        <p style={{ fontSize: "13px", lineHeight: 1.8, color: muted }}>
          &copy; 2026 misclassify · <a href="/blog/" className="nav-link">blog</a> · <a href="/blog/rss.xml" className="nav-link">rss</a>
          <br />built with react + zola
        </p>
      </footer>
    </div>
  );
}
