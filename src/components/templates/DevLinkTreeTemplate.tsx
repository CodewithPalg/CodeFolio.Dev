import { useState } from "react";
import { PortfolioData, ProjectItem } from "../../types";
import { colorSchemes, getFontFamilyClass } from "../../utils/themeHelpers";
import {
  Github,
  Linkedin,
  Twitter,
  Mail,
  ExternalLink,
  Star,
  ChevronDown,
  ChevronUp,
  Share2,
  Download,
  Check,
  BookOpen,
  MapPin,
  Sparkles,
  Code,
  Globe,
  Terminal,
} from "lucide-react";

interface TemplateProps {
  data: PortfolioData;
}

export default function DevLinkTreeTemplate({ data }: TemplateProps) {
  const { personal, socials, skills, projects, theme } = data;
  const color = colorSchemes[theme.colorScheme] || colorSchemes.cyan;
  const fontClass = getFontFamilyClass(theme.fontFamily || "sans");

  const [expandedProject, setExpandedProject] = useState<string | null>(projects[0]?.id || null);
  const [copiedLink, setCopiedLink] = useState(false);

  const toggleProject = (id: string) => {
    setExpandedProject((prev) => (prev === id ? null : id));
  };

  const copyProfileLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className={`min-h-full w-full bg-[#0d1117] text-neutral-200 ${fontClass} p-4 sm:p-8 flex items-center justify-center`}>
      <div className="w-full max-w-lg mx-auto space-y-6">
        {/* Profile Card Header */}
        <div className="bg-[#161b22] border border-neutral-800 rounded-3xl p-6 text-center space-y-4 shadow-2xl relative">
          <button
            onClick={copyProfileLink}
            className="absolute top-4 right-4 p-2 rounded-full bg-neutral-800/80 hover:bg-neutral-700 text-neutral-300 text-xs transition-colors cursor-pointer"
            title="Share Profile"
          >
            {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
          </button>

          {/* Avatar & Status */}
          <div className="relative inline-block mx-auto">
            {personal.avatarUrl ? (
              <img
                src={personal.avatarUrl}
                alt={personal.name}
                className="w-24 h-24 rounded-full object-cover border-3 border-cyan-500/50 shadow-lg mx-auto"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-cyan-900/50 border-2 border-cyan-400 flex items-center justify-center font-bold text-xl text-cyan-300 mx-auto">
                {personal.name.slice(0, 2).toUpperCase()}
              </div>
            )}
            <span
              className={`absolute bottom-0 right-1 w-5 h-5 rounded-full border-3 border-[#161b22] ${
                personal.availability === "available"
                  ? "bg-emerald-400"
                  : personal.availability === "open"
                  ? "bg-amber-400"
                  : "bg-rose-400"
              }`}
            />
          </div>

          <div className="space-y-1">
            <h1 className="text-xl font-bold text-white tracking-tight">{personal.name}</h1>
            <p className="text-xs font-semibold text-cyan-400 font-mono">@{personal.username}</p>
            <p className="text-xs text-neutral-300 font-medium px-4">{personal.role}</p>
          </div>

          <p className="text-xs text-neutral-400 leading-relaxed max-w-sm mx-auto">
            {personal.tagline || personal.bio}
          </p>

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-neutral-400">
            <MapPin className="w-3.5 h-3.5 text-cyan-400" />
            <span>{personal.location}</span>
            <span>•</span>
            <span className="text-cyan-300 font-mono font-bold">{personal.yearsOfExperience} Exp</span>
          </div>

          {/* Social Icons Strip */}
          <div className="flex items-center justify-center gap-2 pt-2">
            {socials.github && (
              <a
                href={socials.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-neutral-800 hover:bg-cyan-950 hover:text-cyan-400 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            {socials.linkedin && (
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-neutral-800 hover:bg-cyan-950 hover:text-cyan-400 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            )}
            {socials.twitter && (
              <a
                href={socials.twitter}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-neutral-800 hover:bg-cyan-950 hover:text-cyan-400 transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
            )}
            {personal.email && (
              <a
                href={`mailto:${personal.email}`}
                className="p-2.5 rounded-full bg-neutral-800 hover:bg-cyan-950 hover:text-cyan-400 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {/* Quick Tech Skills Pill Cloud */}
        <div className="bg-[#161b22] border border-neutral-800 rounded-2xl p-4 space-y-2">
          <div className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider font-mono">
            Key Tech Stack
          </div>
          <div className="flex flex-wrap gap-1.5">
            {skills.map((skill) => (
              <span
                key={skill.id}
                className="text-[11px] px-2.5 py-1 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 font-mono flex items-center gap-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                {skill.name}
              </span>
            ))}
          </div>
        </div>

        {/* Expandable Project Cards (Linktree on Steroids) */}
        <div className="space-y-3">
          <div className="text-xs font-bold text-neutral-400 uppercase tracking-wider font-mono px-1">
            Featured Repos & Work ({projects.length})
          </div>

          {projects.map((project) => {
            const isExpanded = expandedProject === project.id;
            return (
              <div
                key={project.id}
                className="bg-[#161b22] border border-neutral-800 hover:border-cyan-500/50 rounded-2xl overflow-hidden transition-all shadow-md"
              >
                <button
                  onClick={() => toggleProject(project.id)}
                  className="w-full p-4 flex items-center justify-between text-left cursor-pointer hover:bg-neutral-800/40 transition-colors"
                >
                  <div className="space-y-0.5 pr-2">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-white">{project.title}</span>
                      {project.stars !== undefined && project.stars > 0 && (
                        <span className="flex items-center gap-0.5 text-[10px] text-amber-400 font-mono">
                          <Star className="w-3 h-3 fill-amber-400" />
                          {project.stars}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-neutral-400 line-clamp-1">{project.tagline}</p>
                  </div>

                  <div className="shrink-0 text-neutral-400">
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4 pt-1 border-t border-neutral-800/80 space-y-3 text-xs">
                    <p className="text-neutral-300 leading-relaxed">{project.description}</p>

                    {project.metrics && project.metrics.length > 0 && (
                      <div className="p-2 rounded-lg bg-neutral-900/80 border border-neutral-800 space-y-1">
                        {project.metrics.map((m, idx) => (
                          <div key={idx} className="text-[11px] text-cyan-300 font-mono">
                            › {m}
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1">
                      {project.techStack.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[10px] px-2 py-0.5 rounded bg-neutral-900 text-neutral-400 font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-neutral-800 text-xs">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1 text-neutral-400 hover:text-white"
                        >
                          <Github className="w-3.5 h-3.5" />
                          GitHub Repo
                        </a>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-1 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-neutral-950 font-bold ml-auto flex items-center gap-1"
                        >
                          Launch Demo
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <footer className="text-center text-xs text-neutral-500 font-mono py-2">
          ⚡ CodeFolio DevCard • {personal.name}
        </footer>
      </div>
    </div>
  );
}
