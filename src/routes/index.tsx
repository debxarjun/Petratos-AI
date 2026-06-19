import { createFileRoute } from "@tanstack/react-router";
import heroBg from "@/assets/hero-bg.jpeg";
import portraitAsset from "@/assets/debarjun.jpeg";

import {
  Brain,
  Code2,
  Cpu,
  Eye,
  GraduationCap,
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
  Sparkles,
  Bot,
  Camera,
  ShieldCheck,
  ScanFace,
  Building2,
  Smile,
  Heart,
  Gamepad2,
  Radio,
  BookHeart,
  Layers,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Debarjun Chatterjee — AI/ML Engineer" },
      {
        name: "description",
        content:
          "Computer Science Engineer specializing in AI/ML. Building intelligent systems with computer vision, deep learning and full-stack AI applications.",
      },
      { property: "og:title", content: "Debarjun Chatterjee — AI/ML Engineer" },
      {
        property: "og:description",
        content:
          "CSE (AI/ML) student crafting intelligent systems — computer vision, deep learning, and full-stack AI products.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
  }),
  component: Portfolio,
});

const NAV = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const SKILLS = [
  {
    group: "AI / ML",
    icon: Brain,
    items: ["Python", "TensorFlow", "PyTorch", "scikit-learn", "Keras", "NumPy / Pandas"],
  },
  {
    group: "Computer Vision",
    icon: Eye,
    items: ["OpenCV", "MediaPipe", "YOLO", "Face Recognition", "Pose Estimation"],
  },
  {
    group: "Deep Learning",
    icon: Cpu,
    items: ["CNNs", "RNN / LSTM", "Transformers", "Transfer Learning", "Model Tuning"],
  },
  {
    group: "Engineering",
    icon: Code2,
    items: ["TypeScript", "React", "Node.js", "FastAPI", "Git", "REST APIs"],
  },
];

const FEATURED = [
  {
    title: "AI Interview",
    blurb:
      "AI-powered mock interview platform that evaluates answers, tone and confidence with LLM-based feedback.",
    tags: ["LLM", "TypeScript", "Speech-to-Text"],
    icon: Bot,
    repo: "https://github.com/debxarjun/AI-Interview",
  },
  {
    title: "Posture AI",
    blurb:
      "Real-time posture detection using pose estimation models — warns the user the moment slouching begins.",
    tags: ["Computer Vision", "MediaPipe", "Python"],
    icon: Camera,
    repo: "https://github.com/debxarjun/posture-ai",
  },
  {
    title: "Smart Attendance",
    blurb:
      "Face-recognition based attendance system replacing manual roll calls with a single camera feed.",
    tags: ["Face Recognition", "TypeScript", "ML"],
    icon: ScanFace,
    repo: "https://github.com/debxarjun/Smart-Attendance",
  },
  {
    title: "Proctor Exam",
    blurb:
      "Online exam proctoring with AI-driven anomaly detection — tracks gaze, multiple faces and tab switches.",
    tags: ["CV", "Web", "Anomaly Detection"],
    icon: ShieldCheck,
    repo: "https://github.com/debxarjun/proctor-exam",
  },
];

const CREATIVE = [
  {
    title: "Morse Code to Text",
    blurb: "Decoder that converts morse signals to readable text in the browser.",
    icon: Radio,
    repo: "https://github.com/debxarjun/morse-code-to-text",
  },
  {
    title: "Nostalgic Childhood",
    blurb: "An interactive tribute to childhood memories of the 90s and 2000s.",
    icon: BookHeart,
    repo: "https://github.com/debxarjun/nostalgic-childhood",
  },
  {
    title: "Theme Park",
    blurb: "Browser game with interactive theme-park scenes and mini challenges.",
    icon: Gamepad2,
    repo: "https://github.com/debxarjun/theme-park",
  },
];

function Portfolio() {
  return (
    <div className="min-h-screen text-foreground">
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-6xl px-6 mt-4">
        <nav className="glass rounded-full px-5 py-3 flex items-center justify-between">
          <a href="#top" className="font-display font-semibold">
            Debarjun Chatterjee
          </a>
          <ul className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="hover:text-foreground transition-colors">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-primary text-primary-foreground px-4 py-1.5 text-sm font-medium btn-lift"
          >
            Hire me <ArrowUpRight className="size-3.5 icon-glow" />
          </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-12 md:pt-44 md:pb-16">
      <div className="absolute inset-0 -z-10">
        <img
          src={heroBg}
          alt=""
          width={1920}
          height={1080}
          className="size-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/70 to-background" />
        <div className="absolute inset-0 grid-bg opacity-40" />
      </div>

      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-[1.3fr_1fr] gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-muted-foreground mb-6">
            <span className="size-1.5 rounded-full bg-primary animate-pulse-glow" />
            Available for AI/ML internships & collaborations
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-[1.05]">
            Building <span className="text-gradient">intelligent</span> systems
            <br />
            with code & curiosity.
          </h1>
          <p className="mt-6 max-w-xl text-muted-foreground text-lg">
            I'm <span className="text-foreground font-medium">Debarjun Chatterjee</span> — a
            Computer Science Engineering student specializing in AI/ML. I design and ship machine
            learning products that bridge research and real-world impact.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-5 py-3 text-sm font-medium text-primary-foreground btn-lift"
            >
              See my work <ArrowUpRight className="size-4 icon-glow" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium hover:bg-secondary btn-lift"
            >
              Get in touch
            </a>
          </div>
          <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
            <a
              href="https://github.com/debxarjun"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-foreground btn-lift"
            >
              <Github className="size-4 icon-glow" /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/debarjun-chatterjee/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-foreground btn-lift"
            >
              <Linkedin className="size-4 icon-glow" /> LinkedIn
            </a>
            <a
              href="mailto:devchatterjee1707@gmail.com"
              className="inline-flex items-center gap-2 hover:text-foreground btn-lift"
            >
              <Mail className="size-4 icon-glow" /> Email
            </a>
          </div>
        </div>

        <div className="relative flex flex-col items-center gap-8 animate-float">
          {/* Code Card */}
          <div className="w-full max-w-sm rounded-2xl bg-[#0d1117] border border-[#30363d] p-5 shadow-xl font-mono text-sm overflow-hidden card-3d">
            <div className="flex items-center gap-2 mb-4">
              <span className="size-3 rounded-full bg-[#ff5f56]" />
              <span className="size-3 rounded-full bg-[#ffbd2e]" />
              <span className="size-3 rounded-full bg-[#27c93f]" />
              <span className="ml-2 text-xs text-[#8b949e]">debarjun.py</span>
            </div>
            <div className="space-y-1 leading-relaxed">
              <p>
                <span className="text-[#ff7b72]">class</span>{" "}
                <span className="text-[#ffa657]">Engineer</span>:
              </p>
              <p className="pl-4">
                <span className="text-[#79c0ff]">name</span> ={" "}
                <span className="text-[#a5d6ff]">"Debarjun"</span>
              </p>
              <p className="pl-4">
                <span className="text-[#79c0ff]">role</span> ={" "}
                <span className="text-[#a5d6ff]">"Full Stack Developer"</span>
              </p>
              <p className="pl-4">
                <span className="text-[#79c0ff]">focus</span> = [
                <span className="text-[#a5d6ff]">"CV"</span>,{" "}
                <span className="text-[#a5d6ff]">"DL"</span>,{" "}
                <span className="text-[#a5d6ff]">"LLMs"</span>]
              </p>
              <p className="pl-4">
                <span className="text-[#79c0ff]">stack</span> = [
                <span className="text-[#a5d6ff]">"PyTorch"</span>,
              </p>
              <p className="pl-10">
                <span className="text-[#a5d6ff]">"TensorFlow"</span>,
              </p>
              <p className="pl-10">
                <span className="text-[#a5d6ff]">"OpenCV"</span>]
              </p>
              <br />
              <p>
                <span className="text-[#ff7b72]">def</span>{" "}
                <span className="text-[#d2a8ff]">ship</span>(
                <span className="text-[#ffa657]">self</span>):
              </p>
              <p className="pl-4">
                <span className="text-[#ff7b72]">return</span>{" "}
                <span className="text-[#a5d6ff]">"models in production"</span>
              </p>
            </div>
            <div className="mt-4 -mx-5 -mb-5 px-5 py-3 bg-[#161b22] border-t border-[#30363d] flex items-center gap-3">
              <span className="text-xs text-[#8b949e]">Now Learning</span>
              <span className="text-xs text-primary font-medium">Transformers · RAG · MLOps</span>
            </div>
          </div>

          {/* Photo */}
          <div className="relative card-3d">
            <div className="absolute -inset-6 bg-gradient-primary opacity-40 blur-2xl rounded-full animate-pulse-glow" />
            <div className="absolute -inset-1 rounded-full bg-gradient-primary opacity-70 blur-lg" />
            <div className="relative size-60 md:size-72 rounded-full overflow-hidden border-2 border-primary/40 shadow-glow ring-4 ring-primary/20">
              <img
                src={portraitAsset}
                alt="Debarjun Chatterjee"
                className="size-full object-cover"
              />
            </div>
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 glass rounded-2xl px-4 py-1.5 text-xs whitespace-nowrap">
              <span className="font-mono text-primary">Full Stack Developer</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  const stats = [
    { k: "10+", v: "Projects shipped" },
    { k: "4+", v: "AI/ML products" },
    { k: "CSE", v: "AI/ML specialization" },
  ];
  return (
    <section id="about" className="pt-10 pb-24">
      <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-[1fr_1.4fr] gap-12">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-primary mb-3">About</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Engineer at the intersection of <span className="text-gradient">data and design</span>.
          </h2>
        </div>
        <div className="space-y-5 text-muted-foreground leading-relaxed text-lg">
          <p>
            I'm a Computer Science Engineering student specializing in{" "}
            <span className="text-foreground">Artificial Intelligence and Machine Learning</span>.
            My focus is on building systems that{" "}
            <span className="text-foreground">see, understand and reason</span> — from real-time
            computer vision tools to LLM-driven products that feel genuinely helpful.
          </p>
          <p>
            I'm also a <span className="text-foreground">full-stack developer</span> who crafts
            end-to-end web experiences — designing intuitive frontends, building robust backends,
            and shipping complete websites from idea to deployment. I love turning concepts into
            live, interactive products people actually use.
          </p>
          <p className="inline-flex items-center gap-2 text-sm">
            <GraduationCap className="size-4 text-primary" />
            B.Tech CSE (AI/ML) · India
          </p>
          <div className="grid grid-cols-3 gap-4 pt-4">
            {stats.map((s) => (
              <div key={s.v} className="glass rounded-2xl p-5 card-3d">
                <div className="text-3xl font-display font-bold text-gradient">{s.k}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="pt-10 pb-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-primary mb-3">Stack</p>
            <h2 className="text-4xl md:text-5xl font-bold">Tools I reach for.</h2>
          </div>
          <p className="text-muted-foreground max-w-md">
            A focused toolkit for shipping AI from notebook to production.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKILLS.map((s) => (
            <div key={s.group} className="glass rounded-2xl p-6 card-3d group">
              <div className="size-11 rounded-xl bg-gradient-primary grid place-items-center mb-5 group-hover:scale-110 transition-transform">
                <s.icon className="size-5 text-primary-foreground" />
              </div>
              <h3 className="font-display font-semibold mb-3">{s.group}</h3>
              <ul className="space-y-1.5 text-sm text-muted-foreground">
                {s.items.map((i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="size-1 rounded-full bg-primary" /> {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="pt-10 pb-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-primary mb-3">
              Selected work
            </p>
            <h2 className="text-4xl md:text-5xl font-bold">
              AI/ML <span className="text-gradient">projects</span>.
            </h2>
          </div>
          <a
            href="https://github.com/debxarjun"
            target="_blank"
            rel="noreferrer"
            className="text-sm text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5"
          >
            All repos on GitHub <ArrowUpRight className="size-3.5" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURED.map((p) => (
            <a
              key={p.title}
              href={p.repo}
              target="_blank"
              rel="noreferrer"
              className="group glass rounded-3xl p-6 card-3d"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="size-12 rounded-2xl bg-gradient-primary grid place-items-center">
                  <p.icon className="size-5 text-primary-foreground" />
                </div>
                <ArrowUpRight className="size-5 text-muted-foreground group-hover:text-primary group-hover:rotate-12 transition-all" />
              </div>
              <h3 className="text-xl font-display font-semibold mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{p.blurb}</p>
              <div className="flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] font-mono uppercase tracking-wider rounded-full border border-border px-2 py-0.5 text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>

        <div className="mt-16">
          <h3 className="font-display text-2xl font-semibold mb-6">Creative experiments</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CREATIVE.map((p) => (
              <a
                key={p.title}
                href={p.repo}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-4 glass rounded-2xl p-5 card-3d"
              >
                <div className="size-10 rounded-xl bg-secondary grid place-items-center shrink-0">
                  <p.icon className="size-4 text-primary" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-medium truncate">{p.title}</h4>
                    <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{p.blurb}</p>
                </div>
              </a>
            ))}
          </div>
          <div className="mt-6 flex justify-center">
            <a
              href="https://github.com/debxarjun"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-2.5 text-sm font-medium hover:bg-secondary transition-colors"
            >
              See more <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="pt-10 pb-16">
      <div className="mx-auto max-w-4xl px-6">
        <div className="relative glass rounded-3xl p-10 md:p-16 text-center overflow-hidden">
          <div
            className="absolute inset-0 -z-10 opacity-50"
            style={{ background: "var(--gradient-radial)" }}
          />
          <p className="font-mono text-xs uppercase tracking-widest text-primary mb-4">Contact</p>
          <h2 className="text-4xl md:text-6xl font-bold">
            Let's build something <span className="text-gradient">intelligent</span>.
          </h2>
          <p className="mt-5 text-muted-foreground max-w-xl mx-auto">
            Have an AI/ML idea, a research collaboration, or an internship opportunity? I'd love to
            hear about it.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:devchatterjee1707@gmail.com"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-6 py-3 font-medium text-primary-foreground btn-lift"
            >
              <Mail className="size-4 icon-glow" /> devchatterjee1707@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/debarjun-chatterjee/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-medium hover:bg-secondary btn-lift"
            >
              <Linkedin className="size-4 icon-glow" /> LinkedIn
            </a>
            <a
              href="https://github.com/debxarjun"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-medium hover:bg-secondary btn-lift"
            >
              <Github className="size-4 icon-glow" /> GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/50 py-10 text-center text-sm text-muted-foreground">
      <div className="mx-auto max-w-6xl px-6 flex flex-wrap items-center justify-between gap-3">
        <span>© {new Date().getFullYear()} Debarjun Chatterjee · CSE (AI/ML)</span>
        <span className="font-mono text-xs">Crafted with code, coffee & curiosity.</span>
      </div>
    </footer>
  );
}
