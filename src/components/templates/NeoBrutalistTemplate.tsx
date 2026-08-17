import { useState } from "react";
import { PortfolioData } from "../../types";
import { colorSchemes, getFontFamilyClass } from "../../utils/themeHelpers";
import {
  Github,
  Linkedin,
  Twitter,
  Mail,
  ExternalLink,
  Star,
  Flame,
  Zap,
  Terminal,
  Code,
  Check,
  Send,
  Heart,
} from "lucide-react";

interface TemplateProps {
  data: PortfolioData;
}

export default function NeoBrutalistTemplate({ data }: TemplateProps) {
  const { personal, socials, skills, projects, experiences, theme } = data;
  const color = colorSchemes[theme.colorScheme] || colorSchemes.amber;
  const fontClass = getFontFamilyClass(theme.fontFamily || "grotesk");

  const [claps, setClaps] = useState(42);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className={`min-h-full w-full bg-[#fdfaf6] text-black ${fontClass} p-4 sm:p-8 selection:bg-black selection:text-yellow-300`}>
      <div className="max-w-4xl mx-auto space-y-10">
        {/* Top Retro Bar */}
        <header className="flex flex-wrap items-center justify-between gap-3 bg-white border-2 border-black p-3.5 shadow-[4px_4px_0px_#000]">
          <div className="flex items-center gap-2">
            <span className="font-mono font-black text-sm bg-yellow-300 border border-black px-2 py-0.5 shadow-[2px_2px_0px_#000]">
              CODEFOLIO.DEV
            </span>
            <span className="text-xs font-mono font-bold">/@{personal.username}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold font-mono bg-emerald-300 border border-black px-2 py-0.5 shadow-[2px_2px_0px_#000]">
              🟢 {personal.availability === "available" ? "READY TO BUILD" : "IN THE LAB"}
            </span>
          </div>
        </header>

        {/* Hero Card */}
        {theme.sectionVisibility.hero && (
          <section className="bg-[#fff9e6] border-3 border-black p-6 sm:p-8 shadow-[6px_6px_0px_#000] relative">
            <div className="absolute -top-3 -right-3 bg-rose-400 border-2 border-black px-3 py-1 text-xs font-black rotate-3 shadow-[2px_2px_0px_#000]">
              ⚡ {personal.yearsOfExperience} EXP
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              {personal.avatarUrl && (
                <div className="shrink-0">
                  <img
                    src={personal.avatarUrl}
                    alt={personal.name}
                    className="w-24 h-24 sm:w-32 sm:h-32 object-cover border-3 border-black shadow-[4px_4px_0px_#000] bg-yellow-200"
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}

              <div className="space-y-3 flex-1">
                <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">
                  {personal.name}
                </h1>
                <div className="inline-block bg-black text-white px-3 py-1 text-xs sm:text-sm font-mono font-bold">
                  {personal.role}
                </div>
                <p className="text-xs sm:text-sm font-medium leading-relaxed max-w-xl text-neutral-800">
                  {personal.tagline || personal.bio}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <button
                    onClick={copyEmail}
                    className="px-4 py-2 bg-yellow-400 hover:bg-yellow-300 border-2 border-black font-black text-xs uppercase shadow-[3px_3px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all flex items-center gap-2 cursor-pointer"
                  >
                    {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Mail className="w-3.5 h-3.5" />}
                    {copiedEmail ? "Copied!" : "Hire / Contact"}
                  </button>

                  <button
                    onClick={() => setClaps((c) => c + 1)}
                    className="px-3 py-2 bg-rose-300 hover:bg-rose-200 border-2 border-black font-black text-xs font-mono shadow-[3px_3px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Heart className="w-3.5 h-3.5 fill-rose-600 text-black" />
                    <span>{claps} Claps</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Social Bar */}
            <div className="flex flex-wrap items-center gap-2 mt-6 pt-4 border-t-2 border-black text-xs font-mono">
              {socials.github && (
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="px-2.5 py-1 bg-white border-2 border-black font-bold shadow-[2px_2px_0px_#000] hover:bg-neutral-100 flex items-center gap-1.5"
                >
                  <Github className="w-3 h-3" />
                  GitHub
                </a>
              )}
              {socials.linkedin && (
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="px-2.5 py-1 bg-white border-2 border-black font-bold shadow-[2px_2px_0px_#000] hover:bg-neutral-100 flex items-center gap-1.5"
                >
                  <Linkedin className="w-3 h-3" />
                  LinkedIn
                </a>
              )}
              {socials.twitter && (
                <a
                  href={socials.twitter}
                  target="_blank"
                  rel="noreferrer"
                  className="px-2.5 py-1 bg-white border-2 border-black font-bold shadow-[2px_2px_0px_#000] hover:bg-neutral-100 flex items-center gap-1.5"
                >
                  <Twitter className="w-3 h-3" />
                  Twitter
                </a>
              )}
            </div>
          </section>
        )}

        {/* Projects Section */}
        {theme.sectionVisibility.projects && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black uppercase tracking-tight flex items-center gap-2">
                <span className="bg-black text-white px-2 py-0.5 text-sm font-mono">01</span>
                SHIPPED PROJECTS & CODE
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="bg-white border-3 border-black p-5 shadow-[5px_5px_0px_#000] flex flex-col justify-between space-y-4 group hover:-translate-y-1 transition-transform"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-black text-base uppercase">{project.title}</h3>
                      {project.stars !== undefined && project.stars > 0 && (
                        <span className="bg-yellow-300 border border-black px-1.5 py-0.5 text-[11px] font-mono font-bold shadow-[1px_1px_0px_#000] flex items-center gap-1">
                          ⭐ {project.stars}
                        </span>
                      )}
                    </div>

                    <p className="text-xs font-bold text-neutral-700">{project.tagline}</p>
                    <p className="text-xs text-neutral-800 leading-relaxed">{project.description}</p>

                    {project.metrics && (
                      <div className="bg-cyan-100 border border-black p-2 text-xs font-mono space-y-0.5">
                        {project.metrics.map((m, idx) => (
                          <div key={idx} className="font-bold flex items-center gap-1">
                            <span>›</span> {m}
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1 pt-1">
                      {project.techStack.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[10px] font-mono font-bold bg-neutral-200 border border-black px-1.5 py-0.5"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t-2 border-black text-xs font-bold">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:underline flex items-center gap-1 font-mono"
                      >
                        <Github className="w-3.5 h-3.5" />
                        Code
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-yellow-400 px-3 py-1 border-2 border-black font-black uppercase shadow-[2px_2px_0px_#000] hover:bg-yellow-300 ml-auto flex items-center gap-1"
                      >
                        Live Demo
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills Section */}
        {theme.sectionVisibility.skills && (
          <section className="space-y-4">
            <h2 className="text-xl font-black uppercase tracking-tight flex items-center gap-2">
              <span className="bg-black text-white px-2 py-0.5 text-sm font-mono">02</span>
              WEAPONS OF CHOICE (SKILLS)
            </h2>

            <div className="bg-cyan-50 border-3 border-black p-5 shadow-[5px_5px_0px_#000]">
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <div
                    key={skill.id}
                    className="bg-white border-2 border-black px-3 py-1.5 font-mono text-xs font-bold shadow-[2px_2px_0px_#000] flex items-center gap-2"
                  >
                    <span>{skill.name}</span>
                    <span className="text-[10px] bg-yellow-300 border border-black px-1 py-0.2">
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className="bg-black text-white p-4 border-2 border-black font-mono text-xs text-center space-y-1">
          <p>© {new Date().getFullYear()} {personal.name} • BUILT WITH CODEFOLIO CMS</p>
          <p className="text-neutral-400 text-[10px]">NO CODE • ZERO FLUFF • PURE CODE CRAFT</p>
        </footer>
      </div>
    </div>
  );
}
