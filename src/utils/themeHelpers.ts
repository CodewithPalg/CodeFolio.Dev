import { ColorSchemeId } from "../types";

export interface ColorSchemeConfig {
  id: ColorSchemeId;
  name: string;
  primary: string;
  primaryHover: string;
  accent: string;
  badgeBg: string;
  badgeText: string;
  borderAccent: string;
  glow: string;
  gradient: string;
  ring: string;
  hex: string;
}

export const colorSchemes: Record<ColorSchemeId, ColorSchemeConfig> = {
  emerald: {
    id: "emerald",
    name: "Terminal Emerald",
    primary: "bg-emerald-500 text-emerald-950",
    primaryHover: "hover:bg-emerald-400",
    accent: "text-emerald-400",
    badgeBg: "bg-emerald-500/10",
    badgeText: "text-emerald-400 border-emerald-500/30",
    borderAccent: "border-emerald-500/40",
    glow: "shadow-[0_0_20px_rgba(16,185,129,0.25)]",
    gradient: "from-emerald-500 to-teal-400",
    ring: "focus:ring-emerald-400",
    hex: "#10b981",
  },
  cyan: {
    id: "cyan",
    name: "Cyber Cyan",
    primary: "bg-cyan-500 text-cyan-950",
    primaryHover: "hover:bg-cyan-400",
    accent: "text-cyan-400",
    badgeBg: "bg-cyan-500/10",
    badgeText: "text-cyan-400 border-cyan-500/30",
    borderAccent: "border-cyan-500/40",
    glow: "shadow-[0_0_20px_rgba(6,182,212,0.25)]",
    gradient: "from-cyan-500 to-blue-500",
    ring: "focus:ring-cyan-400",
    hex: "#06b6d4",
  },
  violet: {
    id: "violet",
    name: "Quantum Violet",
    primary: "bg-violet-500 text-white",
    primaryHover: "hover:bg-violet-400",
    accent: "text-violet-400",
    badgeBg: "bg-violet-500/10",
    badgeText: "text-violet-400 border-violet-500/30",
    borderAccent: "border-violet-500/40",
    glow: "shadow-[0_0_20px_rgba(139,92,246,0.25)]",
    gradient: "from-violet-500 to-fuchsia-500",
    ring: "focus:ring-violet-400",
    hex: "#8b5cf6",
  },
  amber: {
    id: "amber",
    name: "Hacker Amber",
    primary: "bg-amber-500 text-amber-950",
    primaryHover: "hover:bg-amber-400",
    accent: "text-amber-400",
    badgeBg: "bg-amber-500/10",
    badgeText: "text-amber-400 border-amber-500/30",
    borderAccent: "border-amber-500/40",
    glow: "shadow-[0_0_20px_rgba(245,158,11,0.25)]",
    gradient: "from-amber-500 to-orange-500",
    ring: "focus:ring-amber-400",
    hex: "#f59e0b",
  },
  crimson: {
    id: "crimson",
    name: "Ruby Crimson",
    primary: "bg-rose-500 text-white",
    primaryHover: "hover:bg-rose-400",
    accent: "text-rose-400",
    badgeBg: "bg-rose-500/10",
    badgeText: "text-rose-400 border-rose-500/30",
    borderAccent: "border-rose-500/40",
    glow: "shadow-[0_0_20px_rgba(244,63,94,0.25)]",
    gradient: "from-rose-500 to-red-600",
    ring: "focus:ring-rose-400",
    hex: "#f43f5e",
  },
  slate: {
    id: "slate",
    name: "Monochrome Slate",
    primary: "bg-slate-900 text-white dark:bg-white dark:text-slate-900",
    primaryHover: "hover:bg-slate-800 dark:hover:bg-slate-100",
    accent: "text-slate-900 dark:text-white",
    badgeBg: "bg-slate-500/10",
    badgeText: "text-slate-800 dark:text-slate-200 border-slate-500/30",
    borderAccent: "border-slate-400/40 dark:border-slate-600/40",
    glow: "shadow-md",
    gradient: "from-slate-700 to-slate-900 dark:from-slate-100 dark:to-white",
    ring: "focus:ring-slate-400",
    hex: "#64748b",
  },
  indigo: {
    id: "indigo",
    name: "Electric Indigo",
    primary: "bg-indigo-500 text-white",
    primaryHover: "hover:bg-indigo-400",
    accent: "text-indigo-400",
    badgeBg: "bg-indigo-500/10",
    badgeText: "text-indigo-400 border-indigo-500/30",
    borderAccent: "border-indigo-500/40",
    glow: "shadow-[0_0_20px_rgba(99,102,241,0.25)]",
    gradient: "from-indigo-500 to-sky-400",
    ring: "focus:ring-indigo-400",
    hex: "#6366f1",
  },
};

export const getFontFamilyClass = (font: string) => {
  switch (font) {
    case "mono":
      return "font-mono";
    case "serif":
      return "font-serif";
    case "grotesk":
      return "font-sans tracking-tight font-medium";
    case "sans":
    default:
      return "font-sans";
  }
};

export const getRadiusClass = (radius: string) => {
  switch (radius) {
    case "none":
      return "rounded-none";
    case "sm":
      return "rounded-sm";
    case "lg":
      return "rounded-2xl";
    case "full":
      return "rounded-3xl";
    case "md":
    default:
      return "rounded-xl";
  }
};
