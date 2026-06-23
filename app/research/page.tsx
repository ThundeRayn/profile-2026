"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

function useVisible(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, visible } = useVisible();
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
        transition: `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function Tag({ label }: { label: string }) {
  return (
    <span
      className="inline-block px-2 py-0.5 text-xs mr-1.5 mb-1.5"
      style={{ border: "1px solid var(--border)", color: "var(--text-muted)" }}
    >
      {label}
    </span>
  );
}

// ── Editable placeholders — replace each section with your real content ────

const INTERESTS = [
  {
    id: "01",
    title: "Embodied AI & Grounded Language Models",
    body: "Investigating how large language models can serve as high-level planners for embodied agents — grounding natural language instructions into low-level motor commands through structured world representations.",
    tags: ["LLM", "Embodied AI", "Robot Planning", "Grounding"],
  },
  {
    id: "02",
    title: "Neuromorphic Perception for Robotics",
    body: "Exploring event-based cameras and spiking neural networks as energy-efficient alternatives to frame-based vision for high-speed robot perception in dynamic environments.",
    tags: ["Event Camera", "SNN", "Neuromorphic", "Edge Perception"],
  },
  {
    id: "03",
    title: "Safe Reinforcement Learning in Physical Systems",
    body: "Developing constraint-aware RL policies that guarantee safety bounds during real-world deployment — bridging the sim-to-real gap with formal verification methods.",
    tags: ["Safe RL", "Sim-to-Real", "Constrained Optimization", "Verification"],
  },
  {
    id: "04",
    title: "Collaborative Human-Robot Systems",
    body: "Building intent prediction and shared-autonomy frameworks that allow robots to fluidly assist humans in unstructured industrial and assistive contexts.",
    tags: ["HRI", "Shared Autonomy", "Intent Prediction", "Assistive Robotics"],
  },
];

const PAPERS: { title: string; venue: string; year: string; authors: string; abstract: string; tags: string[]; link?: string }[] = [
  // Add your papers / papers you've read / references here
  // {
  //   title: "Paper Title",
  //   venue: "Conference / Journal",
  //   year: "2024",
  //   authors: "Author A, Author B",
  //   abstract: "Short summary of what this paper does and why it matters to your research.",
  //   tags: ["Tag1", "Tag2"],
  //   link: "https://arxiv.org/...",
  // },
];

const NOTES: { date: string; title: string; body: string }[] = [
  // Add reading notes, ideas, or research journal entries here
  // {
  //   date: "2025-06",
  //   title: "Note title",
  //   body: "Your thoughts...",
  // },
];

// ── Page ───────────────────────────────────────────────────────────────────
export default function ResearchPage() {
  return (
    <main className="min-h-screen" style={{ color: "var(--text)" }}>

      {/* Navbar */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4"
        style={{
          background: "rgba(0,0,0,0.8)",
          borderBottom: "1px solid var(--border)",
          backdropFilter: "blur(20px)",
        }}
      >
        <span className="text-xs" style={{ color: "var(--text)" }}>
          <span style={{ color: "var(--text-muted)" }}>shirong@localhost</span>
          <span style={{ color: "var(--text-muted)" }}>:</span>
          <Link
            href="/"
            style={{ color: "var(--text)" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text)")}
          >~/shirong</Link>
          /research
          <span className="terminal-cursor" />
        </span>
        <div className="flex gap-6">
          {["about", "skills", "projects", "contact"].map((l) => (
            <Link
              key={l}
              href={`/#${l}`}
              className="text-xs transition-colors"
              style={{ color: "var(--text)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text)")}
            >
              {l}
            </Link>
          ))}
          <span className="text-xs" style={{ color: "var(--accent)" }}>research</span>
        </div>
      </nav>

      <div className="px-6 pt-28 pb-24" style={{ maxWidth: 800, margin: "0 auto" }}>

        {/* Header */}
        <Reveal>
          <p className="text-xs mb-6" style={{ color: "var(--text-dim)" }}>
            $ ls -la ./research/
          </p>
          <h1
            className="text-4xl font-bold mb-3 tracking-tight"
            style={{ color: "var(--accent)", letterSpacing: "-0.03em" }}
          >
            Research
          </h1>
          <p className="text-sm mb-12" style={{ color: "var(--text-muted)" }}>
            Interests, notes, and literature — updated as I explore.
          </p>
        </Reveal>

        {/* ── Research Interests ─────────────────────────────────────────── */}
        <Reveal delay={60}>
          <p className="text-xs mb-6" style={{ color: "var(--text-dim)", letterSpacing: "0.12em" }}>
            INTERESTS
          </p>
        </Reveal>

        <div className="space-y-0 mb-20">
          {INTERESTS.map(({ id, title, body, tags }, i) => (
            <Reveal key={id} delay={i * 40}>
              <div
                className="py-6"
                style={{ borderBottom: "1px solid var(--border)" }}
              >
                <div className="flex gap-6">
                  <span
                    className="text-xs shrink-0 pt-0.5"
                    style={{ color: "var(--text-dim)", fontVariantNumeric: "tabular-nums" }}
                  >
                    {id}
                  </span>
                  <div>
                    <p className="text-sm font-semibold mb-2" style={{ color: "var(--text)" }}>
                      {title}
                    </p>
                    <p className="text-sm leading-7 mb-3" style={{ color: "var(--text-muted)" }}>
                      {body}
                    </p>
                    <div>{tags.map((t) => <Tag key={t} label={t} />)}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* ── Papers / Reading List ──────────────────────────────────────── */}
        <Reveal>
          <p className="text-xs mb-6" style={{ color: "var(--text-dim)", letterSpacing: "0.12em" }}>
            PAPERS & READING LIST
          </p>
        </Reveal>

        {PAPERS.length === 0 ? (
          <Reveal delay={40}>
            <div
              className="p-6 mb-20"
              style={{ border: "1px solid var(--border)", background: "var(--surface)" }}
            >
              <p className="text-xs" style={{ color: "var(--text-dim)" }}>
                // No entries yet — add papers to the PAPERS array in this file.
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="space-y-3 mb-20">
            {PAPERS.map(({ title, venue, year, authors, abstract, tags, link }, i) => (
              <Reveal key={i} delay={i * 40}>
                <div
                  className="p-5"
                  style={{ border: "1px solid var(--border)", background: "var(--surface)" }}
                >
                  <div className="flex items-start justify-between gap-4 mb-1">
                    {link ? (
                      <a
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold transition-colors"
                        style={{ color: "var(--text)" }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                        onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text)")}
                      >
                        {title} ↗
                      </a>
                    ) : (
                      <p className="text-sm font-semibold" style={{ color: "var(--text)" }}>{title}</p>
                    )}
                    <span className="text-xs shrink-0" style={{ color: "var(--text-dim)" }}>{year}</span>
                  </div>
                  <p className="text-xs mb-2" style={{ color: "var(--text-dim)" }}>
                    {venue} · {authors}
                  </p>
                  <p className="text-sm leading-7 mb-3" style={{ color: "var(--text-muted)" }}>{abstract}</p>
                  <div>{tags.map((t) => <Tag key={t} label={t} />)}</div>
                </div>
              </Reveal>
            ))}
          </div>
        )}

        {/* ── Notes ─────────────────────────────────────────────────────── */}
        <Reveal>
          <p className="text-xs mb-6" style={{ color: "var(--text-dim)", letterSpacing: "0.12em" }}>
            NOTES & IDEAS
          </p>
        </Reveal>

        {NOTES.length === 0 ? (
          <Reveal delay={40}>
            <div
              className="p-6 mb-12"
              style={{ border: "1px solid var(--border)", background: "var(--surface)" }}
            >
              <p className="text-xs" style={{ color: "var(--text-dim)" }}>
                // No notes yet — add entries to the NOTES array in this file.
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="space-y-3 mb-12">
            {NOTES.map(({ date, title, body }, i) => (
              <Reveal key={i} delay={i * 40}>
                <div
                  className="p-5"
                  style={{ border: "1px solid var(--border)", background: "var(--surface)" }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs" style={{ color: "var(--text-dim)" }}>{date}</span>
                    <p className="text-sm font-semibold" style={{ color: "var(--text)" }}>{title}</p>
                  </div>
                  <p className="text-sm leading-7" style={{ color: "var(--text-muted)" }}>{body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        )}

      </div>

      {/* Footer */}
      <footer
        className="px-6 py-8 text-xs"
        style={{ borderTop: "1px solid var(--border)", color: "var(--text-dim)" }}
      >
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          shirong · research<span className="terminal-cursor ml-0.5" />
        </div>
      </footer>
    </main>
  );
}
