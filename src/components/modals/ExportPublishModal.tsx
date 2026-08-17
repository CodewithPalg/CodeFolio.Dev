import { useState } from "react";
import { PortfolioData } from "../../types";
import { generateStandaloneHTML } from "../../utils/exportGenerator";
import {
  Download,
  Copy,
  Check,
  FileCode,
  Globe,
  Share2,
  FileJson,
  Upload,
  X,
  Sparkles,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

interface ExportPublishModalProps {
  data: PortfolioData;
  onImportData: (data: PortfolioData) => void;
  onClose: () => void;
}

export default function ExportPublishModal({
  data,
  onImportData,
  onClose,
}: ExportPublishModalProps) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedMarkdown, setCopiedMarkdown] = useState(false);
  const [copiedJSON, setCopiedJSON] = useState(false);
  const [jsonInput, setJsonInput] = useState("");
  const [showJsonImport, setShowJsonImport] = useState(false);

  const simulatedUrl = `https://codefolio.dev/@${data.personal.username.replace("@", "")}`;

  const downloadHTML = () => {
    const html = generateStandaloneHTML(data);
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${data.personal.username.replace("@", "") || "portfolio"}-codefolio.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const downloadJSON = () => {
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${data.personal.username.replace("@", "") || "codefolio"}-backup.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copyLiveLink = () => {
    navigator.clipboard.writeText(simulatedUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const generateMarkdownResume = () => {
    const lines = [
      `# ${data.personal.name}`,
      `**${data.personal.role}** | ${data.personal.location}`,
      `Email: ${data.personal.email} | GitHub: ${data.socials.github || "N/A"} | LinkedIn: ${data.socials.linkedin || "N/A"}`,
      "",
      `## Summary`,
      data.personal.bio,
      "",
      `## Technical Skills`,
      data.skills.map((s) => `- **${s.name}** (${s.level}) - ${s.category}`).join("\n"),
      "",
      `## Featured Projects`,
      ...data.projects.map((p) => {
        return `### ${p.title}\n*${p.tagline}*\n${p.description}\nTech: ${p.techStack.join(", ")}\n${
          p.metrics ? p.metrics.map((m) => `- ${m}`).join("\n") : ""
        }\n`;
      }),
      `## Experience`,
      ...data.experiences.map((e) => {
        return `### ${e.role} @ ${e.company} (${e.startDate} - ${e.current ? "Present" : e.endDate})\n${e.achievements.map((a) => `- ${a}`).join("\n")}\n`;
      }),
    ];
    return lines.join("\n");
  };

  const copyMarkdown = () => {
    const md = generateMarkdownResume();
    navigator.clipboard.writeText(md);
    setCopiedMarkdown(true);
    setTimeout(() => setCopiedMarkdown(false), 2000);
  };

  const handleApplyJsonImport = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      if (parsed.personal && parsed.skills && parsed.projects) {
        onImportData(parsed);
        alert("Portfolio data imported successfully!");
        onClose();
      } else {
        alert("Invalid CodeFolio schema. Please provide a valid exported JSON config.");
      }
    } catch (err) {
      alert("Invalid JSON format. Please check syntax.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
      <div className="w-full max-w-xl bg-[#0B0E14] border border-slate-800 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded bg-blue-600/10 text-blue-400 border border-blue-500/20">
              <Share2 className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-white">Publish & Export Portfolio</h2>
              <p className="text-[11px] text-slate-400">
                Download standalone HTML, copy markdown resume, or backup JSON.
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

        {/* Content */}
        <div className="p-5 space-y-4 overflow-y-auto">
          {/* Simulated Live URL */}
          <div className="p-4 rounded-lg bg-slate-800/30 border border-slate-700 space-y-2">
            <div className="text-xs font-semibold text-slate-300 font-mono flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-blue-400">
                <Globe className="w-3.5 h-3.5" />
                Live Portfolio Share URL
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 font-mono">
                SSL Active
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 p-2 rounded bg-slate-900 border border-slate-700">
              <span className="text-xs font-mono text-slate-300 truncate">{simulatedUrl}</span>
              <button
                onClick={copyLiveLink}
                className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs font-mono text-white flex items-center gap-1 shrink-0 cursor-pointer transition-colors"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5 text-blue-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedLink ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>

          {/* Export Options Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* 1-Click HTML */}
            <div className="p-4 rounded-lg bg-slate-800/30 border border-slate-700 flex flex-col justify-between space-y-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-semibold text-white">
                  <FileCode className="w-4 h-4 text-blue-400" />
                  Standalone HTML File
                </div>
                <p className="text-[11px] text-slate-400">
                  Zero-dependency single-file HTML ready to deploy to GitHub Pages / Vercel.
                </p>
              </div>

              <button
                onClick={downloadHTML}
                className="w-full py-2 rounded bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Download index.html
              </button>
            </div>

            {/* Markdown Resume */}
            <div className="p-4 rounded-lg bg-slate-800/30 border border-slate-700 flex flex-col justify-between space-y-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-semibold text-white">
                  <Copy className="w-4 h-4 text-slate-300" />
                  Markdown Resume Format
                </div>
                <p className="text-[11px] text-slate-400">
                  Formatted for GitHub README, LinkedIn summary, or tech applications.
                </p>
              </div>

              <button
                onClick={copyMarkdown}
                className="w-full py-2 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                {copiedMarkdown ? <Check className="w-3.5 h-3.5 text-blue-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedMarkdown ? "Copied to Clipboard!" : "Copy Markdown"}
              </button>
            </div>
          </div>

          {/* JSON Backup & Import */}
          <div className="p-4 rounded-lg bg-slate-800/30 border border-slate-700 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-white">
                <FileJson className="w-4 h-4 text-blue-400" />
                JSON Config & Backup
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={downloadJSON}
                  className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[11px] text-slate-300 flex items-center gap-1 cursor-pointer font-mono"
                >
                  <Download className="w-3 h-3" />
                  Export JSON
                </button>
                <button
                  onClick={() => setShowJsonImport(!showJsonImport)}
                  className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[11px] text-slate-300 flex items-center gap-1 cursor-pointer font-mono"
                >
                  <Upload className="w-3 h-3" />
                  Import JSON
                </button>
              </div>
            </div>

            {showJsonImport && (
              <div className="space-y-2 pt-2 border-t border-slate-700">
                <textarea
                  rows={4}
                  value={jsonInput}
                  onChange={(e) => setJsonInput(e.target.value)}
                  placeholder="Paste exported CodeFolio JSON here..."
                  className="w-full p-2.5 rounded bg-slate-900 border border-slate-700 text-xs text-white font-mono outline-none focus:border-blue-500 resize-none"
                />
                <button
                  onClick={handleApplyJsonImport}
                  disabled={!jsonInput.trim()}
                  className="px-3 py-1.5 rounded bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-medium text-xs cursor-pointer"
                >
                  Apply Imported Configuration
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
