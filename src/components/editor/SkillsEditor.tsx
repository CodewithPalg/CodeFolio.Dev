import { useState, FormEvent } from "react";
import { PortfolioData, SkillItem, SkillCategory, SkillLevel } from "../../types";
import { Plus, Trash2, Star, Check, Sparkles, Layers, Tag } from "lucide-react";

interface SkillsEditorProps {
  data: PortfolioData;
  onChange: (updated: PortfolioData) => void;
}

const CATEGORIES: SkillCategory[] = [
  "Frontend",
  "Backend",
  "Cloud & DevOps",
  "AI & ML",
  "Databases",
  "Tools & Testing",
];

const SKILL_LEVELS: SkillLevel[] = ["Beginner", "Intermediate", "Advanced", "Expert"];

const POPULAR_PRESETS = [
  { name: "TypeScript", category: "Frontend" as SkillCategory },
  { name: "React 19", category: "Frontend" as SkillCategory },
  { name: "Next.js", category: "Frontend" as SkillCategory },
  { name: "Tailwind CSS", category: "Frontend" as SkillCategory },
  { name: "Node.js", category: "Backend" as SkillCategory },
  { name: "Go (Golang)", category: "Backend" as SkillCategory },
  { name: "Python", category: "AI & ML" as SkillCategory },
  { name: "Gemini 3.7", category: "AI & ML" as SkillCategory },
  { name: "PyTorch", category: "AI & ML" as SkillCategory },
  { name: "PostgreSQL", category: "Databases" as SkillCategory },
  { name: "Redis", category: "Databases" as SkillCategory },
  { name: "Docker", category: "Cloud & DevOps" as SkillCategory },
  { name: "Kubernetes", category: "Cloud & DevOps" as SkillCategory },
  { name: "AWS", category: "Cloud & DevOps" as SkillCategory },
  { name: "GraphQL", category: "Backend" as SkillCategory },
  { name: "Rust", category: "Tools & Testing" as SkillCategory },
  { name: "Playwright", category: "Tools & Testing" as SkillCategory },
];

export default function SkillsEditor({ data, onChange }: SkillsEditorProps) {
  const { skills } = data;

  const [newSkillName, setNewSkillName] = useState("");
  const [newSkillCategory, setNewSkillCategory] = useState<SkillCategory>("Frontend");
  const [newSkillLevel, setNewSkillLevel] = useState<SkillLevel>("Advanced");
  const [newSkillFeatured, setNewSkillFeatured] = useState(true);

  const addSkill = (name: string, category: SkillCategory, level: SkillLevel = "Advanced", featured = false) => {
    if (!name.trim()) return;
    if (skills.some((s) => s.name.toLowerCase() === name.trim().toLowerCase())) return;

    const newSkill: SkillItem = {
      id: `skill-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: name.trim(),
      category,
      level,
      featured,
    };

    onChange({
      ...data,
      skills: [...skills, newSkill],
    });
  };

  const handleManualAdd = (e: FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;
    addSkill(newSkillName, newSkillCategory, newSkillLevel, newSkillFeatured);
    setNewSkillName("");
  };

  const removeSkill = (id: string) => {
    onChange({
      ...data,
      skills: skills.filter((s) => s.id !== id),
    });
  };

  const toggleFeatured = (id: string) => {
    onChange({
      ...data,
      skills: skills.map((s) => (s.id === id ? { ...s, featured: !s.featured } : s)),
    });
  };

  const updateSkillLevel = (id: string, level: SkillLevel) => {
    onChange({
      ...data,
      skills: skills.map((s) => (s.id === id ? { ...s, level } : s)),
    });
  };

  return (
    <div className="space-y-6">
      {/* Add Custom Skill Form */}
      <form onSubmit={handleManualAdd} className="p-4 rounded-lg bg-slate-800/40 border border-slate-700 space-y-3">
        <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block">
          Add Custom Technology or Skill
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <input
            type="text"
            value={newSkillName}
            onChange={(e) => setNewSkillName(e.target.value)}
            placeholder="Skill name (e.g. WebAssembly)"
            className="sm:col-span-1 bg-slate-900 border border-slate-700 rounded p-2 text-xs text-white focus:border-blue-500 outline-none"
          />

          <select
            value={newSkillCategory}
            onChange={(e) => setNewSkillCategory(e.target.value as SkillCategory)}
            className="bg-slate-900 border border-slate-700 rounded p-2 text-xs text-slate-300 focus:border-blue-500 outline-none cursor-pointer"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={newSkillLevel}
            onChange={(e) => setNewSkillLevel(e.target.value as SkillLevel)}
            className="bg-slate-900 border border-slate-700 rounded p-2 text-xs text-slate-300 focus:border-blue-500 outline-none cursor-pointer"
          >
            {SKILL_LEVELS.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center justify-between pt-1">
          <label className="flex items-center gap-2 text-xs text-slate-400 cursor-pointer">
            <input
              type="checkbox"
              checked={newSkillFeatured}
              onChange={(e) => setNewSkillFeatured(e.target.checked)}
              className="rounded bg-slate-800 border-slate-700 text-blue-500 focus:ring-0"
            />
            <span>Highlight as Core Skill</span>
          </label>

          <button
            type="submit"
            disabled={!newSkillName.trim()}
            className="px-3 py-1.5 rounded bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-medium text-xs flex items-center gap-1 transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Skill
          </button>
        </div>
      </form>

      {/* Quick Add Presets */}
      <div className="space-y-2">
        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono">
          Quick-Add Tech Stacks:
        </div>
        <div className="flex flex-wrap gap-1.5">
          {POPULAR_PRESETS.map((preset) => {
            const isAdded = skills.some((s) => s.name.toLowerCase() === preset.name.toLowerCase());
            return (
              <button
                key={preset.name}
                type="button"
                onClick={() => addSkill(preset.name, preset.category, "Advanced", true)}
                disabled={isAdded}
                className={`px-2.5 py-1 rounded text-[11px] font-mono flex items-center gap-1 transition-all ${
                  isAdded
                    ? "bg-slate-900/40 text-slate-600 border border-slate-800 cursor-default"
                    : "bg-slate-900 border border-slate-700 text-slate-300 hover:border-blue-500 hover:text-blue-300 cursor-pointer"
                }`}
              >
                {isAdded ? <Check className="w-3 h-3 text-slate-600" /> : <Plus className="w-3 h-3" />}
                {preset.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Current Skills Grouped by Category */}
      <div className="space-y-4 pt-2 border-t border-slate-800">
        <div className="flex items-center justify-between">
          <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block">
            Active Skills ({skills.length})
          </label>
          <span className="text-[10px] text-slate-500 font-mono">
            ⭐ {skills.filter((s) => s.featured).length} Core
          </span>
        </div>

        {CATEGORIES.map((category) => {
          const categorySkills = skills.filter((s) => s.category === category);
          if (categorySkills.length === 0) return null;

          return (
            <div key={category} className="space-y-2">
              <div className="text-xs font-semibold text-blue-400">
                {category} ({categorySkills.length})
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {categorySkills.map((skill) => (
                  <div
                    key={skill.id}
                    className="p-2.5 rounded bg-slate-800/30 border border-slate-700 flex items-center justify-between gap-2 group hover:border-slate-500 transition-colors"
                  >
                    <div className="flex items-center gap-2 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => toggleFeatured(skill.id)}
                        className={`p-1 rounded transition-colors cursor-pointer ${
                          skill.featured ? "text-amber-400" : "text-slate-600 hover:text-slate-400"
                        }`}
                        title={skill.featured ? "Featured skill" : "Mark as featured"}
                      >
                        <Star className="w-3.5 h-3.5 fill-current" />
                      </button>
                      <span className="text-xs font-medium text-slate-200 truncate">{skill.name}</span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        value={skill.level}
                        onChange={(e) => updateSkillLevel(skill.id, e.target.value as SkillLevel)}
                        className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-[10px] text-slate-300 font-mono outline-none focus:border-blue-500"
                      >
                        {SKILL_LEVELS.map((lvl) => (
                          <option key={lvl} value={lvl}>
                            {lvl}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={() => removeSkill(skill.id)}
                        className="p-1 text-slate-500 hover:text-rose-400 transition-colors cursor-pointer"
                        title="Remove skill"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
