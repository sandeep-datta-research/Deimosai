"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import * as Tabs from "@radix-ui/react-tabs";
import { motion, useScroll } from "framer-motion";
import { gsap } from "gsap";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  CircleDot,
  Cpu,
  ExternalLink,
  Hexagon,
  LockKeyhole,
  Mail,
  Network,
  Play,
  Rocket,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  developerPillars,
  ecosystemNodes,
  enterpriseHighlights,
  lunaFeatures,
  navItems,
  researchTracks,
  roadmap,
} from "@/components/site-data";
import { cn } from "@/lib/utils";
import { useInterfaceStore } from "@/store/interface-store";

const NeuralScene = dynamic(() => import("@/components/neural-scene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-[#03040a] text-sm text-slate-400">
      Initializing neural field
    </div>
  ),
});

const ecosystemLayout = [
  { x: 17, y: 24 },
  { x: 50, y: 11 },
  { x: 83, y: 24 },
  { x: 83, y: 74 },
  { x: 50, y: 88 },
  { x: 17, y: 74 },
];

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.72, delay, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: "-120px" }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  copy,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  copy: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal
      className={cn(
        "mx-auto max-w-3xl",
        align === "center" ? "text-center" : "mx-0 text-left",
      )}
    >
      <p className="mb-4 text-sm font-medium uppercase text-cyan-200">{eyebrow}</p>
      <h2 className="text-4xl font-semibold leading-tight text-white md:text-6xl">
        {title}
      </h2>
      <p className="mt-5 text-base leading-8 text-slate-300 md:text-lg">{copy}</p>
    </Reveal>
  );
}

function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <nav
        className={cn(
          "mx-auto flex h-16 max-w-7xl items-center justify-between border px-3 transition-all duration-300 sm:px-4",
          scrolled
            ? "border-white/14 bg-[#050711]/84 shadow-[0_16px_70px_rgba(0,0,0,0.36)] backdrop-blur-2xl"
            : "border-white/8 bg-white/[0.035] backdrop-blur-lg",
        )}
        aria-label="Primary navigation"
      >
        <a href="#home" className="flex min-w-0 items-center gap-3 text-white">
          <span className="grid size-9 shrink-0 place-items-center rounded-md border border-cyan-200/35 bg-cyan-200/10 shadow-[0_0_28px_rgba(103,232,249,0.16)]">
            <Image src="/deimos-sigil.svg" alt="" width={24} height={24} className="size-6" />
          </span>
          <span className="truncate text-sm font-semibold sm:text-base">Deimos AI</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
            <a href="#luna">
              <Play />
              Launch Luna
            </a>
          </Button>
          <Button asChild size="sm">
            <a href="#developers">
              <Rocket />
              Get Started
            </a>
          </Button>
        </div>
      </nav>
      <motion.div
        className="mx-auto mt-1 h-px max-w-7xl origin-left bg-cyan-200"
        style={{ scaleX: scrollYProgress }}
      />
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-[#03040a]">
      <div className="absolute inset-0">
        <NeuralScene />
      </div>
      <div className="scene-vignette absolute inset-0" />
      <div className="ambient-grid absolute inset-0 opacity-50" />

      <div className="relative z-10 mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-5 pb-20 pt-32 md:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-md border border-cyan-200/24 bg-cyan-200/8 px-3 py-2 text-xs font-medium uppercase text-cyan-100 backdrop-blur-xl">
              <Sparkles className="size-4" />
              Building the Future Intelligence Ecosystem
            </span>
            <span className="inline-flex items-center gap-2 rounded-md border border-white/12 bg-white/[0.045] px-3 py-2 text-xs text-slate-300">
              <CircleDot className="size-4 text-violet-200" />
              Parent company and innovation hub
            </span>
          </div>

          <h1 className="max-w-5xl text-5xl font-semibold leading-[1.03] text-white sm:text-6xl md:text-7xl lg:text-8xl">
            The Intelligence Layer for Tomorrow
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-200 md:text-xl md:leading-9">
            Deimos AI powers a growing ecosystem of intelligent products, starting
            with Luna AI Hub and expanding toward the future of human-AI
            collaboration.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <a href="#luna">
                Explore Luna
                <ArrowRight />
              </a>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <a href="#ecosystem">
                View Ecosystem
                <Network />
              </a>
            </Button>
          </div>

          <div className="mt-12 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              ["01", "Flagship product"],
              ["06", "Expansion domains"],
              ["2026", "Ecosystem launch path"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-lg border border-white/10 bg-white/[0.045] p-4 backdrop-blur-xl"
              >
                <div className="text-2xl font-semibold text-white">{value}</div>
                <div className="mt-1 text-sm text-slate-400">{label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="relative hidden min-h-[560px] lg:block"
        >
          <div className="hologram-panel absolute right-0 top-1/2 w-[430px] -translate-y-1/2 rounded-lg border border-white/12 bg-[#080b16]/72 p-5 shadow-[0_32px_120px_rgba(0,0,0,0.44)] backdrop-blur-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-xs uppercase text-cyan-200">Luna AI Hub</p>
                <h2 className="mt-2 text-xl font-semibold text-white">
                  Flagship interface
                </h2>
              </div>
              <span className="rounded-md bg-cyan-200/12 px-3 py-2 text-xs text-cyan-100">
                Online
              </span>
            </div>
            <div className="space-y-4 py-5">
              {[
                ["Context memory", "Permissioned recall across projects", "82%"],
                ["Research loop", "Synthesis with reviewable trails", "64%"],
                ["Agent tools", "Workflows prepared for execution", "48%"],
              ].map(([title, body, value]) => (
                <div key={title} className="rounded-lg border border-white/9 bg-white/[0.045] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-medium text-white">{title}</p>
                      <p className="mt-1 text-sm text-slate-400">{body}</p>
                    </div>
                    <span className="text-sm text-cyan-200">{value}</span>
                  </div>
                  <div className="mt-4 h-1.5 rounded-md bg-white/8">
                    <div
                      className="h-full rounded-md bg-cyan-200"
                      style={{ width: value }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-4 text-sm text-slate-300">
              <span>Neural routing active</span>
              <Zap className="size-4 text-cyan-200" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function EcosystemSection() {
  const { activeNode, setActiveNode } = useInterfaceStore();
  const active = useMemo(
    () => ecosystemNodes.find((node) => node.name === activeNode) ?? ecosystemNodes[0],
    [activeNode],
  );
  const ActiveIcon = active.icon;

  return (
    <section id="ecosystem" className="section-band relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <div>
            <SectionHeader
              eyebrow="Ecosystem"
              title="One intelligence company. Many product frontiers."
              copy="Deimos AI is structured as a parent company for a long-term ecosystem, not a single assistant. Luna is the first visible surface."
            />

            <Reveal delay={0.1} className="mt-9 rounded-lg border border-white/10 bg-white/[0.045] p-5 backdrop-blur-xl">
              <div className="flex items-start gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-md bg-cyan-200/12 text-cyan-100">
                  <ActiveIcon className="size-5" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-xl font-semibold text-white">{active.name}</h3>
                    <span className="rounded-md border border-white/10 px-2 py-1 text-xs text-cyan-100">
                      {active.status}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    {active.description}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="md:hidden">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ecosystemNodes.map((node) => {
                  const Icon = node.icon;
                  return (
                    <button
                      key={node.name}
                      onFocus={() => setActiveNode(node.name)}
                      onMouseEnter={() => setActiveNode(node.name)}
                      className={cn(
                        "rounded-lg border p-4 text-left transition-all",
                        activeNode === node.name
                          ? "border-cyan-200/55 bg-cyan-200/10"
                          : "border-white/10 bg-white/[0.045]",
                      )}
                    >
                      <Icon className="mb-3 size-5 text-cyan-200" />
                      <span className="block font-medium text-white">{node.name}</span>
                      <span className="mt-1 block text-xs text-slate-400">{node.status}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="ecosystem-canvas relative hidden h-[620px] md:block">
              <svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 100 100"
                aria-hidden="true"
              >
                {ecosystemLayout.map((point, index) => (
                  <motion.line
                    key={ecosystemNodes[index].name}
                    x1="50"
                    y1="50"
                    x2={point.x}
                    y2={point.y}
                    stroke="url(#energyStroke)"
                    strokeWidth="0.28"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 1.2, delay: index * 0.08 }}
                    viewport={{ once: true }}
                  />
                ))}
                <defs>
                  <linearGradient id="energyStroke" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.18" />
                    <stop offset="55%" stopColor="#c4b5fd" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#f8fafc" stopOpacity="0.16" />
                  </linearGradient>
                </defs>
              </svg>

              <div className="absolute left-1/2 top-1/2 grid size-36 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-lg border border-cyan-200/35 bg-[#06111c]/88 p-4 text-center shadow-[0_0_60px_rgba(103,232,249,0.22)] backdrop-blur-2xl">
                <Hexagon className="mb-2 size-7 text-cyan-200" />
                <span className="text-lg font-semibold text-white">Deimos AI</span>
                <span className="mt-1 text-xs text-slate-400">Core intelligence hub</span>
              </div>

              {ecosystemNodes.map((node, index) => {
                const Icon = node.icon;
                const point = ecosystemLayout[index];
                const isActive = activeNode === node.name;

                return (
                  <motion.button
                    key={node.name}
                    className={cn(
                      "absolute w-40 -translate-x-1/2 -translate-y-1/2 rounded-lg border p-4 text-left backdrop-blur-xl transition-colors",
                      isActive
                        ? "border-cyan-200/55 bg-cyan-200/12 text-white"
                        : "border-white/10 bg-white/[0.045] text-slate-300 hover:border-cyan-200/40 hover:bg-white/[0.075]",
                    )}
                    style={{ left: `${point.x}%`, top: `${point.y}%` }}
                    onMouseEnter={() => setActiveNode(node.name)}
                    onFocus={() => setActiveNode(node.name)}
                    whileHover={{ y: -5, scale: 1.03 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  >
                    <Icon className="mb-3 size-5 text-cyan-200" />
                    <span className="block font-medium">{node.name}</span>
                    <span className="mt-1 block text-xs text-slate-400">{node.status}</span>
                  </motion.button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function LunaShowcase() {
  const [activeValue, setActiveValue] = useState(lunaFeatures[0].value);
  const active = lunaFeatures.find((feature) => feature.value === activeValue) ?? lunaFeatures[0];
  const ActiveIcon = active.icon;

  return (
    <section id="luna" className="relative overflow-hidden bg-[#050711] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          eyebrow="Flagship product"
          title="Luna AI Hub is the first surface of the Deimos ecosystem."
          copy="Luna brings high-context assistance, research, memory, tools, knowledge, and custom agents into one premium AI workspace."
          align="center"
        />

        <Reveal delay={0.14} className="mt-14">
          <Tabs.Root
            value={activeValue}
            onValueChange={setActiveValue}
            className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-center"
          >
            <Tabs.List
              className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1"
              aria-label="Luna AI Hub capabilities"
            >
              {lunaFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <Tabs.Trigger
                    key={feature.value}
                    value={feature.value}
                    className="group rounded-lg border border-white/10 bg-white/[0.045] p-4 text-left text-slate-300 outline-none transition-all data-[state=active]:border-cyan-200/55 data-[state=active]:bg-cyan-200/10 data-[state=active]:text-white"
                  >
                    <span className="flex items-center gap-3">
                      <span className="grid size-10 place-items-center rounded-md bg-white/[0.06] text-cyan-200 group-data-[state=active]:bg-cyan-200/16">
                        <Icon className="size-5" />
                      </span>
                      <span className="font-medium">{feature.label}</span>
                    </span>
                  </Tabs.Trigger>
                );
              })}
            </Tabs.List>

            <div className="perspective-stage">
              <motion.div
                key={active.value}
                initial={{ opacity: 0, rotateX: 9, y: 18 }}
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="luna-interface rounded-lg border border-white/12 bg-[#08101c]/82 p-5 shadow-[0_36px_140px_rgba(0,0,0,0.5)] backdrop-blur-2xl"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                  <div className="flex items-center gap-3">
                    <span className="grid size-12 place-items-center rounded-md bg-cyan-200/12 text-cyan-100">
                      <ActiveIcon className="size-6" />
                    </span>
                    <div>
                      <p className="text-xs uppercase text-cyan-200">Luna module</p>
                      <h3 className="mt-1 text-2xl font-semibold text-white">
                        {active.label}
                      </h3>
                    </div>
                  </div>
                  <span className="rounded-md border border-white/10 px-3 py-2 text-sm text-slate-300">
                    {active.signal}
                  </span>
                </div>

                <div className="grid gap-6 py-6 md:grid-cols-[1fr_0.72fr]">
                  <div>
                    <h4 className="text-3xl font-semibold leading-tight text-white">
                      {active.title}
                    </h4>
                    <p className="mt-4 text-base leading-8 text-slate-300">{active.copy}</p>

                    <div className="mt-7 space-y-3">
                      {[
                        "Context-aware planning",
                        "Permission-conscious memory",
                        "Tool-ready execution paths",
                      ].map((item) => (
                        <div key={item} className="flex items-center gap-3 text-sm text-slate-300">
                          <CheckCircle2 className="size-4 text-cyan-200" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-lg border border-white/10 bg-black/30 p-4">
                    <div className="mb-4 flex items-center gap-2 text-xs text-slate-400">
                      <span className="size-2 rounded-md bg-cyan-200" />
                      Signal monitor
                    </div>
                    <div className="space-y-3">
                      {["Understanding", "Recall", "Action", "Review"].map((metric, index) => (
                        <div key={metric}>
                          <div className="mb-2 flex justify-between text-xs text-slate-400">
                            <span>{metric}</span>
                            <span>{84 - index * 9}%</span>
                          </div>
                          <div className="h-1.5 rounded-md bg-white/8">
                            <motion.div
                              className="h-full rounded-md bg-cyan-200"
                              initial={{ width: 0 }}
                              whileInView={{ width: `${84 - index * 9}%` }}
                              transition={{ duration: 0.8, delay: index * 0.08 }}
                              viewport={{ once: true }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </Tabs.Root>
        </Reveal>
      </div>
    </section>
  );
}

function FutureVision() {
  return (
    <section className="section-band py-24 md:py-32" id="vision">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          eyebrow="Future vision"
          title="A roadmap from product to infrastructure."
          copy="The long-term Deimos path expands from Luna into agents, APIs, enterprise systems, and the intelligence infrastructure beneath future products."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-4">
          {roadmap.map((item, index) => (
            <Reveal key={item.year} delay={index * 0.08}>
              <div className="roadmap-step relative min-h-[300px] rounded-lg border border-white/10 bg-white/[0.045] p-5">
                <span className="mb-8 inline-flex rounded-md border border-cyan-200/24 bg-cyan-200/8 px-3 py-2 text-sm font-semibold text-cyan-100">
                  {item.year}
                </span>
                <h3 className="text-2xl font-semibold leading-tight text-white">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-300">{item.body}</p>
                <div className="absolute bottom-5 left-5 right-5 h-px bg-white/10">
                  <motion.div
                    className="h-px bg-cyan-200"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 0.9, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ResearchDivision() {
  return (
    <section id="research" className="relative overflow-hidden bg-[#050711] py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <SectionHeader
            eyebrow="Research division"
            title="Research systems for the next era of intelligence."
            copy="The Deimos research mandate is practical and ambitious: build safer, more capable systems that can reason, collaborate, and support real-world work."
          />
          <Reveal delay={0.1} className="mt-8 grid gap-4 sm:grid-cols-2">
            {researchTracks.map((track) => {
              const Icon = track.icon;
              return (
                <div key={track.title} className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
                  <Icon className="mb-4 size-6 text-cyan-200" />
                  <h3 className="text-lg font-semibold text-white">{track.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{track.body}</p>
                </div>
              );
            })}
          </Reveal>
        </div>

        <Reveal delay={0.18}>
          <div className="research-graph relative min-h-[520px] rounded-lg border border-white/10 bg-[#080d16]/76 p-6 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-xs uppercase text-cyan-200">Systems lab</p>
                <h3 className="mt-2 text-xl font-semibold text-white">
                  Reasoning topology
                </h3>
              </div>
              <Cpu className="size-5 text-cyan-200" />
            </div>
            <svg
              className="mt-8 h-[380px] w-full"
              viewBox="0 0 560 380"
              aria-label="Animated research topology"
            >
              <defs>
                <linearGradient id="researchStroke" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.2" />
                  <stop offset="55%" stopColor="#a78bfa" stopOpacity="0.82" />
                  <stop offset="100%" stopColor="#e5e7eb" stopOpacity="0.2" />
                </linearGradient>
              </defs>
              {[
                [72, 86, 252, 176],
                [252, 176, 480, 86],
                [252, 176, 430, 292],
                [72, 292, 252, 176],
                [72, 86, 72, 292],
                [480, 86, 430, 292],
              ].map(([x1, y1, x2, y2], index) => (
                <motion.line
                  key={`${x1}-${y1}-${x2}-${y2}`}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="url(#researchStroke)"
                  strokeWidth="2"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                  viewport={{ once: true }}
                />
              ))}
              {[
                [72, 86, "Models"],
                [252, 176, "Reasoning"],
                [480, 86, "Agents"],
                [430, 292, "Evaluation"],
                [72, 292, "Interface"],
              ].map(([cx, cy, label], index) => (
                <motion.g
                  key={String(label)}
                  initial={{ opacity: 0, scale: 0.78 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.55, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <circle cx={Number(cx)} cy={Number(cy)} r="34" fill="#07111d" stroke="#67e8f9" strokeOpacity="0.42" />
                  <circle cx={Number(cx)} cy={Number(cy)} r="8" fill="#67e8f9" />
                  <text
                    x={Number(cx)}
                    y={Number(cy) + 58}
                    textAnchor="middle"
                    fill="#cbd5e1"
                    fontSize="15"
                  >
                    {label}
                  </text>
                </motion.g>
              ))}
            </svg>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function DeveloperPlatform() {
  useEffect(() => {
    const context = gsap.context(() => {
      gsap.fromTo(
        ".code-line",
        { opacity: 0.38, x: -6 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          stagger: 0.13,
          repeat: -1,
          yoyo: true,
          repeatDelay: 1.6,
          ease: "power2.inOut",
        },
      );
    });

    return () => context.revert();
  }, []);

  return (
    <section id="developers" className="section-band py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <SectionHeader
            eyebrow="Developer platform"
            title="A premium developer layer for Deimos intelligence."
            copy="Future Deimos APIs, SDKs, documentation, and playground tools will give builders a secure path into the ecosystem."
          />
          <Reveal delay={0.1} className="mt-8 grid grid-cols-2 gap-3">
            {developerPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.label} className="rounded-lg border border-white/10 bg-white/[0.045] p-4">
                  <Icon className="mb-3 size-5 text-cyan-200" />
                  <span className="font-medium text-white">{pillar.label}</span>
                </div>
              );
            })}
          </Reveal>
        </div>

        <Reveal delay={0.18}>
          <div className="developer-console rounded-lg border border-white/12 bg-[#05070d] shadow-[0_32px_120px_rgba(0,0,0,0.42)]">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-3">
                <Terminal className="size-5 text-cyan-200" />
                <span className="text-sm font-medium text-white">deimos-api.ts</span>
              </div>
              <span className="text-xs text-slate-500">secure preview</span>
            </div>
            <pre className="overflow-x-auto p-5 text-sm leading-7 text-slate-300">
              <code>
                <span className="code-line block text-violet-200">
                  import {"{ Deimos }"} from &quot;@deimos/sdk&quot;;
                </span>
                <span className="code-line block">const deimos = new Deimos({"{"}</span>
                <span className="code-line block pl-5 text-cyan-100">
                  product: &quot;luna-ai-hub&quot;,
                </span>
                <span className="code-line block pl-5 text-cyan-100">
                  trustBoundary: &quot;enterprise&quot;,
                </span>
                <span className="code-line block">{"});"}</span>
                <span className="code-line mt-5 block">const session = await deimos.luna.createSession({"{"}</span>
                <span className="code-line block pl-5 text-cyan-100">
                  memory: &quot;permissioned&quot;,
                </span>
                <span className="code-line block pl-5 text-cyan-100">
                  tools: [&quot;research&quot;, &quot;knowledge&quot;, &quot;agents&quot;],
                </span>
                <span className="code-line block pl-5 text-cyan-100">
                  review: &quot;traceable&quot;,
                </span>
                <span className="code-line block">{"});"}</span>
              </code>
            </pre>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function EnterpriseSection() {
  return (
    <section id="enterprise" className="relative overflow-hidden bg-[#050711] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <div>
            <SectionHeader
              eyebrow="Enterprise"
              title="Built for organizations that need intelligence with control."
              copy="Deimos AI is positioned for secure, scalable, reliable enterprise deployments as the ecosystem matures."
            />
            <Reveal delay={0.1} className="mt-8 rounded-lg border border-cyan-200/18 bg-cyan-200/8 p-5">
              <div className="flex items-center gap-3 text-cyan-100">
                <ShieldCheck className="size-5" />
                <span className="font-medium">Security-first public surface</span>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                The website ships with strict metadata hygiene, no third-party runtime
                embeds, hardened response headers, and dependency audit checks.
              </p>
            </Reveal>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {enterpriseHighlights.map((highlight, index) => {
              const Icon = highlight.icon;
              return (
                <Reveal key={highlight.title} delay={index * 0.05}>
                  <div className="min-h-[210px] rounded-lg border border-white/10 bg-white/[0.045] p-5">
                    <Icon className="mb-5 size-6 text-cyan-200" />
                    <h3 className="text-xl font-semibold text-white">{highlight.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-300">{highlight.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutAndFooter() {
  return (
    <>
      <section id="about" className="section-band py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal className="grid gap-8 rounded-lg border border-white/10 bg-white/[0.045] p-6 md:grid-cols-[0.85fr_1.15fr] md:p-8">
            <div>
              <p className="text-sm font-medium uppercase text-cyan-200">About Deimos AI</p>
              <h2 className="mt-4 text-4xl font-semibold leading-tight text-white md:text-5xl">
                The parent company behind a growing intelligence ecosystem.
              </h2>
            </div>
            <div className="space-y-5 text-base leading-8 text-slate-300">
              <p>
                Deimos AI exists to create an ecosystem of intelligent products
                that compound over time. Luna AI Hub is the first flagship,
                designed to become the everyday interface into memory, research,
                tools, knowledge, and custom agents.
              </p>
              <p>
                The company roadmap extends into AI agents, research models,
                developer APIs, enterprise solutions, creative tools, and
                education AI products.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild>
                  <a href="#luna">
                    Explore Luna
                    <ChevronRight />
                  </a>
                </Button>
                <Button asChild variant="secondary">
                  <a href="mailto:hello@deimos.ai">
                    Contact
                    <Mail />
                  </a>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#03040a] px-5 py-12 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.1fr_1.6fr]">
          <div>
            <a href="#home" className="flex items-center gap-3 text-white">
              <span className="grid size-10 place-items-center rounded-md border border-cyan-200/35 bg-cyan-200/10">
                <Image src="/deimos-sigil.svg" alt="" width={26} height={26} className="size-7" />
              </span>
              <span className="font-semibold">Deimos AI</span>
            </a>
            <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
              Building the Future Intelligence Ecosystem.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
            {[
              ["Company", "About", "Careers", "Contact"],
              ["Products", "Luna AI Hub", "Agents", "Creative Tools"],
              ["Research", "Models", "Reasoning", "Collaboration"],
              ["Developers", "APIs", "SDKs", "Playground"],
              ["Enterprise", "Security", "Reliability", "Integrations"],
              ["Socials", "X", "LinkedIn", "GitHub"],
            ].map(([title, ...links]) => (
              <div key={title}>
                <h3 className="text-sm font-semibold text-white">{title}</h3>
                <ul className="mt-4 space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href={link === "Contact" ? "mailto:hello@deimos.ai" : "#home"}
                        className="inline-flex items-center gap-1 text-sm text-slate-400 transition-colors hover:text-cyan-100"
                      >
                        {link}
                        {["X", "LinkedIn", "GitHub"].includes(link) ? (
                          <ExternalLink className="size-3" />
                        ) : null}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Deimos AI. All rights reserved.</span>
          <span className="inline-flex items-center gap-2">
            <LockKeyhole className="size-4" />
            Hardened by design
          </span>
        </div>
      </footer>
    </>
  );
}

export function DeimosHome() {
  return (
    <main className="min-h-screen bg-[#03040a] text-white">
      <Navigation />
      <Hero />
      <EcosystemSection />
      <LunaShowcase />
      <FutureVision />
      <ResearchDivision />
      <DeveloperPlatform />
      <EnterpriseSection />
      <AboutAndFooter />
    </main>
  );
}
