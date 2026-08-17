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
  GitFork,
  ArrowUpRight,
  MapPin,
  Sparkles,
  BookOpen,
  Calendar,
  Layers,
  Code2,
  Check,
  Award,
} from "lucide-react";

interface TemplateProps {
  data: PortfolioData;
}

export default function MinimalistTemplate({ data }: TemplateProps) {
  const { personal, socials, skills, projects, experiences, articles, awards, theme } = data;
  const color = colorSchemes[theme.colorScheme] || colorSchemes.slate;
  const fontClass = getFontFamilyClass(theme.fontFamily || "sans");
  const radiusClass = getRadiusClass(theme.cardRadius || "md");
  const isDark = theme.darkMode;

  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const bgClass = isDark ? "bg-[#0c0d0e] text-neutral-100" : "bg-[#f8f9fa] text-neutral-900";
  const cardBgClass = isDark ? "bg-[#141517] border-neutral-800" : "bg-white border-neutral-200/80 shadow-xs";
  const mutedTextClass = isDark ? "text-neutral-400" : "text-neutral-600";
  const subTextClass = isDark ? "text-neutral-500" : "text-neutral-400";
  const borderLineClass = isDark ? "border-neutral-800" : "border-neutral-200";

  return (
    <div className={`min-h-full w-full ${bgClass} ${fontClass} p-4 sm:p-10 transition-colors duration-300`}>
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Top Minimalist Header */}
        <header className="flex items-center justify-between py-2 border-b border-neutral-200 dark:border-neutral-800">
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm tracking-tight">{personal.name}</span>
            <span className={`text-[11px] px-2 py-0.5 rounded-full ${isDark ? "bg-neutral-800 text-neutral-300" : "bg-neutral-100 text-neutral-700"}`}>
              {personal.role.split("&")[0]}
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${personal.availability === "available" ? "bg-emerald-500" : "bg-amber-500"}`} />
              <span className={mutedTextClass}>
                {personal.availability === "available" ? "Available for hire" : "Open for projects"}
              </span>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        {theme.sectionVisibility.hero && (
          <section className="space-y-6 pt-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-mono px-3 py-1 rounded-full border border-neutral-300 dark:border-neutral-700 bg-neutral-100/50 dark:bg-neutral-800/50">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>{personal.yearsOfExperience} Engineering Experience</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                  {personal.role}
                </h1>

                <p className={`text-base sm:text-lg ${mutedTextClass} leading-relaxed font-normal`}>
                  {personal.tagline || personal.bio}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-xs pt-2">
                  {personal.location && (
                    <span className={`flex items-center gap-1.5 ${mutedTextClass}`}>
                      <MapPin className="w-3.5 h-3.5" />
                      {personal.location}
                    </span>
                  )}
                  {personal.email && (
                    <button
                      onClick={copyEmail}
                      className={`flex items-center gap-1.5 font-medium hover:underline cursor-pointer ${isDark ? "text-neutral-200" : "text-neutral-800"}`}
                    >
                      {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Mail className="w-3.5 h-3.5" />}
                      {copiedEmail ? "Email Copied!" : personal.email}
                    </button>
                  )}
                </div>
              </div>

              {personal.avatarUrl && (
                <div className="shrink-0">
                  <img
                    src={personal.avatarUrl}
                    alt={personal.name}
                    className={`w-28 h-28 sm:w-36 sm:h-36 ${radiusClass} object-cover border-2 border-neutral-300 dark:border-neutral-700 shadow-md`}
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}
            </div>

            {/* Social Links Dock */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              {socials.github && (
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className={`px-3.5 py-1.5 text-xs font-medium border rounded-lg flex items-center gap-1.5 transition-all ${isDark ? "bg-neutral-900 border-neutral-800 hover:bg-neutral-800" : "bg-white border-neutral-200 hover:bg-neutral-50 shadow-2xs"}`}
                >
                  <Github className="w-3.5 h-3.5" />
                  GitHub
                </a>
              )}
              {socials.linkedin && (
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className={`px-3.5 py-1.5 text-xs font-medium border rounded-lg flex items-center gap-1.5 transition-all ${isDark ? "bg-neutral-900 border-neutral-800 hover:bg-neutral-800" : "bg-white border-neutral-200 hover:bg-neutral-50 shadow-2xs"}`}
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  LinkedIn
                </a>
              )}
              {socials.twitter && (
                <a
                  href={socials.twitter}
                  target="_blank"
                  rel="noreferrer"
                  className={`px-3.5 py-1.5 text-xs font-medium border rounded-lg flex items-center gap-1.5 transition-all ${isDark ? "bg-neutral-900 border-neutral-800 hover:bg-neutral-800" : "bg-white border-neutral-200 hover:bg-neutral-50 shadow-2xs"}`}
                >
                  <Twitter className="w-3.5 h-3.5" />
                  Twitter
                </a>
              )}
              {socials.resumeUrl && (
                <a
                  href={socials.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-lg flex items-center gap-1.5 transition-all text-white ${color.primary}`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Resume
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </section>
        )}

        {/* Selected Works / Bento Projects */}
        {theme.sectionVisibility.projects && (
          <section className="space-y-6">
            <div className="flex items-center justify-between border-b pb-3 border-neutral-200 dark:border-neutral-800">
              <h2 className="text-xl font-bold tracking-tight">Featured Engineering Projects</h2>
              <span className={`text-xs ${subTextClass} font-mono`}>{projects.length} Projects</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className={`${cardBgClass} border ${radiusClass} p-6 flex flex-col justify-between group hover:border-neutral-400 dark:hover:border-neutral-600 transition-all`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-base font-bold tracking-tight flex items-center gap-1.5">
                          {project.title}
                          {project.featured && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 font-medium">
                              Featured
                            </span>
                          )}
                        </h3>
                        <p className={`text-xs ${mutedTextClass} mt-0.5 font-medium`}>{project.tagline}</p>
                      </div>

                      {project.stars !== undefined && project.stars > 0 && (
                        <div className="flex items-center gap-1 text-xs text-amber-500 font-mono">
                          <Star className="w-3 h-3 fill-amber-500" />
                          {project.stars}
                        </div>
                      )}
                    </div>

                    <p className={`text-xs ${mutedTextClass} leading-relaxed`}>{project.description}</p>

                    {/* Metrics */}
                    {project.metrics && project.metrics.length > 0 && (
                      <div className={`p-2.5 rounded-lg text-xs space-y-1 ${isDark ? "bg-neutral-900/80" : "bg-neutral-50"}`}>
                        {project.metrics.map((m, mIdx) => (
                          <div key={mIdx} className="text-[11px] font-mono flex items-center gap-1.5">
                            <span className="text-neutral-400">•</span>
                            <span>{m}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.techStack.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                            isDark
                              ? "bg-neutral-900 border-neutral-800 text-neutral-300"
                              : "bg-neutral-100 border-neutral-200 text-neutral-700"
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className={`flex items-center justify-between pt-4 mt-4 border-t ${borderLineClass} text-xs`}>
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`flex items-center gap-1 hover:underline ${mutedTextClass}`}
                      >
                        <Github className="w-3.5 h-3.5" />
                        Repository
                      </a>
                    ) : (
                      <span />
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1 font-bold text-xs hover:underline text-neutral-900 dark:text-neutral-100"
                      >
                        Live Demo
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills Matrix */}
        {theme.sectionVisibility.skills && (
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b pb-3 border-neutral-200 dark:border-neutral-800">
              <h2 className="text-xl font-bold tracking-tight">Skills & Tech Stack</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <div
                  key={skill.id}
                  className={`px-3 py-1.5 rounded-lg border text-xs flex items-center gap-2 ${cardBgClass}`}
                >
                  <span className="font-medium">{skill.name}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${isDark ? "bg-neutral-800 text-neutral-400" : "bg-neutral-100 text-neutral-600"}`}>
                    {skill.level}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience Timeline */}
        {theme.sectionVisibility.experience && experiences.length > 0 && (
          <section className="space-y-6">
            <div className="flex items-center justify-between border-b pb-3 border-neutral-200 dark:border-neutral-800">
              <h2 className="text-xl font-bold tracking-tight">Experience & Track Record</h2>
            </div>

            <div className="space-y-6">
              {experiences.map((exp) => (
                <div key={exp.id} className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div className="font-bold text-sm">
                      {exp.role} <span className={subTextClass}>at</span> {exp.company}
                    </div>
                    <span className={`text-xs font-mono ${subTextClass}`}>
                      {exp.startDate} — {exp.current ? "Present" : exp.endDate}
                    </span>
                  </div>

                  <ul className={`space-y-1 text-xs ${mutedTextClass} list-disc list-inside`}>
                    {exp.achievements.map((ach, aIdx) => (
                      <li key={aIdx} className="leading-relaxed">
                        {ach}
                      </li>
                    ))}
                  </ul>

                  {exp.techStack && exp.techStack.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {exp.techStack.map((tech, tIdx) => (
                        <span key={tIdx} className={`text-[10px] font-mono ${subTextClass}`}>
                          #{tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className={`pt-12 pb-6 border-t ${borderLineClass} flex flex-col sm:flex-row items-center justify-between gap-4 text-xs ${subTextClass}`}>
          <div>{personal.name} • {personal.role}</div>
          <div className="flex items-center gap-4">
            <button onClick={copyEmail} className="hover:underline cursor-pointer">
              {personal.email}
            </button>
            <span>•</span>
            <span>CodeFolio Builder</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
