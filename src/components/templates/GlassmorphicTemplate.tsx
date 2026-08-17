import { useState } from "react";
import { PortfolioData } from "../../types";
import { colorSchemes, getFontFamilyClass, getRadiusClass } from "../../utils/themeHelpers";
import {
  Github,
  Linkedin,
  Twitter,
  Mail,
  ExternalLink,
  Star,
  Sparkles,
  MapPin,
  Check,
  BookOpen,
  ArrowRight,
  Code2,
} from "lucide-react";

interface TemplateProps {
  data: PortfolioData;
}

export default function GlassmorphicTemplate({ data }: TemplateProps) {
  const { personal, socials, skills, projects, experiences, theme } = data;
  const color = colorSchemes[theme.colorScheme] || colorSchemes.violet;
  const fontClass = getFontFamilyClass(theme.fontFamily || "sans");
  const radiusClass = getRadiusClass(theme.cardRadius || "lg");

  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className={`min-h-full w-full bg-[#0b0c10] text-neutral-100 ${fontClass} p-4 sm:p-10 relative overflow-hidden`}>
      {/* Glowing Ambient Background Orbs */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-violet-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-cyan-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-72 h-72 bg-fuchsia-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto space-y-12 relative z-10">
        {/* Header Bar */}
        <header className="flex items-center justify-between p-4 rounded-2xl bg-neutral-900/40 backdrop-blur-xl border border-white/10 shadow-lg">
          <div className="flex items-center gap-3">
            {personal.avatarUrl ? (
              <img
                src={personal.avatarUrl}
                alt={personal.name}
                className="w-10 h-10 rounded-full object-cover border border-white/20"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-violet-500/20 border border-violet-500/40 flex items-center justify-center font-bold text-sm text-violet-300">
                {personal.name.slice(0, 2).toUpperCase()}
              </div>
            )}
            <div>
              <div className="font-bold text-sm">{personal.name}</div>
              <div className="text-[11px] text-neutral-400 font-mono">@{personal.username}</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 text-xs px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {personal.availability === "available" ? "Open to Work" : "Open to Chat"}
            </span>
          </div>
        </header>

        {/* Hero Showcase */}
        {theme.sectionVisibility.hero && (
          <section className="p-8 sm:p-10 rounded-3xl bg-neutral-900/50 backdrop-blur-2xl border border-white/10 shadow-2xl relative">
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-neutral-300">
                <Sparkles className="w-3.5 h-3.5 text-violet-400" />
                <span>{personal.yearsOfExperience} Experience • {personal.location}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-violet-300">
                {personal.role}
              </h1>

              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-light">
                {personal.tagline || personal.bio}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-4">
                <button
                  onClick={copyEmail}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 font-semibold text-xs text-white shadow-lg shadow-violet-500/25 flex items-center gap-2 transition-all cursor-pointer"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Mail className="w-3.5 h-3.5" />}
                  {copiedEmail ? "Email Copied!" : "Connect & Collaborate"}
                </button>

                {socials.github && (
                  <a
                    href={socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-200 text-xs transition-colors"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
                {socials.linkedin && (
                  <a
                    href={socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-200 text-xs transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
                {socials.twitter && (
                  <a
                    href={socials.twitter}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-200 text-xs transition-colors"
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Featured Projects */}
        {theme.sectionVisibility.projects && (
          <section className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Code2 className="w-5 h-5 text-violet-400" />
                Featured Creations
              </h2>
              <span className="text-xs text-neutral-400 font-mono">{projects.length} Works</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="p-6 rounded-2xl bg-neutral-900/40 backdrop-blur-xl border border-white/10 hover:border-violet-500/40 transition-all flex flex-col justify-between group space-y-4 shadow-lg"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-bold text-base text-white group-hover:text-violet-300 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-xs text-violet-400 font-medium mt-0.5">{project.tagline}</p>
                      </div>
                      {project.stars !== undefined && project.stars > 0 && (
                        <div className="flex items-center gap-1 text-xs text-amber-400 font-mono">
                          <Star className="w-3.5 h-3.5 fill-amber-400" />
                          {project.stars}
                        </div>
                      )}
                    </div>

                    <p className="text-xs text-neutral-300 leading-relaxed font-light">{project.description}</p>

                    {project.metrics && (
                      <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-1 text-xs text-neutral-300">
                        {project.metrics.map((m, idx) => (
                          <div key={idx} className="flex items-center gap-1.5 text-[11px] font-mono">
                            <span className="text-violet-400">◆</span>
                            <span>{m}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.techStack.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[10px] px-2.5 py-0.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/5 text-xs">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        Code
                      </a>
                    ) : (
                      <span />
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 font-bold text-violet-300 hover:text-violet-200 transition-colors"
                      >
                        Launch
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills Pills */}
        {theme.sectionVisibility.skills && (
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white">Technical Arsenal</h2>
            <div className="p-6 rounded-2xl bg-neutral-900/40 backdrop-blur-xl border border-white/10">
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <div
                    key={skill.id}
                    className="px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs flex items-center gap-2 hover:bg-white/10 transition-colors"
                  >
                    <span className="font-medium text-neutral-200">{skill.name}</span>
                    <span className="text-[10px] text-violet-400 font-mono font-bold">{skill.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className="pt-8 border-t border-white/10 text-center text-xs text-neutral-500 font-mono">
          <p>© {new Date().getFullYear()} {personal.name} • Styled with CodeFolio Glass</p>
        </footer>
      </div>
    </div>
  );
}
