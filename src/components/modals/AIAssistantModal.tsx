import { useState } from "react";
import { PortfolioData, PortfolioAuditResult } from "../../types";
import {
  Sparkles,
  Zap,
  Check,
  Loader2,
  X,
  Target,
  FileCheck,
  TrendingUp,
  Lightbulb,
  Tag,
  ArrowRight,
} from "lucide-react";

interface AIAssistantModalProps {
  data: PortfolioData;
  initialTab?: "bio" | "audit";
  onApplyBio: (tagline: string, bio: string) => void;
  onClose: () => void;
}

export default function AIAssistantModal({
  data,
  initialTab = "bio",
  onApplyBio,
  onClose,
}: AIAssistantModalProps) {
  const [activeTab, setActiveTab] = useState<"bio" | "audit">(initialTab);

  // Bio state
  const [bioTone, setBioTone] = useState("impactful & modern");
  const [bioLoading, setBioLoading] = useState(false);
  const [bioOptions, setBioOptions] = useState<
    Array<{ type: string; title: string; text: string }>
  >([]);
  const [generatedTagline, setGeneratedTagline] = useState("");
  const [selectedBioIndex, setSelectedBioIndex] = useState(0);

  // Audit state
  const [auditLoading, setAuditLoading] = useState(false);
  const [auditResult, setAuditResult] = useState<PortfolioAuditResult | null>(null);

  // Generate Bio
  const generateBios = async () => {
    setBioLoading(true);
    try {
      const res = await fetch("/api/gemini/generate-bio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.personal.name,
          role: data.personal.role,
          skills: data.skills.map((s) => s.name),
          experienceYears: data.personal.yearsOfExperience,
          tone: bioTone,
          highlights: data.projects.slice(0, 2).map((p) => p.title).join(", "),
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to generate developer bio");
      }

      const result = await res.json();
      if (result.options && Array.isArray(result.options)) {
        setBioOptions(result.options);
        setGeneratedTagline(result.tagline || "");
      }
    } catch (err: any) {
      console.error(err);
      alert("Bio generation error. Please ensure Gemini API key is configured.");
    } finally {
      setBioLoading(false);
    }
  };

  // Run Portfolio Audit
  const runPortfolioAudit = async () => {
    setAuditLoading(true);
    try {
      const res = await fetch("/api/gemini/audit-portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          portfolioData: data,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to audit portfolio");
      }

      const result = await res.json();
      setAuditResult(result);
    } catch (err) {
      console.error(err);
      alert("Portfolio audit error. Please ensure Gemini API key is configured.");
    } finally {
      setAuditLoading(false);
    }
  };

  const handleApplySelectedBio = () => {
    const chosen = bioOptions[selectedBioIndex];
    if (!chosen) return;
    onApplyBio(generatedTagline || data.personal.tagline, chosen.text);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
      <div className="w-full max-w-2xl bg-[#0B0E14] border border-slate-800 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded bg-blue-600/10 text-blue-400 border border-blue-500/20">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-white">AI Engineering Copilot (Gemini 3.7)</h2>
              <p className="text-[11px] text-slate-400">
                Polished developer branding, impact metrics, and recruiter audit.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-slate-800 bg-[#0B0E14] px-4 pt-2">
          <button
            onClick={() => setActiveTab("bio")}
            className={`px-4 py-2 text-xs font-semibold border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === "bio"
                ? "border-blue-500 text-blue-400"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            AI Bio & Elevator Pitch
          </button>

          <button
            onClick={() => setActiveTab("audit")}
            className={`px-4 py-2 text-xs font-semibold border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === "audit"
                ? "border-blue-500 text-blue-400"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            Recruiter Scorecard & Audit
          </button>
        </div>

        {/* Tab 1: Bio Generator */}
        {activeTab === "bio" && (
          <div className="p-5 space-y-4 overflow-y-auto flex-1">
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between bg-slate-800/30 p-3.5 rounded-lg border border-slate-700">
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-200">
                  Select Branding Tone:
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {["impactful & modern", "tech lead / architect", "indie hacker / builder", "punchy minimalist"].map(
                    (tone) => (
                      <button
                        key={tone}
                        type="button"
                        onClick={() => setBioTone(tone)}
                        className={`px-2.5 py-1 rounded text-[11px] font-mono capitalize transition-colors cursor-pointer ${
                          bioTone === tone
                            ? "bg-blue-600 text-white font-medium"
                            : "bg-slate-800 text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        {tone}
                      </button>
                    )
                  )}
                </div>
              </div>

              <button
                onClick={generateBios}
                disabled={bioLoading}
                className="px-3.5 py-2 rounded bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-medium text-xs flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
              >
                {bioLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                {bioLoading ? "Generating..." : "Generate 3 Bios"}
              </button>
            </div>

            {bioOptions.length > 0 && (
              <div className="space-y-3">
                {generatedTagline && (
                  <div className="p-3 rounded bg-slate-800/30 border border-slate-700 space-y-1">
                    <span className="text-[10px] text-blue-400 font-mono uppercase font-bold">
                      Suggested Tagline
                    </span>
                    <p className="text-xs text-white font-medium">{generatedTagline}</p>
                  </div>
                )}

                <div className="space-y-2">
                  <span className="text-xs font-semibold text-slate-300">
                    Select Preferred Bio Style:
                  </span>
                  {bioOptions.map((opt, idx) => (
                    <div
                      key={idx}
                      onClick={() => setSelectedBioIndex(idx)}
                      className={`p-3.5 rounded-lg border text-left cursor-pointer transition-all ${
                        selectedBioIndex === idx
                          ? "bg-blue-900/20 border-blue-500"
                          : "bg-slate-800/20 border-slate-700 hover:border-slate-600"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-semibold text-blue-300 font-mono">
                          {opt.title}
                        </span>
                        {selectedBioIndex === idx && (
                          <span className="w-4 h-4 rounded-full bg-blue-500 text-white flex items-center justify-center">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">{opt.text}</p>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex items-center justify-end">
                  <button
                    onClick={handleApplySelectedBio}
                    className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Apply Selected Bio to Portfolio
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Recruiter Scorecard & Audit */}
        {activeTab === "audit" && (
          <div className="p-5 space-y-4 overflow-y-auto flex-1">
            {!auditResult && !auditLoading && (
              <div className="text-center py-8 space-y-3">
                <div className="w-12 h-12 rounded-xl bg-slate-800/40 border border-slate-700 flex items-center justify-center mx-auto text-blue-400">
                  <Target className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-white">Instant Portfolio Recruiter Audit</h3>
                  <p className="text-xs text-slate-400 max-w-md mx-auto">
                    Gemini will analyze your project metrics, skill keywords, and bio to evaluate hiring strength and offer targeted recommendations.
                  </p>
                </div>
                <button
                  onClick={runPortfolioAudit}
                  className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Run Audit Now
                </button>
              </div>
            )}

            {auditLoading && (
              <div className="text-center py-12 space-y-3">
                <Loader2 className="w-8 h-8 animate-spin text-blue-400 mx-auto" />
                <p className="text-xs text-slate-400 font-mono">
                  Principal Engineer AI reviewing your portfolio data...
                </p>
              </div>
            )}

            {auditResult && !auditLoading && (
              <div className="space-y-4">
                {/* Score Banner */}
                <div className="p-4 rounded-lg bg-slate-800/40 border border-slate-700 flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-white flex items-center gap-2">
                      <span className="text-blue-400">{auditResult.overallScore}</span>
                      <span className="text-xs text-slate-500 font-mono font-normal">/ 100</span>
                    </div>
                    <div className="text-xs font-semibold text-blue-300">{auditResult.rating}</div>
                  </div>
                  <p className="text-xs text-slate-300 max-w-sm leading-relaxed">
                    {auditResult.summary}
                  </p>
                </div>

                {/* Key Strengths */}
                {auditResult.strengths && (
                  <div className="space-y-2">
                    <div className="text-xs font-semibold text-blue-400 font-mono flex items-center gap-1.5">
                      <TrendingUp className="w-3.5 h-3.5" />
                      Key Portfolio Strengths
                    </div>
                    <div className="space-y-1">
                      {auditResult.strengths.map((str, idx) => (
                        <div
                          key={idx}
                          className="text-xs text-slate-300 flex items-center gap-2 bg-slate-800/30 p-2 rounded border border-slate-700"
                        >
                          <span className="text-blue-400">✓</span>
                          <span>{str}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Actionable Tips */}
                {auditResult.actionableTips && (
                  <div className="space-y-2">
                    <div className="text-xs font-semibold text-amber-400 font-mono flex items-center gap-1.5">
                      <Lightbulb className="w-3.5 h-3.5" />
                      Actionable Recommendations
                    </div>
                    <div className="space-y-1.5">
                      {auditResult.actionableTips.map((tip, idx) => (
                        <div
                          key={idx}
                          className="text-xs p-2.5 rounded bg-slate-800/30 border border-slate-700 space-y-0.5"
                        >
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30 font-mono font-bold">
                            {tip.area}
                          </span>
                          <p className="text-slate-300 pt-1 leading-relaxed">{tip.suggestion}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Suggested Keywords */}
                {auditResult.keywordSuggestions && (
                  <div className="space-y-1.5 pt-2">
                    <div className="text-xs font-semibold text-slate-400 font-mono">
                      Recommended Tech Keywords to Add:
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {auditResult.keywordSuggestions.map((kw, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono"
                        >
                          +{kw}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
