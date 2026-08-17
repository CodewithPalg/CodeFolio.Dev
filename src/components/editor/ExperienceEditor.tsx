import { useState } from "react";
import { PortfolioData, ExperienceItem } from "../../types";
import { Plus, Trash2, ChevronDown, ChevronUp, Briefcase } from "lucide-react";

interface ExperienceEditorProps {
  data: PortfolioData;
  onChange: (updated: PortfolioData) => void;
}

export default function ExperienceEditor({ data, onChange }: ExperienceEditorProps) {
  const { experiences } = data;
  const [editingId, setEditingId] = useState<string | null>(experiences[0]?.id || null);
  const [newBulletInputs, setNewBulletInputs] = useState<Record<string, string>>({});

  const addExperience = () => {
    const newExp: ExperienceItem = {
      id: `exp-${Date.now()}`,
      role: "Software Engineer",
      company: "Company Name",
      location: "San Francisco, CA",
      startDate: "2024",
      endDate: "Present",
      current: true,
      achievements: [
        "Engineered scalable full-stack features driving user engagement.",
        "Collaborated with cross-functional teams to ship clean TypeScript code.",
      ],
      techStack: ["TypeScript", "React", "Node.js"],
    };

    onChange({
      ...data,
      experiences: [newExp, ...experiences],
    });
    setEditingId(newExp.id);
  };

  const updateExp = (id: string, field: keyof ExperienceItem, value: any) => {
    onChange({
      ...data,
      experiences: experiences.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
    });
  };

  const removeExp = (id: string) => {
    onChange({
      ...data,
      experiences: experiences.filter((e) => e.id !== id),
    });
  };

  const addBullet = (expId: string) => {
    const input = (newBulletInputs[expId] || "").trim();
    if (!input) return;

    const current = experiences.find((e) => e.id === expId);
    if (!current) return;

    updateExp(expId, "achievements", [...current.achievements, input]);
    setNewBulletInputs((prev) => ({ ...prev, [expId]: "" }));
  };

  const removeBullet = (expId: string, idx: number) => {
    const current = experiences.find((e) => e.id === expId);
    if (!current) return;

    updateExp(
      expId,
      "achievements",
      current.achievements.filter((_, i) => i !== idx)
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block">
          Work History & Roles ({experiences.length})
        </label>
        <button
          onClick={addExperience}
          className="px-3 py-1.5 rounded bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Role
        </button>
      </div>

      <div className="space-y-2.5">
        {experiences.map((exp) => {
          const isEditing = editingId === exp.id;
          return (
            <div
              key={exp.id}
              className="rounded-lg bg-slate-800/30 border border-slate-700 overflow-hidden transition-all hover:border-slate-600"
            >
              <div
                onClick={() => setEditingId(isEditing ? null : exp.id)}
                className="p-3 flex items-center justify-between gap-3 cursor-pointer hover:bg-slate-800/50 transition-colors"
              >
                <div className="space-y-0.5">
                  <div className="text-xs font-semibold text-slate-100 flex items-center gap-2">
                    {exp.role || "Role"} <span className="text-blue-400">@{exp.company}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 font-mono">
                    {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                  </p>
                </div>

                <div className="text-slate-500">
                  {isEditing ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </div>
              </div>

              {isEditing && (
                <div className="p-4 border-t border-slate-700/80 space-y-4 bg-slate-900/60">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-slate-400 mb-1.5">
                        Job Title / Role *
                      </label>
                      <input
                        type="text"
                        value={exp.role}
                        onChange={(e) => updateExp(exp.id, "role", e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm text-white focus:border-blue-500 outline-none"
                        placeholder="Senior Full Stack Engineer"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-slate-400 mb-1.5">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        value={exp.company}
                        onChange={(e) => updateExp(exp.id, "company", e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm text-white focus:border-blue-500 outline-none"
                        placeholder="Stripe, Google, Startup"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs text-slate-400 mb-1.5">
                        Start Date
                      </label>
                      <input
                        type="text"
                        value={exp.startDate}
                        onChange={(e) => updateExp(exp.id, "startDate", e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-xs text-white font-mono focus:border-blue-500 outline-none"
                        placeholder="2023"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-slate-400 mb-1.5">
                        End Date
                      </label>
                      <input
                        type="text"
                        disabled={exp.current}
                        value={exp.current ? "Present" : exp.endDate}
                        onChange={(e) => updateExp(exp.id, "endDate", e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-xs text-white font-mono focus:border-blue-500 outline-none disabled:opacity-50"
                        placeholder="Present"
                      />
                    </div>

                    <div className="flex items-center pt-5">
                      <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={exp.current}
                          onChange={(e) => updateExp(exp.id, "current", e.target.checked)}
                          className="rounded bg-slate-800 border-slate-700 text-blue-500"
                        />
                        <span>Current Role</span>
                      </label>
                    </div>
                  </div>

                  {/* Bullet achievements */}
                  <div className="space-y-2">
                    <label className="block text-xs text-slate-400">
                      Key Engineering Achievements & Impact
                    </label>

                    <div className="space-y-1.5">
                      {exp.achievements.map((ach, aIdx) => (
                        <div
                          key={aIdx}
                          className="flex items-center justify-between gap-2 p-2 bg-slate-900 border border-slate-700 rounded text-xs text-slate-200"
                        >
                          <span className="truncate">• {ach}</span>
                          <button
                            type="button"
                            onClick={() => removeBullet(exp.id, aIdx)}
                            className="text-slate-500 hover:text-rose-400 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}

                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={newBulletInputs[exp.id] || ""}
                          onChange={(e) =>
                            setNewBulletInputs((prev) => ({ ...prev, [exp.id]: e.target.value }))
                          }
                          onKeyDown={(e) => e.key === "Enter" && addBullet(exp.id)}
                          placeholder="e.g. Architected core ingestion pipeline scaling to 10M+ daily events..."
                          className="flex-1 bg-slate-900 border border-slate-700 rounded p-2 text-xs text-white focus:border-blue-500 outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => addBullet(exp.id)}
                          className="px-3 py-2 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium cursor-pointer"
                        >
                          Add
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-800 flex items-center justify-end">
                    <button
                      type="button"
                      onClick={() => removeExp(exp.id)}
                      className="text-rose-400 hover:text-rose-300 text-xs flex items-center gap-1 cursor-pointer font-medium"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Remove Role
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
