"use client";

import { useEffect, useRef, useState } from "react";

// ── Typing animation ───────────────────────────────────────────────────────
function useTyping(text: string, speed = 40, startDelay = 0) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    let i = 0;
    const t = setTimeout(() => {
      const iv = setInterval(() => {
        i++;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) { clearInterval(iv); setDone(true); }
      }, speed);
      return () => clearInterval(iv);
    }, startDelay);
    return () => clearTimeout(t);
  }, [text, speed, startDelay]);
  return { displayed, done };
}

// ── Scroll-reveal ──────────────────────────────────────────────────────────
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

// ── Skill bar ──────────────────────────────────────────────────────────────
function SkillBar({ label, pct }: { label: string; pct: number }) {
  const { ref, visible } = useVisible(0.1);
  return (
    <div ref={ref} className="mb-3">
      <div className="flex justify-between text-xs mb-1.5">
        <span style={{ color: "var(--text)" }}>{label}</span>
        <span style={{ color: "var(--text-muted)" }}>{pct}%</span>
      </div>
      <div className="h-px" style={{ background: "var(--border)" }}>
        <div
          className="h-px"
          style={{
            width: visible ? `${pct}%` : "0%",
            background: "var(--text-muted)",
            transition: "width 1.4s cubic-bezier(0.4, 0, 0.2, 1)",
            transitionDelay: "150ms",
          }}
        />
      </div>
    </div>
  );
}

// ── Section wrapper ────────────────────────────────────────────────────────
function Section({ id, children, delay = 0 }: { id: string; children: React.ReactNode; delay?: number }) {
  const { ref, visible } = useVisible();
  return (
    <section
      id={id}
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms`,
      }}
    >
      {children}
    </section>
  );
}

// ── Tag ────────────────────────────────────────────────────────────────────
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

// ── Row info ───────────────────────────────────────────────────────────────
function InfoRow({ k, v, highlight }: { k: string; v: string; highlight?: boolean }) {
  return (
    <div className="flex gap-3 text-sm py-2" style={{ borderBottom: "1px solid var(--border)" }}>
      <span className="shrink-0" style={{ color: "var(--text-muted)", minWidth: 130 }}>{k}</span>
      <span style={{ color: highlight ? "var(--accent)" : "var(--text)" }}>{v}</span>
    </div>
  );
}

// ── Navbar ─────────────────────────────────────────────────────────────────
function Navbar() {
  const anchorLinks = ["about", "skills", "projects", "contact"];
  return (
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
        ~/shirong
        <span className="terminal-cursor" />
      </span>
      <div className="flex gap-6">
        {anchorLinks.map((l) => (
          <a
            key={l}
            href={`#${l}`}
            className="text-xs transition-colors"
            style={{ color: "var(--text)" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text)")}
          >
            {l}
          </a>
        ))}
        <a
          href="/research"
          className="text-xs transition-colors"
          style={{ color: "var(--text)" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text)")}
        >
          research
        </a>
      </div>
    </nav>
  );
}

// ── Section label ──────────────────────────────────────────────────────────
function Label({ text }: { text: string }) {
  return (
    <p className="text-xs mb-6" style={{ color: "var(--text-dim)", letterSpacing: "0.12em" }}>
      {text.toUpperCase()}
    </p>
  );
}

// ── Main ───────────────────────────────────────────────────────────────────
export default function Page() {
  const h1 = useTyping("AI & Robotics Systems", 55, 300);
  const h2 = useTyping("Graduate Research Applicant", 40, h1.done ? 150 : 99999);

  return (
    <main className="min-h-screen" style={{ color: "var(--text)" }}>
      <Navbar />

      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section
        id="about"
        className="min-h-screen flex flex-col justify-center px-6 pt-20"
        style={{ maxWidth: 800, margin: "0 auto" }}
      >
        <p className="text-xs mb-8" style={{ color: "var(--text-dim)" }}>
          $ cat profile.md
        </p>

        <h1
          className="text-5xl md:text-7xl font-bold mb-3 leading-none tracking-tight"
          style={{ color: "var(--accent)", letterSpacing: "-0.04em", minHeight: "1.1em" }}
        >
          {h1.displayed}
          {!h1.done && <span style={{ animation: "blink 1s step-end infinite" }}>▋</span>}
        </h1>

        <p className="text-xl mb-12" style={{ color: "var(--text-muted)", minHeight: "1.8rem" }}>
          {h2.displayed}
          {h1.done && !h2.done && (
            <span style={{ animation: "blink 1s step-end infinite" }}>▋</span>
          )}
        </p>

        <div className="mb-10" style={{ borderTop: "1px solid var(--border)" }}>
          <InfoRow k="name" v="Shirong" />
          <InfoRow k="target" v="MSc Artificial Intelligence / Robotics" />
          <InfoRow k="background" v="Computer Science · Embedded Systems" />
          <InfoRow k="interests" v="autonomous agents · robot perception · SLAM" />
          <InfoRow k="status" v="actively_applying — 2025/26 intake" highlight />
        </div>

        <p className="text-sm leading-7 mb-10" style={{ color: "var(--text-muted)", maxWidth: 600 }}>
          Focused on building intelligent systems that bridge digital reasoning and physical
          execution. Work spans autonomous navigation, on-device vision pipelines, and
          reinforcement learning on real hardware — from research to deployment.
        </p>

        <div className="flex gap-3">
          {[
            { label: "projects →", href: "#projects" },
            { label: "research →", href: "/research" },
            { label: "contact →", href: "#contact" },
          ].map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="px-4 py-2 text-xs transition-all"
              style={{ border: "1px solid var(--border)", color: "var(--text-muted)" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--border-hover)";
                e.currentTarget.style.color = "var(--text)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.color = "var(--text-muted)";
              }}
            >
              {label}
            </a>
          ))}
        </div>
      </section>

      {/* ── SKILLS ──────────────────────────────────────────────────────── */}
      <Section id="skills">
        <div className="px-6 py-24" style={{ maxWidth: 800, margin: "0 auto" }}>
          <Label text="skills" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <p className="text-xs mb-5" style={{ color: "var(--text-dim)" }}>
                AI · Machine Learning
              </p>
              <SkillBar label="Deep Learning (PyTorch)" pct={88} />
              <SkillBar label="Computer Vision (OpenCV, YOLO)" pct={84} />
              <SkillBar label="Reinforcement Learning" pct={72} />
              <SkillBar label="NLP / Transformers" pct={68} />
              <SkillBar label="MLOps & Edge Deployment" pct={75} />
            </div>
            <div>
              <p className="text-xs mb-5" style={{ color: "var(--text-dim)" }}>
                Robotics · Systems
              </p>
              <SkillBar label="ROS2 / ROS" pct={82} />
              <SkillBar label="SLAM & Navigation" pct={70} />
              <SkillBar label="Embedded C++ (Jetson, STM32)" pct={78} />
              <SkillBar label="Sensor Fusion (LiDAR·IMU·Cam)" pct={74} />
              <SkillBar label="Control Systems & Kinematics" pct={65} />
            </div>
          </div>

          <div className="mt-12">
            <p className="text-xs mb-4" style={{ color: "var(--text-dim)" }}>Tools</p>
            {[
              "Python", "C++", "TypeScript", "ROS2", "PyTorch", "TensorFlow",
              "Docker", "Linux", "CUDA", "OpenCV", "Gazebo", "MoveIt2",
              "ONNX", "TensorRT", "Raspberry Pi", "Git",
            ].map((t) => <Tag key={t} label={t} />)}
          </div>
        </div>
      </Section>

      {/* ── PROJECTS ────────────────────────────────────────────────────── */}
      <Section id="projects">
        <div className="px-6 py-24" style={{ maxWidth: 800, margin: "0 auto" }}>
          <Label text="projects" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              {
                title: "AutonomNav — Mobile Robot SLAM",
                desc: "Full SLAM pipeline on ROS2 with a custom differential-drive robot. LiDAR + depth camera for real-time mapping and path planning in unstructured environments.",
                tags: ["ROS2", "SLAM", "C++", "LiDAR", "Jetson"],
                live: true,
              },
              {
                title: "RoboVision — Perception Stack",
                desc: "Modular object detection and 6-DoF pose estimation for manipulation. YOLOv8 + depth estimation running at 30fps on edge hardware via TensorRT.",
                tags: ["PyTorch", "YOLOv8", "TensorRT", "ROS2"],
                live: true,
              },
              {
                title: "SwarmSim — Multi-Agent RL",
                desc: "Multi-agent coordination via PPO in a custom Gymnasium environment. Agents learn decentralized collision-avoidance and task allocation from scratch.",
                tags: ["Python", "PyTorch", "Gymnasium", "PPO"],
                live: true,
              },
              {
                title: "EdgeInfer — TinyML Pipeline",
                desc: "Quantization and pruning pipeline to deploy transformer-lite models on STM32. Sub-10ms inference for gesture recognition with <2% accuracy drop.",
                tags: ["C++", "ONNX", "STM32", "Edge AI"],
                live: false,
              },
            ].map(({ title, desc, tags, live }) => (
              <div
                key={title}
                className="p-5 card-hover cursor-default"
                style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-sm font-semibold" style={{ color: "var(--text)" }}>
                    {title}
                  </span>
                  <span
                    className="text-xs shrink-0 ml-2"
                    style={{ color: live ? "var(--text)" : "var(--text-dim)" }}
                  >
                    {live ? "● live" : "○ archived"}
                  </span>
                </div>
                <p className="text-sm mb-4 leading-6" style={{ color: "var(--text-muted)" }}>
                  {desc}
                </p>
                <div>
                  {tags.map((t) => <Tag key={t} label={t} />)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── RESEARCH ────────────────────────────────────────────────────── */}
      <Section id="research">
        <div className="px-6 py-24" style={{ maxWidth: 800, margin: "0 auto" }}>
          <Label text="research interests" />

          <div className="space-y-0">
            {[
              {
                n: "01",
                title: "Embodied AI & Grounded Language Models",
                body: "Large language models as high-level planners for embodied agents — grounding natural language into low-level motor commands via structured world representations.",
              },
              {
                n: "02",
                title: "Neuromorphic Perception for Robotics",
                body: "Event-based cameras and spiking neural networks as energy-efficient alternatives for high-speed robot perception in dynamic, resource-constrained environments.",
              },
              {
                n: "03",
                title: "Safe Reinforcement Learning in Physical Systems",
                body: "Constraint-aware RL policies that guarantee safety bounds during real-world deployment — bridging the sim-to-real gap with formal verification methods.",
              },
              {
                n: "04",
                title: "Collaborative Human-Robot Systems",
                body: "Intent prediction and shared-autonomy frameworks allowing robots to fluidly assist humans in unstructured industrial and assistive contexts.",
              },
            ].map(({ n, title, body }) => (
              <div
                key={n}
                className="flex gap-6 py-6 card-hover cursor-default"
                style={{ borderBottom: "1px solid var(--border)" }}
              >
                <span
                  className="text-xs shrink-0 pt-0.5"
                  style={{ color: "var(--text-dim)", fontVariantNumeric: "tabular-nums" }}
                >
                  {n}
                </span>
                <div>
                  <p className="text-sm font-semibold mb-2" style={{ color: "var(--text)" }}>{title}</p>
                  <p className="text-sm leading-7" style={{ color: "var(--text-muted)" }}>{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── CONTACT ─────────────────────────────────────────────────────── */}
      <Section id="contact">
        <div className="px-6 py-24" style={{ maxWidth: 800, margin: "0 auto" }}>
          <Label text="contact" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
            <div
              className="p-5"
              style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
            >
              <p className="text-xs mb-5" style={{ color: "var(--text-dim)" }}>
                Open to research collaborations, internships & MSc opportunities.
              </p>
              {[
                { k: "email", v: "tangshirong477@gmail.com" },
                { k: "github", v: "ThundeRayn" },
                { k: "location", v: "available for relocation" },
                { k: "intake", v: "Sept 2025 / Jan 2026" },
              ].map(({ k, v }) => (
                <div key={k} className="flex gap-3 text-sm py-2" style={{ borderBottom: "1px solid var(--border)" }}>
                  <span className="shrink-0" style={{ color: "var(--text-muted)", minWidth: 80 }}>{k}</span>
                  <span style={{ color: "var(--text)" }}>{v}</span>
                </div>
              ))}
            </div>

            <div
              className="p-5"
              style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
            >
              <p className="text-xs mb-5" style={{ color: "var(--text-dim)" }}>
                Target MSc programs
              </p>
              <div className="space-y-2.5">
                {[
                  "Artificial Intelligence",
                  "Robotics & Autonomous Systems",
                  "Computational Neuroscience",
                  "Human-Robot Interaction",
                  "Computer Vision & ML",
                ].map((p) => (
                  <div key={p} className="flex items-center gap-2 text-sm">
                    <span style={{ color: "var(--text-dim)" }}>—</span>
                    <span style={{ color: "var(--text)" }}>{p}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <a
              href="mailto:tangshirong477@gmail.com"
              className="px-5 py-2.5 text-xs transition-all font-semibold"
              style={{ background: "var(--accent)", color: "#000" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#d4d4d4")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "var(--accent)")}
            >
              Send Email
            </a>
            <a
              href="https://github.com/ThundeRayn"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 text-xs transition-all"
              style={{ border: "1px solid var(--border)", color: "var(--text-muted)" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--border-hover)";
                e.currentTarget.style.color = "var(--text)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.color = "var(--text-muted)";
              }}
            >
              GitHub
            </a>
          </div>
        </div>
      </Section>

      {/* ── FOOTER ──────────────────────────────────────────────────────── */}
      <footer
        className="px-6 py-8 text-xs"
        style={{ borderTop: "1px solid var(--border)", color: "var(--text-dim)" }}
      >
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          shirong · AI &amp; Robotics · built with Next.js<span className="terminal-cursor ml-0.5" />
        </div>
      </footer>
    </main>
  );
}
