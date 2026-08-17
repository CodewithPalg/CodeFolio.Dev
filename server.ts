import express, { Request, Response } from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

let aiClient: GoogleGenAI | null = null;
function getAI(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "5mb" }));

  // API: Health check
  app.get("/api/health", (_req: Request, res: Response) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // API: GitHub User Proxy
  app.get("/api/github/user/:username", async (req: Request, res: Response) => {
    const { username } = req.params;
    try {
      const ghRes = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers: {
          "User-Agent": "CodeFolio-App",
          Accept: "application/vnd.github.v3+json",
        },
      });

      if (!ghRes.ok) {
        return res.status(ghRes.status).json({
          error: ghRes.status === 404 ? "GitHub user not found" : "Failed to fetch GitHub profile",
        });
      }

      const data = await ghRes.json();
      res.json({
        login: data.login,
        name: data.name || data.login,
        bio: data.bio || "",
        avatar_url: data.avatar_url,
        html_url: data.html_url,
        blog: data.blog || "",
        location: data.location || "",
        public_repos: data.public_repos || 0,
        followers: data.followers || 0,
        twitter_username: data.twitter_username || "",
        company: data.company || "",
      });
    } catch (error: any) {
      console.error("GitHub user fetch error:", error);
      res.status(500).json({ error: "Internal server error fetching GitHub user" });
    }
  });

  // API: GitHub Repos Proxy
  app.get("/api/github/repos/:username", async (req: Request, res: Response) => {
    const { username } = req.params;
    try {
      const ghRes = await fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=30`,
        {
          headers: {
            "User-Agent": "CodeFolio-App",
            Accept: "application/vnd.github.v3+json",
          },
        }
      );

      if (!ghRes.ok) {
        return res.status(ghRes.status).json({
          error: ghRes.status === 404 ? "GitHub repos not found" : "Failed to fetch GitHub repos",
        });
      }

      const repos = await ghRes.json();
      const formatted = (Array.isArray(repos) ? repos : [])
        .filter((r: any) => !r.fork)
        .map((r: any) => ({
          id: String(r.id),
          name: r.name,
          description: r.description || "Open-source developer project",
          html_url: r.html_url,
          homepage: r.homepage || "",
          language: r.language || "TypeScript",
          stargazers_count: r.stargazers_count || 0,
          forks_count: r.forks_count || 0,
          topics: r.topics || [],
          updated_at: r.updated_at,
        }));

      res.json({ repos: formatted });
    } catch (error: any) {
      console.error("GitHub repos fetch error:", error);
      res.status(500).json({ error: "Internal server error fetching GitHub repos" });
    }
  });

  // API: Gemini Bio Generator
  app.post("/api/gemini/generate-bio", async (req: Request, res: Response) => {
    try {
      const ai = getAI();
      if (!ai) {
        return res.status(500).json({
          error: "Gemini API key is not configured. Please ensure GEMINI_API_KEY is present.",
        });
      }

      const { name, role, skills, experienceYears, tone, highlights } = req.body;

      const prompt = `You are an elite tech recruiter and developer branding consultant.
Generate 3 distinct developer portfolio bios for:
Name: ${name || "Developer"}
Role / Title: ${role || "Full Stack Software Engineer"}
Key Skills: ${Array.isArray(skills) ? skills.join(", ") : skills || "React, TypeScript, Node.js"}
Years of Experience: ${experienceYears || "3+"}
Tone preference: ${tone || "impactful & modern"}
Career Highlights / Passions: ${highlights || "building scalable web applications and open source tools"}

Provide response in JSON format with an array of 3 options:
1. "punchy": A concise 1-2 sentence bio for quick impact (Hero section / Linktree style).
2. "story": A compelling 3-4 sentence narrative covering background, technical focus, and what drives them.
3. "recruiter": An accomplishment-oriented bio focusing on problem-solving, scale, metrics, and business value.

Return strictly valid JSON with the format:
{
  "options": [
    { "type": "punchy", "title": "Punchy & Direct", "text": "..." },
    { "type": "story", "title": "Developer Story", "text": "..." },
    { "type": "recruiter", "title": "High-Impact Recruiter Hook", "text": "..." }
  ],
  "tagline": "A crisp 6-10 word personal headline"
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      const text = response.text || "{}";
      const parsed = JSON.parse(text);
      res.json(parsed);
    } catch (error: any) {
      console.error("Bio generation error:", error);
      res.status(500).json({ error: error.message || "Failed to generate bio" });
    }
  });

  // API: Gemini Project Description & Impact Enhancer
  app.post("/api/gemini/enhance-project", async (req: Request, res: Response) => {
    try {
      const ai = getAI();
      if (!ai) {
        return res.status(500).json({
          error: "Gemini API key is not configured.",
        });
      }

      const { title, rawDescription, techStack, githubUrl } = req.body;

      const prompt = `You are a staff engineer and resume coach. Enhance this developer project for a high-converting developer portfolio:
Project Title: ${title || "Project"}
Raw Description / Notes: ${rawDescription || "A web application"}
Tech Stack: ${Array.isArray(techStack) ? techStack.join(", ") : techStack || "TypeScript"}
GitHub Repo / Context: ${githubUrl || "N/A"}

Create an enhanced portfolio card entry with:
1. "tagline": Punchy 1-sentence description (max 15 words) that explains what it does and why it matters.
2. "detailedDescription": A polished 2-3 sentence overview highlighting architecture, performance, and key engineering features.
3. "impactBullets": 3 STAR-method bullet points with realistic quantifiable achievements, metrics, or technical problem-solving highlights (e.g. "Engineered real-time sync with WebSockets reducing message latency by 45%").
4. "suggestedTags": Array of 4-6 modern tech tags.

Return strictly valid JSON:
{
  "tagline": "...",
  "detailedDescription": "...",
  "impactBullets": ["...", "...", "..."],
  "suggestedTags": ["..."]
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      const text = response.text || "{}";
      const parsed = JSON.parse(text);
      res.json(parsed);
    } catch (error: any) {
      console.error("Project enhancement error:", error);
      res.status(500).json({ error: error.message || "Failed to enhance project" });
    }
  });

  // API: Gemini Portfolio Review & Audit
  app.post("/api/gemini/audit-portfolio", async (req: Request, res: Response) => {
    try {
      const ai = getAI();
      if (!ai) {
        return res.status(500).json({
          error: "Gemini API key is not configured.",
        });
      }

      const { portfolioData } = req.body;

      const prompt = `Analyze this developer's portfolio CMS data and act as a Principal Engineer / Engineering Director conducting a resume and portfolio audit.

Portfolio Data:
${JSON.stringify(portfolioData, null, 2)}

Provide an honest, actionable review in JSON:
{
  "overallScore": 88, // integer 0-100
  "rating": "Strong Candidate" | "Needs Polish" | "Exceptional",
  "summary": "2-3 sentence evaluation of the portfolio's recruiter impact, technical credibility, and presentation",
  "strengths": ["...", "...", "..."],
  "actionableTips": [
    { "area": "Projects" | "Skills" | "Bio" | "Experience" | "Links", "suggestion": "..." }
  ],
  "keywordSuggestions": ["...", "...", "..."]
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      const text = response.text || "{}";
      const parsed = JSON.parse(text);
      res.json(parsed);
    } catch (error: any) {
      console.error("Portfolio audit error:", error);
      res.status(500).json({ error: error.message || "Failed to audit portfolio" });
    }
  });

  // Vite middleware for development vs static in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`CodeFolio Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
