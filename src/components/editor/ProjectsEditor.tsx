import { useState } from "react";
import { PortfolioData, ProjectItem } from "../../types";
import {
  Plus,
  Trash2,
  Star,
  ExternalLink,
  Github,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Loader2,
  Tag,
  Check,
  Zap,
} from "lucide-react";

interface ProjectsEditorProps {
  data: PortfolioData;
  onChange: (updated: PortfolioData) => void;
}

export default function ProjectsEditor({ data, onChange }: ProjectsEditorProps) {
  const { projects } = data;
  const [editingId, setEditingId] = useState<string | null>(projects[0]?.id || null);
  const [aiEnhancingId, setAiEnhancingId] = useState<string | null>(null);
  const [newTagInputs, setNewTagInputs] = useState<Record<string, string>>({});
  const [newMetricInputs, setNewMetricInputs] = useState<Record<string, string>>({});

  const addProject = () => {
    const newProj: ProjectItem = {
      id: `proj-${Date.now()}`,
      title: "New Project",
      tagline: "Brief 1-sentence description",
      description: "Detailed breakdown of the architecture, engineering challenges solved, and business impact.",
      techStack: ["TypeScript", "React", "Node.js"],
      featured: true,
      metrics: ["⚡ Production Deployed", "⭐ Open Source"],
    };

    onChange({
      ...data,
      projects: [newProj, ...projects],
    });
    setEditingId(newProj.id);
  };

  const updateProject = (id: string, field: keyof ProjectItem, value: any) => {
    onChange({
      ...data,
      projects: projects.map((p) => (p.id === id ? { ...p, [field]: value } : p)),
    });
  };

  const removeProject = (id: string) => {
    onChange({
      ...data,
      projects: projects.filter((p) => p.id !== id),
    });
  };

  const handleAddTag = (projectId: string) => {
    const input = (newTagInputs[projectId] || "").trim();
    if (!input) return;

    const currentProject = projects.find((p) => p.id === projectId);
    if (!currentProject) return;

    if (!currentProject.techStack.includes(input)) {
      updateProject(projectId, "techStack", [...currentProject.techStack, input]);
    }
    setNewTagInputs((prev) => ({ ...prev, [projectId]: "" }));
  };

  const handleRemoveTag = (projectId: string, tagToRemove: string) => {
    const currentProject = projects.find((p) => p.id === projectId);
    if (!currentProject) return;
    updateProject(
      projectId,
      "techStack",
      currentProject.techStack.filter((t) => t !== tagToRemove)
    );
  };

  const handleAddMetric = (projectId: string) => {
    const input = (newMetricInputs[projectId] || "").trim();
    if (!input) return;

    const currentProject = projects.find((p) => p.id === projectId);
    if (!currentProject) return;

    const metrics = currentProject.metrics || [];
    updateProject(projectId, "metrics", [...metrics, input]);
    setNewMetricInputs((prev) => ({ ...prev, [projectId]: "" }));
  };

  const handleRemoveMetric = (projectId: string, index: number) => {
    const currentProject = projects.find((p) => p.id === projectId);
    if (!currentProject || !currentProject.metrics) return;
    updateProject(
      projectId,
      "metrics",
      currentProject.metrics.filter((_, idx) => idx !== index)
    );
  };

  // AI Project Enhancer Trigger
  const enhanceProjectWithAI = async (project: ProjectItem) => {
    setAiEnhancingId(project.id);
    try {
      const res = await fetch("/api/gemini/enhance-project", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: project.title,
          rawDescription: project.description,
          techStack: project.techStack,
          githubUrl: project.githubUrl,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to enhance project with AI");
      }

      const result = await res.json();
      if (result.tagline && result.detailedDescription) {
        const combinedTags = Array.from(
          new Set([...project.techStack, ...(result.suggestedTags || [])])
        );

        onChange({
          ...data,
          projects: projects.map((p) =>
            p.id === project.id
              ? {
                  ...p,
                  tagline: result.tagline,
                  description: result.detailedDescription,
                  metrics: result.impactBullets || p.metrics,
                  techStack: combinedTags,
                }
              : p
          ),
        });
      }
    } catch (err) {
      console.error(err);
      alert("AI Enhancement failed. Please check Gemini API key configuration.");
    } finally {
      setAiEnhancingId(null);
    }
  };

  return (
    <div className="space-y-4">
      {/* Top Action Header */}
      <div className="flex items-center justify-between">
        <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block">
          Active Projects ({projects.length})
        </label>
        <button
          onClick={addProject}
          className="px-3 py-1.5 rounded bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Add Project
        </button>
      </div>

      {/* Projects List Accordion */}
      <div className="space-y-2.5">
        {projects.map((project) => {
          const isEditing = editingId === project.id;
          const isEnhancing = aiEnhancingId === project.id;

          return (
            <div
              key={project.id}
              className="rounded-lg bg-slate-800/30 border border-slate-700 overflow-hidden transition-all hover:border-slate-600"
            >
              {/* Accordion Row Header */}
              <div
                onClick={() => setEditingId(isEditing ? null : project.id)}
                className="p-3 flex items-center justify-between gap-3 cursor-pointer hover:bg-slate-800/50 transition-colors"
              >
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      updateProject(project.id, "featured", !project.featured);
                    }}
                    className={`p-1 rounded cursor-pointer ${
                      project.featured ? "text-amber-400" : "text-slate-600 hover:text-slate-400"
                    }`}
                    title="Toggle featured"
                  >
                    <Star className="w-4 h-4 fill-current" />
                  </button>

                  <div className="space-y-0.5 overflow-hidden">
                    <div className="text-xs font-semibold text-slate-100 flex items-center gap-2 truncate">
                      {project.title || "Untitled Project"}
                      {project.stars !== undefined && project.stars > 0 && (
                        <span className="text-[10px] text-amber-400 font-mono">
                          ★ {project.stars}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 truncate">
                      {project.tagline || project.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div className="text-slate-500">
                    {isEditing ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </div>
              </div>

              {/* Editing Form */}
              {isEditing && (
                <div className="p-4 border-t border-slate-700/80 space-y-4 bg-slate-900/60">
                  {/* AI Quick Polish Button */}
                  <div className="flex items-center justify-between p-3 rounded-lg bg-blue-900/10 border border-blue-500/20">
                    <div className="space-y-0.5">
                      <div className="text-xs font-semibold text-blue-300 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                        AI STAR Impact Bullet Enhancer
                      </div>
                      <p className="text-[11px] text-slate-400">
                        Turn raw notes into recruiter-ready elevator pitches & quantifiable metrics.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => enhanceProjectWithAI(project)}
                      disabled={isEnhancing}
                      className="px-3 py-1.5 rounded bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-medium text-xs flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                    >
                      {isEnhancing ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Zap className="w-3.5 h-3.5" />
                      )}
                      {isEnhancing ? "Enhancing..." : "Enhance with AI"}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-slate-400 mb-1.5">
                        Project Name *
                      </label>
                      <input
                        type="text"
                        value={project.title}
                        onChange={(e) => updateProject(project.id, "title", e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm text-white focus:border-blue-500 outline-none"
                        placeholder="e.g. PulseFlow"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-slate-400 mb-1.5">
                        GitHub Star Count
                      </label>
                      <input
                        type="number"
                        value={project.stars || 0}
                        onChange={(e) =>
                          updateProject(project.id, "stars", parseInt(e.target.value, 10) || 0)
                        }
                        className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm text-white font-mono focus:border-blue-500 outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-slate-400 mb-1.5">
                      Elevator Tagline (1 crisp sentence)
                    </label>
                    <input
                      type="text"
                      value={project.tagline}
                      onChange={(e) => updateProject(project.id, "tagline", e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm text-white focus:border-blue-500 outline-none"
                      placeholder="e.g. Fault-tolerant distributed key-value store in Go."
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-slate-400 mb-1.5">
                      Architectural Overview
                    </label>
                    <textarea
                      rows={3}
                      value={project.description}
                      onChange={(e) => updateProject(project.id, "description", e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm text-white resize-none leading-relaxed focus:border-blue-500 outline-none"
                      placeholder="Describe the architectural patterns, database schemas, or performance optimizations..."
                    />
                  </div>

                  {/* Links */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-slate-400 mb-1.5">
                        GitHub Repository Link
                      </label>
                      <input
                        type="url"
                        value={project.githubUrl || ""}
                        onChange={(e) => updateProject(project.id, "githubUrl", e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-xs text-white focus:border-blue-500 outline-none"
                        placeholder="https://github.com/user/repo"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-slate-400 mb-1.5">
                        Live Demo / Production URL
                      </label>
                      <input
                        type="url"
                        value={project.liveUrl || ""}
                        onChange={(e) => updateProject(project.id, "liveUrl", e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-xs text-white focus:border-blue-500 outline-none"
                        placeholder="https://demo.example.com"
                      />
                    </div>
                  </div>

                  {/* Quantifiable Impact Metrics */}
                  <div className="space-y-2">
                    <label className="block text-xs text-slate-400">
                      Quantifiable Impact Bullets (STAR Format)
                    </label>
                    <div className="space-y-1.5">
                      {(project.metrics || []).map((m, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between gap-2 p-2 bg-slate-900 border border-slate-700 rounded text-xs text-slate-200 font-mono"
                        >
                          <span className="truncate">› {m}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveMetric(project.id, idx)}
                            className="text-slate-500 hover:text-rose-400 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}

                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={newMetricInputs[project.id] || ""}
                          onChange={(e) =>
                            setNewMetricInputs((prev) => ({
                              ...prev,
                              [project.id]: e.target.value,
                            }))
                          }
                          onKeyDown={(e) => e.key === "Enter" && handleAddMetric(project.id)}
                          placeholder="e.g. ⚡ 40% latency reduction via WebSockets"
                          className="flex-1 bg-slate-900 border border-slate-700 rounded p-2 text-xs text-white focus:border-blue-500 outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => handleAddMetric(project.id)}
                          className="px-3 py-2 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium cursor-pointer"
                        >
                          Add
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Tech Stack Tags */}
                  <div className="space-y-2">
                    <label className="block text-xs text-slate-400">
                      Technology Tags
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300 text-[10px] font-mono flex items-center gap-1.5"
                        >
                          {tech}
                          <button
                            type="button"
                            onClick={() => handleRemoveTag(project.id, tech)}
                            className="text-slate-500 hover:text-rose-400 cursor-pointer"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newTagInputs[project.id] || ""}
                        onChange={(e) =>
                          setNewTagInputs((prev) => ({
                            ...prev,
                            [project.id]: e.target.value,
                          }))
                        }
                        onKeyDown={(e) => e.key === "Enter" && handleAddTag(project.id)}
                        placeholder="Add tag (e.g. Kafka, WebAssembly)"
                        className="flex-1 bg-slate-900 border border-slate-700 rounded p-2 text-xs text-white focus:border-blue-500 outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => handleAddTag(project.id)}
                        className="px-3 py-2 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium cursor-pointer"
                      >
                        Add Tag
                      </button>
                    </div>
                  </div>

                  {/* Delete button */}
                  <div className="pt-3 border-t border-slate-800 flex items-center justify-end">
                    <button
                      type="button"
                      onClick={() => removeProject(project.id)}
                      className="text-rose-400 hover:text-rose-300 text-xs flex items-center gap-1 cursor-pointer font-medium"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete Project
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
