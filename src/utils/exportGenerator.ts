import { PortfolioData } from "../types";

export function generateStandaloneHTML(data: PortfolioData): string {
  const { personal, socials, skills, projects, experiences, theme } = data;

  const skillsHtml = skills
    .map(
      (s) =>
        `<span class="skill-badge">${s.name} <small class="level">${s.level}</small></span>`
    )
    .join("\n      ");

  const projectsHtml = projects
    .map(
      (p) => `
    <div class="project-card">
      <div class="project-header">
        <h3 class="project-title">${p.title}</h3>
        ${p.stars ? `<span class="stars">⭐ ${p.stars}</span>` : ""}
      </div>
      <p class="tagline">${p.tagline}</p>
      <p class="description">${p.description}</p>
      ${
        p.metrics && p.metrics.length > 0
          ? `<ul class="metrics">${p.metrics.map((m) => `<li>› ${m}</li>`).join("")}</ul>`
          : ""
      }
      <div class="tech-stack">
        ${p.techStack.map((t) => `<span class="tech-tag">${t}</span>`).join("")}
      </div>
      <div class="project-links">
        ${p.githubUrl ? `<a href="${p.githubUrl}" target="_blank" rel="noreferrer">GitHub Repo</a>` : ""}
        ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" rel="noreferrer" class="live-link">Live Demo →</a>` : ""}
      </div>
    </div>`
    )
    .join("\n");

  const experienceHtml = experiences
    .map(
      (e) => `
    <div class="exp-item">
      <div class="exp-header">
        <h4>${e.role} <span>@ ${e.company}</span></h4>
        <span class="dates">${e.startDate} — ${e.current ? "Present" : e.endDate}</span>
      </div>
      <ul class="achievements">
        ${e.achievements.map((a) => `<li>${a}</li>`).join("")}
      </ul>
    </div>`
    )
    .join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${personal.name} - ${personal.role}</title>
  <meta name="description" content="${personal.tagline || personal.bio}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;600;700&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg: #0c0f12;
      --card-bg: #14181d;
      --text: #f0f3f6;
      --text-muted: #8b949e;
      --accent: #10b981;
      --border: #21262d;
      --font-mono: 'Fira Code', monospace;
      --font-sans: 'Inter', sans-serif;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background-color: var(--bg);
      color: var(--text);
      font-family: var(--font-mono);
      line-height: 1.6;
      padding: 2rem 1rem;
    }
    .container {
      max-width: 860px;
      margin: 0 auto;
    }
    header.hero {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 2rem;
      margin-bottom: 2.5rem;
      display: flex;
      gap: 1.5rem;
      align-items: center;
      flex-wrap: wrap;
    }
    .avatar {
      width: 90px;
      height: 90px;
      border-radius: 12px;
      object-fit: cover;
      border: 2px solid var(--accent);
    }
    .hero-info { flex: 1; min-width: 280px; }
    .hero-info h1 { font-size: 1.6rem; color: #fff; margin-bottom: 0.25rem; }
    .hero-info .role { color: var(--accent); font-weight: 600; font-size: 0.95rem; margin-bottom: 0.5rem; }
    .hero-info .bio { color: var(--text-muted); font-size: 0.85rem; margin-bottom: 1rem; font-family: var(--font-sans); }
    .status-badge {
      display: inline-block;
      font-size: 0.75rem;
      background: rgba(16, 185, 129, 0.1);
      color: var(--accent);
      padding: 0.25rem 0.6rem;
      border-radius: 20px;
      border: 1px solid rgba(16, 185, 129, 0.3);
      margin-bottom: 0.5rem;
    }
    .socials { display: flex; gap: 0.75rem; flex-wrap: wrap; }
    .socials a, .btn {
      color: var(--text);
      text-decoration: none;
      font-size: 0.8rem;
      background: #1c2128;
      border: 1px solid var(--border);
      padding: 0.4rem 0.8rem;
      border-radius: 6px;
      transition: all 0.2s;
    }
    .socials a:hover, .btn:hover { border-color: var(--accent); color: var(--accent); }
    .btn-primary { background: var(--accent); color: #000; font-weight: bold; }
    .btn-primary:hover { background: #34d399; color: #000; }
    section { margin-bottom: 3rem; }
    h2.section-title {
      font-size: 1.1rem;
      color: #fff;
      border-bottom: 1px solid var(--border);
      padding-bottom: 0.5rem;
      margin-bottom: 1.25rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .skills-grid { display: flex; flex-wrap: wrap; gap: 0.5rem; }
    .skill-badge {
      background: var(--card-bg);
      border: 1px solid var(--border);
      padding: 0.35rem 0.75rem;
      border-radius: 6px;
      font-size: 0.8rem;
    }
    .skill-badge .level { color: var(--accent); font-size: 0.7rem; margin-left: 0.3rem; }
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
      gap: 1.25rem;
    }
    .project-card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 1.25rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .project-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.25rem; }
    .project-title { font-size: 1rem; color: #fff; }
    .stars { font-size: 0.75rem; color: #f59e0b; }
    .tagline { font-size: 0.8rem; color: var(--accent); margin-bottom: 0.5rem; }
    .description { font-size: 0.8rem; color: var(--text-muted); font-family: var(--font-sans); margin-bottom: 0.75rem; }
    .metrics { list-style: none; font-size: 0.75rem; color: #d1d5db; margin-bottom: 0.75rem; background: #0e1217; padding: 0.5rem; border-radius: 6px; }
    .tech-stack { display: flex; flex-wrap: wrap; gap: 0.3rem; margin-bottom: 1rem; }
    .tech-tag { font-size: 0.7rem; background: #1c2128; color: var(--text-muted); padding: 0.15rem 0.45rem; border-radius: 4px; }
    .project-links { display: flex; justify-content: space-between; font-size: 0.75rem; border-top: 1px solid var(--border); padding-top: 0.75rem; }
    .project-links a { color: var(--text-muted); text-decoration: none; }
    .project-links a.live-link { color: var(--accent); font-weight: bold; }
    .project-links a:hover { text-decoration: underline; }
    .exp-item { margin-bottom: 1.5rem; padding-left: 1rem; border-left: 2px solid var(--border); }
    .exp-header { display: flex; justify-content: space-between; margin-bottom: 0.3rem; }
    .exp-header h4 { font-size: 0.9rem; color: #fff; }
    .exp-header h4 span { color: var(--accent); }
    .dates { font-size: 0.75rem; color: var(--text-muted); }
    .achievements { list-style: square; padding-left: 1rem; font-size: 0.8rem; color: var(--text-muted); font-family: var(--font-sans); }
    footer { text-align: center; font-size: 0.75rem; color: var(--text-muted); margin-top: 3rem; border-top: 1px solid var(--border); padding-top: 1.5rem; }
  </style>
</head>
<body>
  <div class="container">
    <header class="hero">
      ${personal.avatarUrl ? `<img src="${personal.avatarUrl}" alt="${personal.name}" class="avatar">` : ""}
      <div class="hero-info">
        <span class="status-badge">🟢 ${personal.availability === "available" ? "Open to Work / Freelance" : "Active"}</span>
        <h1>${personal.name}</h1>
        <div class="role">${personal.role}</div>
        <p class="bio">${personal.tagline || personal.bio}</p>
        <div class="socials">
          ${socials.github ? `<a href="${socials.github}" target="_blank" rel="noreferrer">GitHub</a>` : ""}
          ${socials.linkedin ? `<a href="${socials.linkedin}" target="_blank" rel="noreferrer">LinkedIn</a>` : ""}
          ${socials.twitter ? `<a href="${socials.twitter}" target="_blank" rel="noreferrer">Twitter</a>` : ""}
          ${personal.email ? `<a href="mailto:${personal.email}" class="btn-primary">Email Me</a>` : ""}
        </div>
      </div>
    </header>

    <section>
      <h2 class="section-title"># Skills & Technologies</h2>
      <div class="skills-grid">
        ${skillsHtml}
      </div>
    </section>

    <section>
      <h2 class="section-title"># Featured Projects & Repositories</h2>
      <div class="projects-grid">
        ${projectsHtml}
      </div>
    </section>

    <section>
      <h2 class="section-title"># Career Track Record</h2>
      ${experienceHtml}
    </section>

    <footer>
      <p>© ${new Date().getFullYear()} ${personal.name} • Built with CodeFolio CMS</p>
    </footer>
  </div>
</body>
</html>`;
}
