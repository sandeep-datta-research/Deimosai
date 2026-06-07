import {
  AudioLines,
  Binary,
  Blocks,
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  Building2,
  Code2,
  Cpu,
  DatabaseZap,
  GraduationCap,
  Landmark,
  Layers3,
  LockKeyhole,
  MemoryStick,
  MessageSquareText,
  Network,
  Orbit,
  PlugZap,
  Radar,
  Search,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
  Workflow,
} from "lucide-react";

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Luna", href: "#luna" },
  { label: "Research", href: "#research" },
  { label: "Developers", href: "#developers" },
  { label: "Enterprise", href: "#enterprise" },
  { label: "About", href: "#about" },
];

export const ecosystemNodes = [
  {
    name: "Luna AI Hub",
    status: "Flagship",
    description:
      "An advanced assistant platform where chat, memory, research, tools, knowledge, and custom agents converge.",
    icon: Sparkles,
  },
  {
    name: "Research",
    status: "Formation",
    description:
      "Applied AI research programs exploring reasoning systems, model reliability, and human-AI collaboration.",
    icon: BrainCircuit,
  },
  {
    name: "Agents",
    status: "Coming Soon",
    description:
      "Task-oriented agent infrastructure for workflows that need planning, execution, review, and escalation.",
    icon: Bot,
  },
  {
    name: "APIs",
    status: "Coming Soon",
    description:
      "Developer access to Deimos intelligence services through typed SDKs, secure APIs, and playground tooling.",
    icon: Code2,
  },
  {
    name: "Enterprise",
    status: "Coming Soon",
    description:
      "Private deployments, compliance-first controls, model customization, and deep operational integrations.",
    icon: Building2,
  },
  {
    name: "Education",
    status: "Coming Soon",
    description:
      "Personalized AI learning products for students, educators, institutions, and lifelong professional growth.",
    icon: GraduationCap,
  },
];

export const lunaFeatures = [
  {
    value: "chat",
    label: "AI Chat",
    icon: MessageSquareText,
    title: "Conversation that understands context.",
    copy: "Luna is designed as a high-signal AI workspace for deep reasoning, daily assistance, and long-running projects.",
    signal: "Live context routing",
  },
  {
    value: "memory",
    label: "Memory",
    icon: MemoryStick,
    title: "Personal intelligence that compounds.",
    copy: "User-approved memory layers preserve preferences, projects, and decision history without turning the product into a black box.",
    signal: "Permissioned recall",
  },
  {
    value: "research",
    label: "Research",
    icon: Search,
    title: "Research loops built for confidence.",
    copy: "Structured source review, synthesis trails, and evolving knowledge maps help teams move from question to decision.",
    signal: "Traceable synthesis",
  },
  {
    value: "tools",
    label: "Tools",
    icon: Blocks,
    title: "A command surface for real work.",
    copy: "Tool execution, document workflows, and connected systems make Luna the interface layer across the Deimos ecosystem.",
    signal: "Action-ready workspace",
  },
  {
    value: "knowledge",
    label: "Knowledge",
    icon: DatabaseZap,
    title: "Organized intelligence across teams.",
    copy: "Knowledge vaults keep documents, notes, and decisions available to the right people and the right assistants.",
    signal: "Knowledge graph native",
  },
  {
    value: "agents",
    label: "Custom Agents",
    icon: Workflow,
    title: "Specialized assistants for every domain.",
    copy: "Teams can shape purpose-built agents for research, operations, creative exploration, and enterprise processes.",
    signal: "Composable agent layer",
  },
];

export const roadmap = [
  {
    year: "2026",
    title: "Luna AI Hub",
    body: "Launch the first Deimos flagship: a premium assistant platform built around memory, research, tools, and custom agents.",
  },
  {
    year: "2027",
    title: "Agent Platform + AI APIs",
    body: "Open the ecosystem to builders with agent orchestration, SDKs, model services, and secure developer primitives.",
  },
  {
    year: "2028",
    title: "Enterprise Ecosystem",
    body: "Bring Deimos infrastructure into organizations through custom models, private knowledge, compliance, and integrations.",
  },
  {
    year: "2029+",
    title: "Intelligence Infrastructure",
    body: "Evolve Deimos into a broad intelligence layer connecting people, products, institutions, and autonomous systems.",
  },
];

export const researchTracks = [
  {
    title: "Foundation Models",
    icon: Cpu,
    body: "Model research programs focused on capability, reliability, evaluation, and efficient deployment.",
  },
  {
    title: "Reasoning Systems",
    icon: Orbit,
    body: "Architectures for planning, critique, memory use, tool selection, and multi-step problem solving.",
  },
  {
    title: "Multi-Agent Architectures",
    icon: Network,
    body: "Coordinated systems where specialized agents collaborate, verify, and hand work across domains.",
  },
  {
    title: "Human-AI Collaboration",
    icon: AudioLines,
    body: "Interfaces and protocols that keep humans in control while making intelligence feel fluid and useful.",
  },
];

export const developerPillars = [
  { label: "APIs", icon: PlugZap },
  { label: "SDKs", icon: Layers3 },
  { label: "Documentation", icon: Binary },
  { label: "Playground", icon: TerminalSquare },
];

export const enterpriseHighlights = [
  {
    title: "Security",
    icon: ShieldCheck,
    body: "Strict isolation, hardened headers, least-privilege access patterns, and auditable product surfaces.",
  },
  {
    title: "Scalability",
    icon: Radar,
    body: "A product architecture designed for high-traffic deployments, lazy loading, and composable services.",
  },
  {
    title: "Reliability",
    icon: Landmark,
    body: "Operational clarity, predictable interfaces, and resilience-first rollout paths for critical teams.",
  },
  {
    title: "Custom Models",
    icon: BrainCircuit,
    body: "Domain-tuned intelligence, private knowledge, and evaluation workflows for enterprise-grade AI.",
  },
  {
    title: "Integrations",
    icon: BriefcaseBusiness,
    body: "Connect Deimos products into systems of record, internal tools, and protected organizational workflows.",
  },
  {
    title: "Governance",
    icon: LockKeyhole,
    body: "Admin controls, review paths, and policy-ready foundations for responsible AI adoption.",
  },
];
