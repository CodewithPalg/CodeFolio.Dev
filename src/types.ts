export type TemplateId = "terminal" | "minimalist" | "neobrutalist" | "glassmorphic" | "devlink";

export type ColorSchemeId = "emerald" | "cyan" | "amber" | "violet" | "crimson" | "slate" | "indigo";

export type SkillCategory = "Frontend" | "Backend" | "Cloud & DevOps" | "AI & ML" | "Databases" | "Tools & Testing";

export type SkillLevel = "Beginner" | "Intermediate" | "Advanced" | "Expert";

export type AvailabilityStatus = "available" | "open" | "busy";

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  level: SkillLevel;
  icon?: string;
  featured?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
  stars?: number;
  forks?: number;
  metrics?: string[];
  featured: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  achievements: string[];
  techStack: string[];
}

export interface ArticleItem {
  id: string;
  title: string;
  publication: string;
  url: string;
  date: string;
  readTime: string;
  summary: string;
  tags: string[];
}

export interface AwardItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  description: string;
  url?: string;
}

export interface SocialLinks {
  github?: string;
  linkedin?: string;
  twitter?: string;
  email?: string;
  devto?: string;
  leetcode?: string;
  hashnode?: string;
  youtube?: string;
  personalWebsite?: string;
  resumeUrl?: string;
  discord?: string;
}

export interface SectionVisibility {
  hero: boolean;
  about: boolean;
  skills: boolean;
  projects: boolean;
  experience: boolean;
  articles: boolean;
  awards: boolean;
  contact: boolean;
}

export interface ThemeConfig {
  templateId: TemplateId;
  colorScheme: ColorSchemeId;
  darkMode: boolean;
  fontFamily: "mono" | "sans" | "serif" | "grotesk";
  cardRadius: "none" | "sm" | "md" | "lg" | "full";
  density: "compact" | "comfortable" | "spacious";
  showGithubStats: boolean;
  showVisitorCounter: boolean;
  sectionVisibility: SectionVisibility;
}

export interface PortfolioData {
  personal: {
    name: string;
    username: string;
    role: string;
    tagline: string;
    location: string;
    availability: AvailabilityStatus;
    email: string;
    avatarUrl: string;
    bio: string;
    aboutMarkdown: string;
    yearsOfExperience: string;
  };
  socials: SocialLinks;
  skills: SkillItem[];
  projects: ProjectItem[];
  experiences: ExperienceItem[];
  articles: ArticleItem[];
  awards: AwardItem[];
  theme: ThemeConfig;
}

export interface GitHubRepo {
  id: string;
  name: string;
  description: string;
  html_url: string;
  homepage: string;
  language: string;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
  updated_at: string;
}

export interface PortfolioAuditResult {
  overallScore: number;
  rating: string;
  summary: string;
  strengths: string[];
  actionableTips: { area: string; suggestion: string }[];
  keywordSuggestions: string[];
}
