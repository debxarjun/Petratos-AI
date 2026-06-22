import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  Sparkles,
  MessageSquare,
  Brain,
  Image as ImageIcon,
  FileText,
  Zap,
  ArrowRight,
  Check,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Petratos — Your Personal AI Assistant" },
      {
        name: "description",
        content:
          "Chat, analyze files, search the web, and get intelligent assistance in real time. Petratos is a warm, premium AI assistant with memory and personas.",
      },
      { property: "og:title", content: "Petratos — Your Personal AI Assistant" },
      {
        property: "og:description",
        content:
          "Premium AI chat with streaming responses, memory, image understanding, and custom personas.",
      },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <Features />
      <Personas />
      <Pricing />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/40 glass">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground glow-primary">
            <Sparkles className="h-4 w-4" />
          </div>
          <span className="text-lg font-semibold tracking-tight">Petratos</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
          <a href="#features" className="hover:text-foreground">
            Features
          </a>
          <a href="#personas" className="hover:text-foreground">
            Personas
          </a>
          <a href="#pricing" className="hover:text-foreground">
            Pricing
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/auth">
            <Button variant="ghost" size="sm">
              Sign in
            </Button>
          </Link>
          <Link to="/auth">
            <Button size="sm" className="rounded-full">
              Start chatting <ArrowRight className="ml-1 h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="grad-hero relative overflow-hidden">
      <div className="mx-auto max-w-5xl px-6 pt-24 pb-28 text-center">
        <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-surface px-3 py-1 text-xs text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-primary"></span>
          Powered by next-generation AI
        </div>
        <h1 className="font-display text-5xl leading-[1.05] tracking-tight md:text-7xl">
          Your personal
          <br />
          <span className="italic text-primary">AI assistant.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-base text-muted-foreground md:text-lg">
          Chat, analyze files, study images, and get instant, intelligent assistance — with memory
          that grows as you do.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link to="/auth">
            <Button size="lg" className="rounded-full px-6 glow-primary">
              Start chatting free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <a href="#features">
            <Button size="lg" variant="outline" className="rounded-full">
              See features
            </Button>
          </a>
        </div>

        <DemoCard />
      </div>
    </section>
  );
}

function DemoCard() {
  return (
    <div className="mx-auto mt-20 max-w-3xl text-left fade-in-up">
      <div className="overflow-hidden rounded-2xl border border-border/60 bg-card shadow-2xl">
        <div className="flex items-center gap-2 border-b border-border/60 bg-surface px-4 py-3 text-xs text-muted-foreground">
          <span className="h-2.5 w-2.5 rounded-full bg-destructive/70"></span>
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70"></span>
          <span className="h-2.5 w-2.5 rounded-full bg-green-500/70"></span>
          <span className="ml-2">petratos.app — Morning briefing</span>
        </div>
        <div className="space-y-4 p-6">
          <div className="flex justify-end">
            <div className="max-w-[80%] rounded-2xl rounded-tr-sm bg-user-bubble px-4 py-2.5 text-sm text-user-bubble-foreground">
              Plan my morning: deep work, gym, and reply to Sara.
            </div>
          </div>
          <div className="flex gap-3">
            <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
              <Sparkles className="h-4 w-4" />
            </div>
            <div className="text-sm leading-relaxed">
              <p className="font-medium">Here's a focused morning plan ☀️</p>
              <ul className="mt-2 space-y-1 text-muted-foreground">
                <li>• 8:00 – 10:00 — Deep work on the product brief</li>
                <li>• 10:15 – 11:00 — Gym (push day, per your notes)</li>
                <li>• 11:15 — Reply to Sara with the revised timeline</li>
              </ul>
              <p className="mt-2 text-muted-foreground">Want me to draft Sara's reply now?</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const FEATURES = [
  {
    icon: Zap,
    title: "Real-time streaming",
    desc: "Responses appear token-by-token, so the conversation feels instant.",
  },
  {
    icon: Brain,
    title: "Long-term memory",
    desc: "Petratos remembers your preferences, projects, and goals across chats.",
  },
  {
    icon: ImageIcon,
    title: "Image understanding",
    desc: "Drop screenshots, charts, or photos — get answers, OCR, and analysis.",
  },
  {
    icon: FileText,
    title: "File analysis",
    desc: "Summarize PDFs, extract insights, and chat with your documents.",
  },
  {
    icon: MessageSquare,
    title: "Threaded history",
    desc: "Pin, rename, organize — every conversation is saved and searchable.",
  },
  {
    icon: Sparkles,
    title: "Custom personas",
    desc: "Build a Coding Mentor, Startup Advisor, or anything in between.",
  },
];

function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-14 max-w-2xl">
        <p className="mb-2 text-sm font-medium text-primary">Features</p>
        <h2 className="font-display text-4xl tracking-tight md:text-5xl">
          Everything you'd want from a modern AI.
        </h2>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {FEATURES.map((f) => (
          <div
            key={f.title}
            className="group rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
          >
            <div className="mb-4 grid h-10 w-10 place-items-center rounded-xl bg-surface-2 text-primary">
              <f.icon className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-medium">{f.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const PERSONAS = [
  {
    icon: "🧑‍💻",
    name: "Coding Mentor",
    desc: "Reviews PRs, explains stack traces, suggests cleaner patterns.",
  },
  {
    icon: "🚀",
    name: "Startup Advisor",
    desc: "Pressure-tests positioning, pricing, and go-to-market.",
  },
  { icon: "✍️", name: "Writing Coach", desc: "Tightens prose, suggests structure, kills filler." },
  {
    icon: "🎯",
    name: "Interview Coach",
    desc: "Mock interviews, feedback, and rehearsal scripts.",
  },
];

function Personas() {
  return (
    <section id="personas" className="border-y border-border/60 bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-14 max-w-2xl">
          <p className="mb-2 text-sm font-medium text-primary">Personas</p>
          <h2 className="font-display text-4xl tracking-tight md:text-5xl">One AI. Many minds.</h2>
          <p className="mt-3 text-muted-foreground">
            Build specialized assistants with their own voice, knowledge, and rules — then switch
            with a click.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          {PERSONAS.map((p) => (
            <div key={p.name} className="rounded-2xl border border-border bg-card p-5">
              <div className="text-3xl">{p.icon}</div>
              <h3 className="mt-3 font-medium">{p.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-5xl px-6 py-24">
      <div className="mb-14 text-center">
        <p className="mb-2 text-sm font-medium text-primary">Pricing</p>
        <h2 className="font-display text-4xl tracking-tight md:text-5xl">Simple. Honest.</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {[
          {
            name: "Free",
            price: "$0",
            tagline: "Everything you need to get started.",
            features: [
              "Unlimited chats",
              "Image & file uploads",
              "Memory & personas",
              "Threaded history",
            ],
          },
          {
            name: "Pro",
            price: "$12",
            tagline: "For power users and small teams.",
            features: [
              "Faster models",
              "Higher rate limits",
              "Priority support",
              "Early access to new tools",
            ],
            featured: true,
          },
        ].map((tier) => (
          <div
            key={tier.name}
            className={`rounded-2xl border p-7 ${
              tier.featured ? "border-primary/60 bg-card glow-primary" : "border-border bg-card"
            }`}
          >
            <div className="flex items-baseline justify-between">
              <h3 className="text-lg font-medium">{tier.name}</h3>
              <div className="font-display text-4xl">
                {tier.price}
                <span className="text-base text-muted-foreground"> /mo</span>
              </div>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{tier.tagline}</p>
            <ul className="mt-6 space-y-2 text-sm">
              {tier.features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  {f}
                </li>
              ))}
            </ul>
            <Link to="/auth" className="mt-7 block">
              <Button
                className="w-full rounded-full"
                variant={tier.featured ? "default" : "outline"}
              >
                Get started
              </Button>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-8 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <span>Petratos</span>
        </div>
        <span>© {new Date().getFullYear()} Petratos AI.</span>
      </div>
    </footer>
  );
}
