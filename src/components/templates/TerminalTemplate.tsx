import { useState, useRef, useEffect, ReactNode, FormEvent } from "react";
import { PortfolioData } from "../../types";
import { colorSchemes, getFontFamilyClass } from "../../utils/themeHelpers";
import {
  Terminal as TerminalIcon,
  Github,
  Linkedin,
  Twitter,
  Mail,
  ExternalLink,
  Star,
  GitFork,
  Briefcase,
  Award,
  BookOpen,
  MapPin,
  CheckCircle2,
  Clock,
  Sparkles,
  ChevronRight,
  Maximize2,
  Copy,
  Check,
} from "lucide-react";

interface TemplateProps {
  data: PortfolioData;
  isInteractive?: boolean;
}

export default function TerminalTemplate({ data, isInteractive = true }: TemplateProps) {
  const { personal, socials, skills, projects, experiences, articles, awards, theme } = data;
  const color = colorSchemes[theme.colorScheme] || colorSchemes.emerald;
  const fontClass = getFontFamilyClass(theme.fontFamily || "mono");

  // Terminal interactive state
  const [commandHistory, setCommandHistory] = useState<Array<{ cmd: string; output: string | ReactNode }>>([
    {
      cmd: "whoami",
      output: `${personal.name} - ${personal.role} (${personal.location})`,
    },
    {
      cmd: "codefolio status",
      output: `🟢 Status: ${personal.availability === "available" ? "Open to Work / Freelance" : personal.availability === "open" ? "Open to chat" : "Currently booked"} | Experience: ${personal.yearsOfExperience} | Stack: ${skills.slice(0, 5).map((s) => s.name).join(", ")}`,
    },
  ]);
  const [currentInput, setCurrentInput] = useState("");
  const [copiedLink, setCopiedLink] = useState(false);
  const terminalBottomRef = useRef<HTMLDivElement>(null);

  const handleCommand = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = currentInput.trim().toLowerCase();
    if (!trimmed) return;

    let output: string | ReactNode = "";

    if (trimmed === "help") {
      output = (
        <div className="space-y-1 text-xs text-neutral-300">
          <p className="text-emerald-400 font-bold">Available Commands:</p>
          <p><span className="text-yellow-400 font-semibold">bio</span> - Print developer biography & story</p>
          <p><span className="text-yellow-400 font-semibold">skills</span> - List all verified technical skills & proficiency</p>
          <p><span className="text-yellow-400 font-semibold">projects</span> - Display top engineering projects & repos</p>
          <p><span className="text-yellow-400 font-semibold">experience</span> - View career history & achievements</p>
          <p><span className="text-yellow-400 font-semibold">contact</span> - Show developer email & social channels</p>
          <p><span className="text-yellow-400 font-semibold">sudo hire</span> - Direct contact trigger for recruiters</p>
          <p><span className="text-yellow-400 font-semibold">clear</span> - Clear terminal history</p>
        </div>
      );
    } else if (trimmed === "clear") {
      setCommandHistory([]);
      setCurrentInput("");
      return;
    } else if (trimmed === "bio" || trimmed === "cat bio.txt") {
      output = personal.bio;
    } else if (trimmed === "skills" || trimmed === "ls skills/") {
      output = skills.map((s) => `[${s.category}] ${s.name} (${s.level})`).join("  •  ");
    } else if (trimmed === "projects" || trimmed === "ls projects/") {
      output = `Found ${projects.length} featured repositories. Check the project cards below for live demos!`;
    } else if (trimmed === "experience") {
      output = experiences.map((exp) => `${exp.role} @ ${exp.company} (${exp.startDate} - ${exp.endDate})`).join(" | ");
    } else if (trimmed === "contact") {
      output = `Email: ${personal.email} | GitHub: ${socials.github || "N/A"} | LinkedIn: ${socials.linkedin || "N/A"}`;
    } else if (trimmed === "sudo hire" || trimmed === "hire") {
      output = `🎉 Awesome! Sending signal to ${personal.email}... Feel free to email directly at ${personal.email} or connect on LinkedIn!`;
    } else {
      output = `command not found: "${trimmed}". Type 'help' to see available commands.`;
    }

    setCommandHistory((prev) => [...prev, { cmd: currentInput, output }]);
    setCurrentInput("");
  };

  useEffect(() => {
    terminalBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [commandHistory]);

  const copyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div
      className={`min-h-full w-full bg-[#0a0f0d] text-neutral-200 ${fontClass} p-4 sm:p-8 transition-colors selection:bg-emerald-500/30 selection:text-emerald-200`}
    >
      {/* Top CLI Header Bar */}
      <header className="max-w-5xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-neutral-800/80 pb-4">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 mr-2">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
          </div>
          <span className="text-xs text-neutral-400 font-mono flex items-center gap-1">
            <TerminalIcon className="w-3.5 h-3.5 text-emerald-400" />
            {personal.username}@codefolio:~$
          </span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-400">
            git:(<span className="text-emerald-400">main</span>)
          </span>
        </div>

        {/* Status Pill */}
        <div className="flex items-center gap-2 text-xs">
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300">
            <span
              className={`w-2 h-2 rounded-full animate-pulse ${
                personal.availability === "available"
                  ? "bg-emerald-400"
                  : personal.availability === "open"
                  ? "bg-amber-400"
                  : "bg-rose-400"
              }`}
            />
            {personal.availability === "available"
              ? "Open for Roles / Projects"
              : personal.availability === "open"
              ? "Open to chat"
              : "Booked"}
          </span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto space-y-10">
        {/* Hero Banner / Bio Section */}
        {theme.sectionVisibility.hero && (
          <section className="bg-neutral-950/80 border border-neutral-800 rounded-xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              {personal.avatarUrl ? (
                <div className="relative group shrink-0">
                  <img
                    src={personal.avatarUrl}
                    alt={personal.name}
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl object-cover border-2 border-emerald-500/40 shadow-lg"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-2 -right-2 px-2 py-0.5 rounded bg-black/90 border border-emerald-500/50 text-[10px] text-emerald-400 font-mono font-bold">
                    DEV
                  </div>
                </div>
              ) : null}

              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    {personal.name}
                  </h1>
                  <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                    {personal.yearsOfExperience} Exp
                  </span>
                </div>

                <p className="text-sm sm:text-base font-semibold text-emerald-400">
                  {personal.role}
                </p>

                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed max-w-2xl">
                  {personal.tagline || personal.bio}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-neutral-400">
                  {personal.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                      {personal.location}
                    </span>
                  )}
                  {socials.github && (
                    <a
                      href={socials.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1 hover:text-emerald-400 transition-colors"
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
                      className="flex items-center gap-1 hover:text-emerald-400 transition-colors"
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
                      className="flex items-center gap-1 hover:text-emerald-400 transition-colors"
                    >
                      <Twitter className="w-3.5 h-3.5" />
                      Twitter/X
                    </a>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-2 shrink-0 w-full md:w-auto">
                <button
                  onClick={copyEmail}
                  className="w-full md:w-auto px-4 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)] cursor-pointer"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Mail className="w-3.5 h-3.5" />}
                  {copiedLink ? "Email Copied!" : "Get In Touch"}
                </button>
                {socials.resumeUrl && (
                  <a
                    href={socials.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full md:w-auto px-4 py-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-200 text-xs font-semibold flex items-center justify-center gap-2 transition-all text-center"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
                    Resume PDF
                  </a>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Interactive CLI Console */}
        {isInteractive && (
          <section className="bg-neutral-950 border border-neutral-800 rounded-xl overflow-hidden shadow-xl">
            <div className="bg-neutral-900/90 px-4 py-2 border-b border-neutral-800 flex items-center justify-between text-xs text-neutral-400">
              <div className="flex items-center gap-2">
                <TerminalIcon className="w-3.5 h-3.5 text-emerald-400" />
                <span>Interactive Dev CLI (type <span className="text-amber-400 font-bold">help</span>)</span>
              </div>
              <span className="text-[10px] text-neutral-500 font-mono">bash v5.2</span>
            </div>

            <div className="p-4 sm:p-5 font-mono text-xs space-y-3 max-h-64 overflow-y-auto">
              <div className="text-neutral-500 text-[11px]">
                Type commands like <span className="text-emerald-400">help</span>, <span className="text-emerald-400">skills</span>, <span className="text-emerald-400">projects</span>, <span className="text-emerald-400">sudo hire</span> or <span className="text-emerald-400">clear</span>
              </div>

              {commandHistory.map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <span className="text-neutral-500">➜</span>
                    <span>{item.cmd}</span>
                  </div>
                  <div className="text-neutral-300 pl-4 border-l border-neutral-800">
                    {typeof item.output === "string" ? <p>{item.output}</p> : item.output}
                  </div>
                </div>
              ))}

              <form onSubmit={handleCommand} className="flex items-center gap-2 pt-1">
                <span className="text-emerald-400 font-bold">➜</span>
                <span className="text-neutral-400 text-xs">~</span>
                <input
                  type="text"
                  value={currentInput}
                  onChange={(e) => setCurrentInput(e.target.value)}
                  placeholder="type a command (e.g. 'help', 'skills')..."
                  className="flex-1 bg-transparent border-none outline-none text-white text-xs font-mono focus:ring-0 placeholder:text-neutral-600"
                />
              </form>
              <div ref={terminalBottomRef} />
            </div>
          </section>
        )}

        {/* Skills Section */}
        {theme.sectionVisibility.skills && (
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
              <div className="flex items-center gap-2 text-sm font-bold text-white uppercase tracking-wider">
                <span className="text-emerald-400">#</span> Technical Stack & Proficiencies
              </div>
              <span className="text-xs text-neutral-500 font-mono">{skills.length} verified technologies</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {skills.map((skill) => (
                <div
                  key={skill.id}
                  className="p-3 rounded-lg bg-neutral-950/60 border border-neutral-800/80 hover:border-emerald-500/40 transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 group-hover:scale-125 transition-transform" />
                    <div>
                      <div className="text-xs font-bold text-neutral-100">{skill.name}</div>
                      <div className="text-[10px] text-neutral-500">{skill.category}</div>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded border font-mono ${
                      skill.level === "Expert"
                        ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                        : skill.level === "Advanced"
                        ? "bg-cyan-500/10 border-cyan-500/30 text-cyan-400"
                        : "bg-neutral-900 border-neutral-800 text-neutral-400"
                    }`}
                  >
                    {skill.level}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Featured Projects Section */}
        {theme.sectionVisibility.projects && (
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
              <div className="flex items-center gap-2 text-sm font-bold text-white uppercase tracking-wider">
                <span className="text-emerald-400">#</span> Featured Repositories & Engineering Systems
              </div>
              <span className="text-xs text-neutral-500 font-mono">
                {projects.length} Repositories
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="bg-neutral-950/80 border border-neutral-800 rounded-xl p-5 hover:border-emerald-500/50 transition-all flex flex-col justify-between group relative overflow-hidden"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-emerald-400 transition-colors">
                            {project.title}
                          </h3>
                          {project.featured && (
                            <span className="text-[9px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-mono">
                              FEATURED
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-emerald-400/90 font-mono font-medium">
                          {project.tagline}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-neutral-400">
                        {project.stars !== undefined && project.stars > 0 && (
                          <span className="flex items-center gap-1 text-[11px] font-mono text-amber-400">
                            <Star className="w-3 h-3 fill-amber-400" />
                            {project.stars.toLocaleString()}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-xs text-neutral-300 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Metrics / Quantifiable Impact */}
                    {project.metrics && project.metrics.length > 0 && (
                      <div className="space-y-1 bg-neutral-900/60 p-2.5 rounded-lg border border-neutral-800/80">
                        {project.metrics.map((metric, mIdx) => (
                          <div key={mIdx} className="text-[11px] text-neutral-300 flex items-center gap-1.5 font-mono">
                            <span className="text-emerald-400">›</span>
                            <span>{metric}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Tech stack badges */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.techStack.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[10px] px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-300 font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-3 pt-4 mt-2 border-t border-neutral-900 text-xs">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 text-neutral-300 hover:text-emerald-400 font-mono transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        Source
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-mono font-bold transition-colors ml-auto"
                      >
                        Live Demo
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience Timeline */}
        {theme.sectionVisibility.experience && experiences.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
              <div className="flex items-center gap-2 text-sm font-bold text-white uppercase tracking-wider">
                <span className="text-emerald-400">#</span> Career & Engineering Experience
              </div>
            </div>

            <div className="space-y-4 relative before:absolute before:inset-0 before:left-2.5 before:w-0.5 before:bg-neutral-800">
              {experiences.map((exp) => (
                <div key={exp.id} className="relative pl-7 space-y-2">
                  <div className="absolute left-1.5 top-1.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-black" />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-white">{exp.role}</h4>
                      <span className="text-xs text-emerald-400 font-mono">@{exp.company}</span>
                    </div>
                    <span className="text-[11px] text-neutral-400 font-mono">
                      {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                    </span>
                  </div>

                  <ul className="space-y-1 text-xs text-neutral-300 list-disc list-inside">
                    {exp.achievements.map((ach, achIdx) => (
                      <li key={achIdx} className="leading-relaxed">
                        {ach}
                      </li>
                    ))}
                  </ul>

                  {exp.techStack.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {exp.techStack.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[10px] px-1.5 py-0.5 rounded bg-neutral-900 text-neutral-400 border border-neutral-800 font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Footer info */}
        <footer className="pt-8 border-t border-neutral-800/80 text-center text-xs text-neutral-500 font-mono space-y-2">
          <p>© {new Date().getFullYear()} {personal.name} • Generated with CodeFolio CMS</p>
          <div className="flex items-center justify-center gap-4 text-[11px] text-neutral-400">
            <span>[200 OK]</span>
            <span>Protocol: HTTPS</span>
            <span>Built for Engineers</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
