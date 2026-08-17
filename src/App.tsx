import { useState, useEffect } from "react";
import { PortfolioData, TemplateId, ProjectItem } from "./types";
import {
  PRESET_FULLSTACK,
  PRESET_AI_ENGINEER,
  PRESET_CREATIVE_DEV,
  PRESET_TECH_LEAD,
  PRESET_INDIE_HACKER,
} from "./data/presets";

// Templates
import TerminalTemplate from "./components/templates/TerminalTemplate";
import MinimalistTemplate from "./components/templates/MinimalistTemplate";
import NeoBrutalistTemplate from "./components/templates/NeoBrutalistTemplate";
import GlassmorphicTemplate from "./components/templates/GlassmorphicTemplate";
import DevLinkTreeTemplate from "./components/templates/DevLinkTreeTemplate";

// Editor Panels
import ProfileEditor from "./components/editor/ProfileEditor";
import SkillsEditor from "./components/editor/SkillsEditor";
import ProjectsEditor from "./components/editor/ProjectsEditor";
import ExperienceEditor from "./components/editor/ExperienceEditor";
import ThemeCustomizer from "./components/editor/ThemeCustomizer";
import GitHubImporter from "./components/editor/GitHubImporter";

// Modals
import AIAssistantModal from "./components/modals/AIAssistantModal";
import ExportPublishModal from "./components/modals/ExportPublishModal";

// Icons
import {
  Code,
  User,
  Layers,
  FolderGit2,
  Briefcase,
  Palette,
  Sparkles,
  Share2,
  Laptop,
  Tablet,
  Smartphone,
  Maximize2,
  Minimize2,
  Github,
  Check,
  RefreshCw,
  ExternalLink,
  ChevronRight,
  Eye,
  Sliders,
  Terminal,
  Zap,
} from "lucide-react";

const PERSONAS = [
  { id: "fullstack", name: "Full Stack & Cloud", data: PRESET_FULLSTACK },
  { id: "ai", name: "AI & ML Engineer", data: PRESET_AI_ENGINEER },
  { id: "creative", name: "UI & Design Systems", data: PRESET_CREATIVE_DEV },
  { id: "lead", name: "Tech Lead & Architect", data: PRESET_TECH_LEAD },
  { id: "indie", name: "Indie Hacker / Solo Dev", data: PRESET_INDIE_HACKER },
];

type EditorTab = "profile" | "skills" | "projects" | "experience" | "theme";
type ViewportMode = "desktop" | "tablet" | "mobile";
type LayoutMode = "split" | "preview" | "editor";

const STORAGE_KEY = "codefolio_cms_data_v1";

export default function App() {
  // Load initial data from localStorage if available, or fallback to preset
  const [data, setData] = useState<PortfolioData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error(e);
    }
    return PRESET_FULLSTACK;
  });

  // Editor states
  const [activeTab, setActiveTab] = useState<EditorTab>("profile");
  const [viewport, setViewport] = useState<ViewportMode>("desktop");
  const [layoutMode, setLayoutMode] = useState<LayoutMode>("split");
  const [selectedPersona, setSelectedPersona] = useState("fullstack");

  // Modals
  const [showAIModal, setShowAIModal] = useState(false);
  const [aiModalTab, setAiModalTab] = useState<"bio" | "audit">("bio");
  const [showGitHubModal, setShowGitHubModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);

  // Auto-save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.error(e);
    }
  }, [data]);

  // Load Persona Preset
  const handleSelectPersona = (personaId: string) => {
    const p = PERSONAS.find((item) => item.id === personaId);
    if (p) {
      setSelectedPersona(personaId);
      setData(p.data);
    }
  };

  // Import GitHub Projects
  const handleImportGitHubProjects = (newProjects: ProjectItem[]) => {
    setData((prev) => ({
      ...prev,
      projects: [...newProjects, ...prev.projects],
    }));
  };

  // Sync GitHub User Profile
  const handleSyncGitHubProfile = (ghUser: any) => {
    setData((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        name: ghUser.name || prev.personal.name,
        username: ghUser.login || prev.personal.username,
        avatarUrl: ghUser.avatar_url || prev.personal.avatarUrl,
        bio: ghUser.bio || prev.personal.bio,
        location: ghUser.location || prev.personal.location,
      },
      socials: {
        ...prev.socials,
        github: ghUser.html_url || prev.socials.github,
      },
    }));
  };

  // Apply AI Bio
  const handleApplyAIBio = (tagline: string, bio: string) => {
    setData((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        tagline: tagline || prev.personal.tagline,
        bio: bio || prev.personal.bio,
      },
    }));
  };

  // Render the selected template
  const renderTemplate = () => {
    switch (data.theme.templateId) {
      case "terminal":
        return <TerminalTemplate data={data} />;
      case "minimalist":
        return <MinimalistTemplate data={data} />;
      case "neobrutalist":
        return <NeoBrutalistTemplate data={data} />;
      case "glassmorphic":
        return <GlassmorphicTemplate data={data} />;
      case "devlink":
        return <DevLinkTreeTemplate data={data} />;
      default:
        return <TerminalTemplate data={data} />;
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-[#0B0E14] text-slate-300 overflow-hidden font-sans select-none">
      {/* Top Application Header - Professional Polish Theme */}
      <header className="h-14 border-b border-slate-800 flex items-center justify-between px-4 sm:px-6 bg-[#0B0E14] shrink-0 z-30">
        {/* Brand & Persona Picker */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white text-base shadow-sm">
              <Code className="w-4 h-4 text-white" />
            </div>
            <div className="flex items-baseline">
              <h1 className="text-base sm:text-lg font-semibold text-slate-100 tracking-tight">
                CodeFolio
              </h1>
              <span className="text-slate-500 font-medium text-[10px] sm:text-xs uppercase ml-2 tracking-widest hidden sm:inline">
                Builder v1.4
              </span>
            </div>
          </div>

          <div className="h-4 w-px bg-slate-800 mx-1 hidden sm:block" />

          {/* Persona Presets Dropdown */}
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold hidden md:inline">
              Preset:
            </span>
            <select
              value={selectedPersona}
              onChange={(e) => handleSelectPersona(e.target.value)}
              className="bg-slate-900 border border-slate-700 hover:border-slate-600 text-slate-200 text-xs rounded-md px-2.5 py-1.5 outline-none font-medium cursor-pointer transition-colors focus:border-blue-500"
            >
              {PERSONAS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Center: Template Switcher & Viewport Toggles (Split/Preview Mode) */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Quick Template Picker */}
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg p-0.5 text-xs font-medium">
            {[
              { id: "terminal", label: "Terminal" },
              { id: "minimalist", label: "Minimalist" },
              { id: "neobrutalist", label: "Brutalist" },
              { id: "glassmorphic", label: "Glass" },
              { id: "devlink", label: "DevLink" },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() =>
                  setData((prev) => ({
                    ...prev,
                    theme: { ...prev.theme, templateId: t.id as TemplateId },
                  }))
                }
                className={`px-3 py-1 rounded-md transition-all cursor-pointer ${
                  data.theme.templateId === t.id
                    ? "bg-blue-600 text-white font-medium shadow-sm"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Viewport Width Frame Switcher */}
          {layoutMode !== "editor" && (
            <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg p-0.5">
              <button
                onClick={() => setViewport("desktop")}
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  viewport === "desktop" ? "bg-slate-800 text-white" : "text-slate-500 hover:text-slate-300"
                }`}
                title="Desktop View"
              >
                <Laptop className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setViewport("tablet")}
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  viewport === "tablet" ? "bg-slate-800 text-white" : "text-slate-500 hover:text-slate-300"
                }`}
                title="Tablet View (768px)"
              >
                <Tablet className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setViewport("mobile")}
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  viewport === "mobile" ? "bg-slate-800 text-white" : "text-slate-500 hover:text-slate-300"
                }`}
                title="Mobile View (390px)"
              >
                <Smartphone className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Right Actions: Live Preview Pill, AI Assistant & Publish */}
        <div className="flex items-center gap-3">
          {/* Live Preview Mode Badge */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-slate-800/80 border border-slate-700/60 rounded-full text-xs text-slate-300">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span>Live Preview</span>
          </div>

          {/* GitHub 1-click import */}
          <button
            onClick={() => setShowGitHubModal(true)}
            className="px-2.5 py-1.5 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Import repositories directly from GitHub"
          >
            <Github className="w-3.5 h-3.5 text-slate-400" />
            <span className="hidden sm:inline">GitHub Sync</span>
          </button>

          {/* AI Copilot Button */}
          <button
            onClick={() => {
              setAiModalTab("bio");
              setShowAIModal(true);
            }}
            className="px-3 py-1.5 rounded-md bg-blue-950/40 hover:bg-blue-900/50 border border-blue-500/30 text-blue-300 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span className="hidden sm:inline">AI Copilot</span>
          </button>

          {/* Layout Mode Switch (Split / Full Preview) */}
          <button
            onClick={() => setLayoutMode(layoutMode === "split" ? "preview" : "split")}
            className="p-1.5 rounded-md bg-slate-900 border border-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer hidden md:flex"
            title={layoutMode === "split" ? "Full Preview" : "Split CMS Mode"}
          >
            {layoutMode === "split" ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
          </button>

          {/* Publish & Export Button */}
          <button
            onClick={() => setShowExportModal(true)}
            className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Publish Site</span>
          </button>
        </div>
      </header>

      {/* Main Workspace Body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Side: CMS Form Editor (Visible in split and editor mode) */}
        {layoutMode !== "preview" && (
          <aside className="w-full md:w-[460px] lg:w-[500px] border-r border-slate-800 bg-[#11141B] flex flex-col shrink-0 z-20">
            {/* CMS Tab Bar */}
            <div className="flex border-b border-slate-800 bg-[#0B0E14] px-3 pt-2 gap-1 overflow-x-auto no-scrollbar">
              {[
                { id: "profile", label: "Profile", icon: User },
                { id: "skills", label: "Skills", icon: Layers },
                { id: "projects", label: "Projects", icon: FolderGit2, count: data.projects.length },
                { id: "experience", label: "Career", icon: Briefcase },
                { id: "theme", label: "Theme", icon: Palette },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as EditorTab)}
                    className={`px-3 py-2 text-xs font-medium border-b-2 flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? "border-blue-500 text-blue-400 bg-slate-900/80 rounded-t-md font-semibold"
                        : "border-transparent text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                    {tab.count !== undefined && (
                      <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-slate-800 text-slate-400 font-mono">
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* CMS Panel Content Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {activeTab === "profile" && (
                <ProfileEditor
                  data={data}
                  onChange={setData}
                  onOpenAIBioModal={() => {
                    setAiModalTab("bio");
                    setShowAIModal(true);
                  }}
                  onOpenGitHubImport={() => setShowGitHubModal(true)}
                />
              )}

              {activeTab === "skills" && (
                <SkillsEditor data={data} onChange={setData} />
              )}

              {activeTab === "projects" && (
                <ProjectsEditor data={data} onChange={setData} />
              )}

              {activeTab === "experience" && (
                <ExperienceEditor data={data} onChange={setData} />
              )}

              {activeTab === "theme" && (
                <ThemeCustomizer data={data} onChange={setData} />
              )}
            </div>

            {/* Pro Tip & Status Footer */}
            <div className="p-4 border-t border-slate-800 bg-[#0B0E14] space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-blue-900/10 border border-blue-500/20">
                <div className="text-blue-400 text-base">✨</div>
                <div className="text-[11px] leading-tight flex-1">
                  <p className="text-blue-100 font-semibold">Pro Tip</p>
                  <p className="text-blue-400/80">
                    Feature 3 top projects with quantifiable metrics for optimal recruiter conversion.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <button
                  onClick={() => {
                    setAiModalTab("audit");
                    setShowAIModal(true);
                  }}
                  className="text-slate-400 hover:text-blue-400 flex items-center gap-1.5 cursor-pointer font-medium transition-colors"
                >
                  <Zap className="w-3.5 h-3.5 text-blue-400" />
                  <span>Audit Scorecard</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setLayoutMode("preview")}
                    className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium cursor-pointer md:hidden"
                  >
                    View Preview →
                  </button>
                  <span className="text-[10px] text-slate-500 font-mono">Autosaved</span>
                </div>
              </div>
            </div>
          </aside>
        )}

        {/* Right Side: Interactive Live Portfolio Preview Canvas */}
        {layoutMode !== "editor" && (
          <main className="flex-1 bg-[#161922] p-4 sm:p-8 md:p-12 flex flex-col items-center relative overflow-hidden">
            {/* Viewport & Theme Metadata Badges */}
            <div className="absolute top-4 left-6 hidden sm:flex gap-2 z-10">
              <div className="px-3 py-1 bg-slate-800/90 rounded text-[10px] font-mono text-slate-400 border border-slate-700 shadow-sm">
                Viewport: {viewport === "desktop" ? "1024px" : viewport === "tablet" ? "768px" : "390px"}
              </div>
              <div className="px-3 py-1 bg-slate-800/90 rounded text-[10px] font-mono text-slate-400 border border-slate-700 shadow-sm capitalize">
                Theme: {data.theme.templateId}
              </div>
            </div>

            {/* Viewport Frame Container */}
            <div className="flex-1 w-full overflow-y-auto flex items-start justify-center pt-8 sm:pt-4">
              <div
                className={`transition-all duration-300 bg-[#FAFAFA] min-h-full ${
                  viewport === "desktop"
                    ? "w-full shadow-2xl rounded-xl border border-slate-800 overflow-hidden"
                    : viewport === "tablet"
                    ? "w-[768px] my-2 rounded-2xl border-4 border-slate-900 shadow-2xl overflow-hidden"
                    : "w-[400px] my-2 rounded-t-3xl border-x-[8px] border-t-[8px] border-slate-900 shadow-2xl overflow-hidden"
                }`}
              >
                {renderTemplate()}
              </div>
            </div>

            {/* Floating Template & Controls Ribbon in Full Preview Mode */}
            {layoutMode === "preview" && (
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-slate-900/95 backdrop-blur-md border border-slate-700 rounded-full px-4 py-2 flex items-center gap-3 shadow-2xl z-40">
                <button
                  onClick={() => setLayoutMode("split")}
                  className="px-3 py-1 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium flex items-center gap-1.5 cursor-pointer"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  Edit Portfolio
                </button>

                <div className="h-4 w-px bg-slate-700" />

                <div className="flex items-center gap-1">
                  {[
                    { id: "terminal", label: "Terminal" },
                    { id: "minimalist", label: "Minimalist" },
                    { id: "neobrutalist", label: "Brutalist" },
                    { id: "glassmorphic", label: "Glass" },
                    { id: "devlink", label: "DevLink" },
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() =>
                        setData((prev) => ({
                          ...prev,
                          theme: { ...prev.theme, templateId: t.id as TemplateId },
                        }))
                      }
                      className={`px-2.5 py-1 rounded-full text-xs font-mono transition-colors cursor-pointer ${
                        data.theme.templateId === t.id
                          ? "bg-blue-600 text-white font-semibold"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                <div className="h-4 w-px bg-slate-700" />

                <button
                  onClick={() => setShowExportModal(true)}
                  className="px-3.5 py-1 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium flex items-center gap-1 cursor-pointer transition-colors shadow-sm"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  Publish Site
                </button>
              </div>
            )}
          </main>
        )}
      </div>

      {/* Modal Dialogs */}
      {showAIModal && (
        <AIAssistantModal
          data={data}
          initialTab={aiModalTab}
          onApplyBio={handleApplyAIBio}
          onClose={() => setShowAIModal(false)}
        />
      )}

      {showGitHubModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <div className="w-full max-w-xl bg-[#11141B] border border-slate-800 rounded-2xl shadow-2xl p-5 overflow-hidden max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
              <div className="flex items-center gap-2">
                <Github className="w-5 h-5 text-white" />
                <h2 className="text-sm font-bold text-slate-100">Import from GitHub</h2>
              </div>
              <button
                onClick={() => setShowGitHubModal(false)}
                className="text-slate-400 hover:text-white text-xs cursor-pointer"
              >
                ✕ Close
              </button>
            </div>
            <div className="overflow-y-auto flex-1">
              <GitHubImporter
                data={data}
                onImportProjects={handleImportGitHubProjects}
                onSyncProfile={handleSyncGitHubProfile}
                onClose={() => setShowGitHubModal(false)}
              />
            </div>
          </div>
        </div>
      )}

      {showExportModal && (
        <ExportPublishModal
          data={data}
          onImportData={setData}
          onClose={() => setShowExportModal(false)}
        />
      )}
    </div>
  );
}
