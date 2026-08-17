import { PortfolioData, TemplateId, ColorSchemeId } from "../../types";
import { colorSchemes } from "../../utils/themeHelpers";
import {
  Palette,
  Terminal,
  Layout,
  Layers,
  Sparkles,
  Smartphone,
  Eye,
  Check,
  Moon,
  Sun,
  Type,
  Maximize,
} from "lucide-react";

interface ThemeCustomizerProps {
  data: PortfolioData;
  onChange: (updated: PortfolioData) => void;
}

const TEMPLATES: { id: TemplateId; name: string; desc: string; icon: any; tag: string }[] = [
  {
    id: "terminal",
    name: "Terminal CLI",
    desc: "Interactive command prompt, monospace aesthetics, hacker theme",
    icon: Terminal,
    tag: "Interactive",
  },
  {
    id: "minimalist",
    name: "Swiss Minimalist",
    desc: "Clean bento grid, high contrast typography, recruiter-focused",
    icon: Layout,
    tag: "Executive",
  },
  {
    id: "neobrutalist",
    name: "Neo-Brutalist",
    desc: "Hard drop shadows, bold outlines, playful retro dev energy",
    icon: Layers,
    tag: "Indie Hacker",
  },
  {
    id: "glassmorphic",
    name: "Glassmorphic",
    desc: "Frosted glass cards, glowing ambient orbs, modern Silicon Valley",
    icon: Sparkles,
    tag: "Modern Pro",
  },
  {
    id: "devlink",
    name: "DevLinkTree",
    desc: "Mobile-first compact profile card with rich expandable project sheets",
    icon: Smartphone,
    tag: "Compact",
  },
];

export default function ThemeCustomizer({ data, onChange }: ThemeCustomizerProps) {
  const { theme } = data;

  const updateTheme = (field: keyof typeof theme, value: any) => {
    onChange({
      ...data,
      theme: {
        ...theme,
        [field]: value,
      },
    });
  };

  const updateVisibility = (section: keyof typeof theme.sectionVisibility, val: boolean) => {
    onChange({
      ...data,
      theme: {
        ...theme,
        sectionVisibility: {
          ...theme.sectionVisibility,
          [section]: val,
        },
      },
    });
  };

  return (
    <div className="space-y-6">
      {/* Template Selection */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block">
            Portfolio Template ({TEMPLATES.length} Archetypes)
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {TEMPLATES.map((tpl) => {
            const Icon = tpl.icon;
            const isSelected = theme.templateId === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => updateTheme("templateId", tpl.id)}
                className={`p-3.5 rounded-lg border text-left transition-all cursor-pointer flex flex-col justify-between space-y-2 relative ${
                  isSelected
                    ? "bg-blue-600/10 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.15)]"
                    : "bg-slate-800/30 border-slate-700 hover:border-slate-500"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon className={`w-4 h-4 ${isSelected ? "text-blue-400" : "text-slate-400"}`} />
                    <span className="text-xs font-semibold text-slate-100">{tpl.name}</span>
                  </div>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">
                    {tpl.tag}
                  </span>
                </div>

                <p className="text-[11px] text-slate-400 leading-snug">{tpl.desc}</p>

                {isSelected && (
                  <div className="absolute top-2.5 right-2.5 w-4 h-4 rounded-full bg-blue-500 text-white flex items-center justify-center">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Color Accent Scheme */}
      <div className="space-y-3 pt-3 border-t border-slate-800">
        <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block">
          Color Accent Theme
        </label>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {Object.entries(colorSchemes).map(([id, scheme]) => {
            const isSelected = theme.colorScheme === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => updateTheme("colorScheme", id as ColorSchemeId)}
                className={`p-2 rounded border text-left flex items-center gap-2 transition-all cursor-pointer ${
                  isSelected
                    ? "bg-slate-800 border-blue-500 text-white"
                    : "bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-500"
                }`}
              >
                <span
                  className="w-3.5 h-3.5 rounded-full shrink-0 shadow-xs"
                  style={{ backgroundColor: scheme.hex }}
                />
                <span className="text-xs font-medium truncate">{scheme.name.split(" ")[1] || scheme.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mode & Typography Controls */}
      <div className="space-y-3 pt-3 border-t border-slate-800">
        <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block">
          Visual Atmosphere & Typography
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-slate-400 mb-1.5">
              Theme Mode
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => updateTheme("darkMode", true)}
                className={`p-2 rounded border text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                  theme.darkMode
                    ? "bg-slate-800 border-blue-500 text-white"
                    : "bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-600"
                }`}
              >
                <Moon className="w-3.5 h-3.5 text-blue-400" />
                Dark
              </button>
              <button
                type="button"
                onClick={() => updateTheme("darkMode", false)}
                className={`p-2 rounded border text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                  !theme.darkMode
                    ? "bg-slate-800 border-blue-500 text-white"
                    : "bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-600"
                }`}
              >
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                Light
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1.5">
              Font Family
            </label>
            <select
              value={theme.fontFamily || "mono"}
              onChange={(e) => updateTheme("fontFamily", e.target.value)}
              className="w-full p-2 rounded bg-slate-900 border border-slate-700 text-xs text-white outline-none focus:border-blue-500 font-mono cursor-pointer"
            >
              <option value="mono">Fira / JetBrains Mono (Code/Terminal)</option>
              <option value="sans">Inter / Modern Clean Sans</option>
              <option value="grotesk">Space Grotesk (Indie Bold)</option>
              <option value="serif">Playfair Display / Editorial</option>
            </select>
          </div>
        </div>
      </div>

      {/* Section Visibility Controls */}
      <div className="space-y-3 pt-3 border-t border-slate-800">
        <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block">
          Section Visibility & Layout Sections
        </label>

        <div className="grid grid-cols-2 gap-2 text-xs">
          {[
            { id: "hero", label: "Hero & Bio Card" },
            { id: "skills", label: "Skills Matrix" },
            { id: "projects", label: "Featured Projects" },
            { id: "experience", label: "Career Timeline" },
          ].map((sec) => {
            const isVisible = (theme.sectionVisibility as any)[sec.id] !== false;
            return (
              <label
                key={sec.id}
                className="flex items-center gap-2 p-2 rounded bg-slate-900 border border-slate-700 cursor-pointer text-slate-300 hover:border-slate-500 transition-colors"
              >
                <input
                  type="checkbox"
                  checked={isVisible}
                  onChange={(e) => updateVisibility(sec.id as any, e.target.checked)}
                  className="rounded bg-slate-800 border-slate-700 text-blue-500"
                />
                <span className="text-xs">{sec.label}</span>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
}
