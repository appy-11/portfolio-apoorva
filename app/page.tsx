"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Code2,
  Layers3,
  Server,
  Sparkles,
  Zap,
} from "lucide-react";

const skills = [
  {
    title: "Frontend",
    icon: Code2,
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Redux Toolkit",
      "Vue.js",
      "Nuxt.js",
      "Material UI",
      "Chart.js",
    ],
  },
  {
    title: "Backend",
    icon: Server,
    items: [
      "Node.js",
      "REST APIs",
      "Async Processing",
      "JWT Authentication",
      "API Integrations",
    ],
  },
  {
    title: "Cloud & delivery",
    icon: Layers3,
    items: ["AWS Lambda", "Amazon S3", "Webpack", "CI/CD", "Git", "Jira"],
  },
  {
    title: "AI & data",
    icon: Sparkles,
    items: ["OpenAI API", "LangChain", "MongoDB", "SQL", "Python"],
  },
];

const projects = [
  {
    number: "01",
    category: "PRODUCT ENGINEERING · READING EXPERIENCE",
    title: "E-reader, highlights & annotations",
    description:
      "An EPUB/HTML reading experience built to adapt content to different screen sizes, with interactive reading tools that help learners engage with digital content.",
    details: [
      "Real-time text selection and highlighting",
      "Annotation and note-taking workflows",
      "Responsive, reflowable EPUB/HTML content",
      "Offline desktop reading experience",
    ],
    stack: ["React", "JavaScript", "EPUB", "HTML/CSS"],
    visual: "reader",
    note: "Professional work · Compro Technologies",
    visualCaption: "Illustrative preview · Not a product screenshot",
    github: null,
  },
  {
    number: "02",
    category: "SAAS · LEARNING TECHNOLOGY",
    title: "Learning management platform",
    description:
      "A learning platform supporting instructors, learners, and administrators through connected course workflows, dashboards, and learner engagement tools.",
    details: [
      "Instructor and learner dashboards",
      "Course and workflow management",
      "Learner surveys and activity tracking",
      "AI-assisted test creation workflows",
    ],
    stack: ["React", "Redux", "Node.js", "REST APIs"],
    visual: "dashboard",
    note: "Professional work · Compro Technologies",
    visualCaption: "Illustrative preview · Not a product screenshot",
    github: null,
  },
  {
    number: "03",
    category: "PERFORMANCE · FRONTEND SYSTEMS",
    title: "Dashboard performance",
    description:
      "Improved instructor dashboard performance by identifying loading bottlenecks and applying targeted frontend and bundling optimizations.",
    details: [
      "Lazy loading of application modules",
      "Webpack bundling optimizations",
      "Improved data loading workflows",
      "50% reduction in login load time",
    ],
    stack: ["React", "Webpack", "JavaScript"],
    visual: "performance",
    note: "Measured outcome · Compro Technologies",
    visualCaption: null,
    github: null,
  },
  {
    number: "04",
    category: "BACKEND ENGINEERING · ASYNCHRONOUS SYSTEMS",
    title: "Scalable notification system",
    description:
      "A backend notification service that separates API requests from delivery work using Redis-backed queues and dedicated workers, with a focus on reliability and predictable processing.",
    details: [
      "Asynchronous job processing with BullMQ workers",
      "Idempotency to prevent duplicate notification requests",
      "Configurable retry handling for transient failures",
      "Reusable notification templates and status tracking",
      "Modular, channel-oriented notification architecture",
    ],
    stack: [
      "Node.js",
      "TypeScript",
      "Fastify",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "BullMQ",
    ],
    visual: "notifications",
    note: "Personal project · Active development",
    visualCaption: null,
    github: "https://github.com/appy-11/scalable-notification-system",
  },
  {
    number: "05",
    category: "FULL STACK · URL INFRASTRUCTURE",
    title: "Shortly — URL shortener",
    description:
      "A full-stack URL shortening service built around fast redirects, cache-aside URL resolution, and asynchronous click analytics rather than a simple CRUD workflow.",
    details: [
      "Base62 short-code generation and custom aliases",
      "Redis cache-aside strategy for fast redirects",
      "URL expiration and Redis-backed rate limiting",
      "Asynchronous click analytics with BullMQ workers",
      "Containerized frontend, API, worker, and data services",
    ],
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "Docker",
    ],
    visual: "url-shortener",
    note: "Personal project · System design and implementation",
    visualCaption: null,
    github: "https://github.com/appy-11/url-shortener",
  },
];

function ProjectVisual({ type }: { type: string }) {
  if (type === "reader")
    return (
      <div className="mock reader-mock">
        <div className="mock-toolbar">
          <span className="mock-dot" />
          <span className="mock-dot" />
          <span className="mock-dot" />
          <span className="mock-label">THE READING ROOM</span>
          <span className="mock-page">Aa　☼　•••</span>
        </div>
        <div className="book-page">
          <div className="book-kicker">CHAPTER 04 · THE ART OF FOCUS</div>
          <div className="book-title">
            The quiet power
            <br />
            of paying attention.
          </div>
          <div className="book-copy">
            Attention is the beginning of devotion. It is the way we connect
            with the world around us, one thought at a time.
          </div>
          <div className="highlight-line">
            The ability to focus is a skill that can be practised.
          </div>
          <div className="book-copy">
            A thoughtful reading experience should make space for ideas to stay
            with us.
          </div>
          <div className="annotation">
            <span>↳</span> A saved thought · Annotation 02
          </div>
        </div>
        <div className="mock-footer">
          <span>‹ Previous</span>
          <span>Page 24 of 108</span>
          <span>Next ›</span>
        </div>
      </div>
    );
  if (type === "dashboard")
    return (
      <div className="mock dashboard-mock">
        <div className="dash-top">
          <span className="dash-brand">
            learn<span> / </span>workspace
          </span>
          <span className="dash-avatar">AS</span>
        </div>
        <div className="dash-body">
          <div className="dash-side">
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="dash-content">
            <div className="dash-greeting">
              Good morning, Alex <span>✳</span>
            </div>
            <div className="dash-sub">
              Here’s what’s happening with your courses.
            </div>
            <div className="dash-stats">
              <div>
                <small>ACTIVE LEARNERS</small>
                <b>1,284</b>
                <em>↑ 12.8%</em>
              </div>
              <div>
                <small>ASSIGNMENTS</small>
                <b>86</b>
                <em>↑ 8.2%</em>
              </div>
              <div>
                <small>COMPLETION</small>
                <b>78%</b>
                <em>↑ 4.6%</em>
              </div>
            </div>
            <div className="dash-chart">
              <div className="chart-head">
                Learner activity <span>Last 7 days⌄</span>
              </div>
              <div className="chart-bars">
                {[
                  36, 52, 43, 68, 55, 82, 62, 92, 70, 78, 58, 88, 65, 96, 74,
                  84, 60, 90,
                ].map((h, i) => (
                  <i key={i} style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  if (type === "performance")
    return (
      <div className="mock perf-mock">
        <div className="perf-heading">
          A better experience,
          <br />
          measured in milliseconds.
        </div>
        <div className="perf-metrics">
          <div>
            <small>LOGIN LOAD TIME</small>
            <b>
              −50<span>%</span>
            </b>
            <em>Improvement</em>
          </div>
          <div className="perf-divider" />
          <div>
            <small>FEATURE DELIVERY</small>
            <b>
              −30<span>%</span>
            </b>
            <em>Development time</em>
          </div>
        </div>
        <div className="perf-track">
          <span />
          <i />
        </div>
        <div className="perf-caption">
          <span>BEFORE OPTIMIZATION</span>
          <span>AFTER OPTIMIZATION</span>
        </div>
      </div>
    );
  if (type === "notifications")
    return (
      <div className="mock" style={{ padding: "clamp(16px, 3vw, 28px)", minHeight: 290, background: "linear-gradient(145deg, #171d1b, #101412)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 24 }}>
          <span style={{ color: "#f1f4ef", fontSize: 13, fontWeight: 650 }}>NOTIFICATION PIPELINE</span>
          <span style={{ color: "#b9ef70", fontSize: 10, letterSpacing: 1.2 }}>WORKER HEALTHY</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 8, alignItems: "center" }}>
          {[
            ["API", "Accepted"],
            ["REDIS · BULLMQ", "Queued"],
            ["WORKER", "Processing"],
          ].map(([label, status]) => (
            <div key={label} style={{ border: "1px solid #39443b", borderRadius: 8, padding: "14px 10px", background: "#1b241e", minHeight: 78 }}>
              <div style={{ color: "#b9ef70", fontSize: 9, letterSpacing: 0.8, marginBottom: 10 }}>{label}</div>
              <div style={{ color: "#e9eee7", fontSize: 11 }}>{status}</div>
            </div>
          ))}
        </div>
        <div style={{ height: 1, background: "#39443b", margin: "22px 0" }} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 8 }}>
          {[
            ["PENDING", "08"],
            ["PROCESSING", "03"],
            ["FAILED / RETRY", "01"],
          ].map(([label, value]) => (
            <div key={label}>
              <div style={{ color: "#8c998e", fontSize: 9, letterSpacing: 0.7 }}>{label}</div>
              <div style={{ color: "#f1f4ef", fontSize: 24, fontWeight: 650, marginTop: 5 }}>{value}</div>
            </div>
          ))}
        </div>
        <div style={{ color: "#91a095", fontSize: 10, marginTop: 20 }}>Illustrative system-flow preview</div>
      </div>
    );
  if (type === "url-shortener")
    return (
      <div className="mock" style={{ padding: "clamp(16px, 3vw, 28px)", minHeight: 290, background: "linear-gradient(145deg, #171a24, #11131b)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 24 }}>
          <span style={{ color: "#f1f2f8", fontSize: 15, fontWeight: 700 }}>shortly<span style={{ color: "#b9ef70" }}>.</span></span>
          <span style={{ color: "#9298aa", fontSize: 10 }}>LINK DASHBOARD</span>
        </div>
        <div style={{ border: "1px solid #34394a", borderRadius: 9, padding: 14, background: "#1b1f2b" }}>
          <div style={{ color: "#8f96aa", fontSize: 9, letterSpacing: 1, marginBottom: 9 }}>YOUR SHORT LINK</div>
          <div style={{ color: "#f1f2f8", fontSize: 13, overflowWrap: "anywhere" }}>shortly.app / aB29xQ</div>
          <div style={{ color: "#b9ef70", fontSize: 10, marginTop: 10 }}>↗ Redirect ready</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 8, marginTop: 12 }}>
          {[
            ["TOTAL CLICKS", "2,481"],
            ["LINKS", "128"],
            ["CACHE HITS", "94%"],
          ].map(([label, value]) => (
            <div key={label} style={{ border: "1px solid #34394a", borderRadius: 8, padding: "12px 9px", background: "#1b1f2b" }}>
              <div style={{ color: "#8f96aa", fontSize: 8, letterSpacing: 0.5 }}>{label}</div>
              <div style={{ color: "#f1f2f8", fontSize: 18, fontWeight: 650, marginTop: 7 }}>{value}</div>
            </div>
          ))}
        </div>
        <div style={{ color: "#9298aa", fontSize: 10, marginTop: 18 }}>Illustrative product preview · Sample metrics</div>
      </div>
    );
  return null;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return (
    <main>
      <nav className="nav">
        <a className="wordmark" href="#home">
          AS<span>.</span>
        </a>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#about" onClick={closeMenu}>
            About
          </a>
          <a href="#work" onClick={closeMenu}>
            Work
          </a>
          <a href="#experience" onClick={closeMenu}>
            Experience
          </a>
          <a href="#skills" onClick={closeMenu}>
            Skills
          </a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Let’s talk <ArrowUpRight size={14} />
          </a>
        </div>
        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      <section className="hero section-wrap" id="home">
        <div className="hero-top">
          <span className="eyebrow">
            <i className="status-dot" /> AVAILABLE FOR NEW OPPORTUNITIES
          </span>
          <span className="hero-location">
            BASED IN INDIA · WORKING GLOBALLY
          </span>
        </div>
        <div className="hero-main">
          <div className="hero-copy">
            <p className="eyebrow">SENIOR FULL STACK ENGINEER</p>
            <h1>
              Building digital
              <br />
              experiences<span className="lime">.</span>
              <br />
              <span className="muted-heading">
                Engineering
                <br />
                what’s next.
              </span>
            </h1>
            <p className="hero-description">
              I’m Apoorva — a product-minded engineer building thoughtful
              interfaces, scalable systems, and technology that makes a
              difference.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore my work <ArrowUpRight size={17} />
              </a>
              <a className="text-link" href="mailto:apoorvasharma404@gmail.com">
                Get in touch <ArrowUpRight size={15} />
              </a>
              <a
                href="/Apoorva-Sharma-Resume.pdf"
                download="Apoorva_Sharma_Resume.pdf"
                className="resume-download-btn"
              >
                <ArrowDown size={17} />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
          <div
            className="hero-art"
            aria-label="Abstract technical illustration"
          >
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <div className="art-cross cross-one">+</div>
            <div className="art-cross cross-two">+</div>
            <div className="art-cross cross-three">+</div>
            <div className="art-core">
              <span>AS</span>
              <i />
            </div>
            <div className="art-caption">
              <span>IDEAS → SYSTEMS</span>
              <span>EST. 2021</span>
            </div>
            <div className="art-chip chip-one">
              {"{ }"} <span>BUILD</span>
            </div>
            <div className="art-chip chip-two">
              <Zap size={13} /> <span>OPTIMIZE</span>
            </div>
            <div className="art-chip chip-three">
              <Sparkles size={13} /> <span>INNOVATE</span>
            </div>
          </div>
        </div>
        <div className="hero-bottom">
          <span>
            SCROLL TO EXPLORE <ArrowDown size={14} />
          </span>
          <span>5+ YEARS OF BUILDING FOR THE WEB</span>
        </div>
      </section>

      <section className="ticker" aria-label="Areas of expertise">
        <div className="ticker-track">
          <span>PRODUCT ENGINEERING</span>
          <b>✳</b>
          <span>FRONTEND SYSTEMS</span>
          <b>✳</b>
          <span>BACKEND ARCHITECTURE</span>
          <b>✳</b>
          <span>AI INTEGRATION</span>
          <b>✳</b>
          <span>PRODUCT ENGINEERING</span>
          <b>✳</b>
          <span>FRONTEND SYSTEMS</span>
          <b>✳</b>
          <span>BACKEND ARCHITECTURE</span>
          <b>✳</b>
          <span>AI INTEGRATION</span>
        </div>
      </section>

      <section className="section-wrap about section-pad" id="about">
        <div className="section-label">
          <span>01 / ABOUT</span>
          <span>A LITTLE ABOUT ME</span>
        </div>
        <div className="about-grid">
          <h2>
            Curious by nature.
            <br />
            <span className="muted-heading">Engineer by craft.</span>
          </h2>
          <div className="about-copy">
            <p className="large-copy">
              I turn complex problems into clear, dependable product
              experiences.
            </p>
            <p>
              Over the last 5+ years, I’ve worked across the stack — from
              building rich React interfaces and orchestrating application
              workflows to designing Node.js APIs and integrating AI-powered
              capabilities.
            </p>
            <p>
              I care about the details users feel and the engineering decisions
              they never have to think about: performance, maintainability, and
              systems that scale.
            </p>
            <div className="about-facts">
              <div>
                <b>
                  05<span>+</span>
                </b>
                <small>YEARS EXPERIENCE</small>
              </div>
              <div>
                <b>
                  50<span>%</span>
                </b>
                <small>FASTER LOGIN LOAD</small>
              </div>
              <div>
                <b>
                  30<span>%</span>
                </b>
                <small>FASTER FEATURE DELIVERY</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="work section-pad" id="work">
        <div className="section-wrap">
          <div className="section-label">
            <span>02 / SELECTED WORK</span>
            <span>THINGS I’VE HELPED BUILD</span>
          </div>
          <div className="section-heading">
            <h2>
              Selected work<span className="lime">.</span>
            </h2>
            <p>
              A few problems, products, and engineering challenges I’ve had the
              opportunity to work on.
            </p>
          </div>
          <div className="project-list">
            {projects.map((p) => (
              <article className="project" key={p.number}>
                <div className="project-meta">
                  <span>
                    {p.number} / {p.category}
                  </span>
                  <span className="project-note">{p.note}</span>
                </div>
                <div className="project-grid">
                  <div className="project-info">
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                    <ul>
                      {p.details.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                    <div className="tag-list">
                      {p.stack.map((s) => (
                        <span key={s}>{s}</span>
                      ))}
                    </div>
                    {p.github && (
                      <a
                        className="project-github-link"
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${p.title} source code on GitHub`}
                      >
                        <Github size={15} />
                        View source on GitHub
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                  <div className="project-visual">
                    <ProjectVisual type={p.visual} />
                    {p.visualCaption && (
                      <p className="project-visual-caption">{p.visualCaption}</p>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrap experience section-pad" id="experience">
        <div className="section-label">
          <span>03 / EXPERIENCE</span>
          <span>WHERE I’VE BEEN</span>
        </div>
        <div className="section-heading">
          <h2>
            Built through
            <br />
            experience<span className="lime">.</span>
          </h2>
          <p>Learning, shipping, improving — one product at a time.</p>
        </div>
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-date">JUL 2021 — PRESENT</div>
            <div className="timeline-content">
              <div className="timeline-top">
                <div>
                  <h3>
                    Senior Software Engineer <span>(Full Stack)</span>
                  </h3>
                  <p className="company">
                    Compro Technologies <span>· Delhi, India</span>
                  </p>
                </div>
                <span className="current-pill">
                  <i /> CURRENT
                </span>
              </div>
              <p>
                Building and evolving learning platform experiences across web
                and desktop, with ownership spanning frontend architecture,
                backend APIs, performance, and AI-enabled workflows.
              </p>
              <ul>
                <li>
                  Architected LMS modules for instructors, learners, and
                  administrators.
                </li>
                <li>
                  Built complex course workflows and an EPUB/HTML reader with
                  highlighting and annotation features.
                </li>
                <li>
                  Reduced dashboard login load time by 50% through lazy loading
                  and Webpack optimization.
                </li>
                <li>
                  Created reusable backend libraries, reducing feature
                  development time by 30%.
                </li>
                <li>
                  Developed Node.js APIs, asynchronous integrations, and
                  AI-assisted test creation workflows.
                </li>
              </ul>
              <div className="tag-list">
                <span>React</span>
                <span>Redux</span>
                <span>Node.js</span>
                <span>AWS</span>
                <span>OpenAI API</span>
              </div>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-date">MAR 2021 — JUL 2021</div>
            <div className="timeline-content">
              <h3>Software Engineer Trainee</h3>
              <p className="company">
                Newgen Software <span>· Noida, India</span>
              </p>
              <p>
                Worked in an Agile SDLC environment, contributed to enterprise
                business-process design, and developed proof-of-concepts for
                contract management workflows.
              </p>
              <ul>
                <li>
                  Contributed to architectural POCs for a banking contract
                  management process.
                </li>
                <li>Worked on database schedulers and schema design.</li>
              </ul>
              <div className="tag-list">
                <span>Agile</span>
                <span>Database Design</span>
                <span>POCs</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="skills section-pad" id="skills">
        <div className="section-wrap">
          <div className="section-label">
            <span>04 / TOOLKIT</span>
            <span>TOOLS OF THE TRADE</span>
          </div>
          <div className="section-heading">
            <h2>
              My tech stack<span className="lime">.</span>
            </h2>
            <p>
              The tools I use to turn ideas into reliable, production-ready
              software.
            </p>
          </div>
          <div className="skill-grid">
            {skills.map((s) => {
              const Icon = s.icon;
              return (
                <div className="skill-card" key={s.title}>
                  <div className="skill-icon">
                    <Icon size={20} />
                  </div>
                  <h3>{s.title}</h3>
                  <div className="skill-tags">
                    {s.items.map((i) => (
                      <span key={i}>{i}</span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-wrap education section-pad">
        <div className="section-label">
          <span>05 / EDUCATION</span>
          <span>THE FOUNDATIONS</span>
        </div>
        <div className="education-row">
          <div>
            <p className="eyebrow">2017 — 2021</p>
            <h2>
              Bachelor of Technology
              <br />
              <span className="muted-heading">Computer Science</span>
            </h2>
            <p className="company">
              Guru Gobind Singh Indraprastha University · Delhi, India
            </p>
          </div>
          <div className="gpa">
            <b>9.30</b>
            <span>GPA</span>
          </div>
        </div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="section-wrap">
          <div className="section-label">
            <span>06 / CONTACT</span>
            <span>HAVE A GOOD ONE IN MIND?</span>
          </div>
          <div className="contact-content">
            <p className="eyebrow">LET’S BUILD SOMETHING MEANINGFUL</p>
            <h2>
              Have a challenge
              <br />
              worth solving<span className="lime">?</span>
            </h2>
            <a
              className="contact-email"
              href="mailto:apoorvasharma404@gmail.com"
            >
              apoorvasharma404@gmail.com <ArrowUpRight />
            </a>
            <div className="contact-bottom">
              <span>
                Open to conversations about interesting roles and products.
              </span>
              <div className="socials">
                <a
                  href="https://github.com/appy-11"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <Github />
                </a>
                <a
                  href="https://www.linkedin.com/in/apoorva-sharma-02023a183/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin />
                </a>
                <a href="mailto:apoorvasharma404@gmail.com" aria-label="Email">
                  <Mail />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer section-wrap">
        <a className="wordmark" href="#home">
          AS<span>.</span>
        </a>
        <span>DESIGNED & BUILT WITH INTENTION.</span>
        <a href="#home">BACK TO TOP ↑</a>
        <span>© {new Date().getFullYear()} APOORVA SHARMA</span>
      </footer>
    </main>
  );
}
