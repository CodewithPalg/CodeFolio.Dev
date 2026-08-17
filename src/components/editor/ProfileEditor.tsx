import { useState } from "react";
import { PortfolioData, AvailabilityStatus } from "../../types";
import {
  User,
  Sparkles,
  MapPin,
  Mail,
  Link as LinkIcon,
  Image as ImageIcon,
  CheckCircle2,
  RefreshCw,
  Github,
  Globe,
} from "lucide-react";

interface ProfileEditorProps {
  data: PortfolioData;
  onChange: (updated: PortfolioData) => void;
  onOpenAIBioModal: () => void;
  onOpenGitHubImport: () => void;
}

const AVATAR_PRESETS = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80",
];

export default function ProfileEditor({
  data,
  onChange,
  onOpenAIBioModal,
  onOpenGitHubImport,
}: ProfileEditorProps) {
  const { personal, socials } = data;

  const updatePersonal = (field: keyof typeof personal, value: any) => {
    onChange({
      ...data,
      personal: {
        ...personal,
        [field]: value,
      },
    });
  };

  const updateSocial = (field: keyof typeof socials, value: string) => {
    onChange({
      ...data,
      socials: {
        ...socials,
        [field]: value,
      },
    });
  };

  return (
    <div className="space-y-6">
      {/* Source Connectivity / GitHub Sync */}
      <section>
        <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-3 block">
          Source Connectivity
        </label>
        <div className="space-y-2.5">
          <div className="flex items-center justify-between p-3 bg-slate-800/50 border border-slate-700 rounded-lg hover:border-slate-600 transition-colors">
            <div className="flex items-center gap-3">
              <Github className="w-5 h-5 text-slate-300" />
              <div>
                <div className="text-sm font-medium text-slate-200">GitHub Account</div>
                <div className="text-[11px] text-slate-400">Auto-sync avatar, repos & stars</div>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenGitHubImport}
              className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded text-xs font-medium transition-colors cursor-pointer"
            >
              Sync Now
            </button>
          </div>
        </div>
      </section>

      {/* Profile Metadata */}
      <section className="space-y-4 pt-2 border-t border-slate-800">
        <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-3 block">
          Profile Metadata
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-slate-400 mb-1.5 block">
              Display Name *
            </label>
            <input
              type="text"
              value={personal.name}
              onChange={(e) => updatePersonal("name", e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm text-white focus:border-blue-500 outline-none transition-colors"
              placeholder="e.g. Elena Rodriguez"
            />
          </div>

          <div>
            <label className="text-xs text-slate-400 mb-1.5 block">
              Handle / Username *
            </label>
            <div className="flex items-center rounded bg-slate-900 border border-slate-700 overflow-hidden focus-within:border-blue-500">
              <span className="px-2.5 text-xs text-slate-500 font-mono">@</span>
              <input
                type="text"
                value={personal.username}
                onChange={(e) => updatePersonal("username", e.target.value)}
                className="w-full p-2 bg-transparent outline-none text-sm text-white font-mono"
                placeholder="elena_dev"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="text-xs text-slate-400 mb-1.5 block">
            Headline / Role *
          </label>
          <input
            type="text"
            value={personal.role}
            onChange={(e) => updatePersonal("role", e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm text-white focus:border-blue-500 outline-none transition-colors"
            placeholder="e.g. Senior Full Stack Architect"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-slate-400 mb-1.5 block">
              Location & Remote Status
            </label>
            <input
              type="text"
              value={personal.location}
              onChange={(e) => updatePersonal("location", e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm text-white focus:border-blue-500 outline-none transition-colors"
              placeholder="e.g. San Francisco, CA (Remote)"
            />
          </div>

          <div>
            <label className="text-xs text-slate-400 mb-1.5 block">
              Years of Experience
            </label>
            <input
              type="text"
              value={personal.yearsOfExperience}
              onChange={(e) => updatePersonal("yearsOfExperience", e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm text-white focus:border-blue-500 outline-none transition-colors"
              placeholder="e.g. 8+ years"
            />
          </div>
        </div>

        <div>
          <label className="text-xs text-slate-400 mb-1.5 block">
            Availability Status
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: "available", label: "🟢 Open for hire", desc: "Full-time or contract" },
              { id: "open", label: "🟡 Open to chat", desc: "Selective opportunities" },
              { id: "busy", label: "🔴 Booked", desc: "Not actively looking" },
            ].map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => updatePersonal("availability", st.id as AvailabilityStatus)}
                className={`p-2.5 rounded border text-left text-xs transition-all cursor-pointer ${
                  personal.availability === st.id
                    ? "bg-blue-900/20 border-blue-500 text-blue-300"
                    : "bg-slate-900 border-slate-700/80 text-slate-400 hover:border-slate-600"
                }`}
              >
                <div className="font-semibold text-xs text-slate-200">{st.label}</div>
                <div className="text-[10px] text-slate-500 mt-0.5">{st.desc}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Avatar Image Picker */}
      <section className="space-y-3 pt-2 border-t border-slate-800">
        <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-3 block">
          Avatar Identity
        </label>

        <div className="flex items-center gap-4">
          <img
            src={personal.avatarUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80"}
            alt="Preview"
            className="w-14 h-14 rounded-full object-cover border-2 border-slate-700 shrink-0 ring-2 ring-blue-500/20"
            referrerPolicy="no-referrer"
          />

          <div className="flex-1 space-y-2">
            <input
              type="text"
              value={personal.avatarUrl}
              onChange={(e) => updatePersonal("avatarUrl", e.target.value)}
              placeholder="Paste image URL or avatar link..."
              className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-xs text-white focus:border-blue-500 outline-none"
            />
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-slate-500 font-mono">Presets:</span>
              <div className="flex items-center gap-1.5">
                {AVATAR_PRESETS.map((pUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => updatePersonal("avatarUrl", pUrl)}
                    className="w-6 h-6 rounded-full overflow-hidden border border-slate-700 hover:border-blue-500 hover:scale-110 transition-all cursor-pointer"
                  >
                    <img src={pUrl} alt={`Preset ${idx}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tagline & Bio with AI Assist */}
      <section className="space-y-3 pt-2 border-t border-slate-800">
        <div className="flex items-center justify-between">
          <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block">
            Bio & Value Proposition
          </label>
          <button
            type="button"
            onClick={onOpenAIBioModal}
            className="px-2.5 py-1 rounded bg-blue-900/20 hover:bg-blue-900/40 border border-blue-500/30 text-blue-300 text-[11px] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            AI Generator
          </button>
        </div>

        <div>
          <label className="text-xs text-slate-400 mb-1.5 block">
            Headline Pitch (1 sentence)
          </label>
          <input
            type="text"
            value={personal.tagline}
            onChange={(e) => updatePersonal("tagline", e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm text-white focus:border-blue-500 outline-none"
            placeholder="e.g. Architecting resilient distributed systems and crafting developer tooling."
          />
        </div>

        <div>
          <label className="text-xs text-slate-400 mb-1.5 block">
            Professional Summary
          </label>
          <textarea
            rows={3}
            value={personal.bio}
            onChange={(e) => updatePersonal("bio", e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-sm text-white h-24 resize-none focus:border-blue-500 outline-none leading-relaxed"
            placeholder="Write a concise overview of what you build, your passions, and technical strengths..."
          />
        </div>
      </section>

      {/* Social & Developer Links */}
      <section className="space-y-3 pt-2 border-t border-slate-800">
        <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-3 block">
          Channels & Network
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-slate-400 mb-1.5 block">
              Primary Email
            </label>
            <input
              type="email"
              value={personal.email}
              onChange={(e) => updatePersonal("email", e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-xs text-white focus:border-blue-500 outline-none"
              placeholder="alex@domain.com"
            />
          </div>

          <div>
            <label className="text-xs text-slate-400 mb-1.5 block">
              GitHub Profile URL
            </label>
            <input
              type="url"
              value={socials.github || ""}
              onChange={(e) => updateSocial("github", e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-xs text-white focus:border-blue-500 outline-none"
              placeholder="https://github.com/username"
            />
          </div>

          <div>
            <label className="text-xs text-slate-400 mb-1.5 block">
              LinkedIn URL
            </label>
            <input
              type="url"
              value={socials.linkedin || ""}
              onChange={(e) => updateSocial("linkedin", e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-xs text-white focus:border-blue-500 outline-none"
              placeholder="https://linkedin.com/in/username"
            />
          </div>

          <div>
            <label className="text-xs text-slate-400 mb-1.5 block">
              Twitter / X URL
            </label>
            <input
              type="url"
              value={socials.twitter || ""}
              onChange={(e) => updateSocial("twitter", e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-xs text-white focus:border-blue-500 outline-none"
              placeholder="https://x.com/username"
            />
          </div>

          <div>
            <label className="text-xs text-slate-400 mb-1.5 block">
              Resume PDF Link
            </label>
            <input
              type="url"
              value={socials.resumeUrl || ""}
              onChange={(e) => updateSocial("resumeUrl", e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-xs text-white focus:border-blue-500 outline-none"
              placeholder="https://yourdomain.com/resume.pdf"
            />
          </div>

          <div>
            <label className="text-xs text-slate-400 mb-1.5 block">
              Personal Blog / Dev.to
            </label>
            <input
              type="url"
              value={socials.devto || ""}
              onChange={(e) => updateSocial("devto", e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-xs text-white focus:border-blue-500 outline-none"
              placeholder="https://dev.to/username"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
