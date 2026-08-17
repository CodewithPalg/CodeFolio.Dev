import { useState } from "react";
import { PortfolioData, ProjectItem, GitHubRepo } from "../../types";
import {
  Github,
  Search,
  Check,
  Star,
  GitFork,
  ArrowDownToLine,
  Loader2,
  ExternalLink,
  AlertCircle,
  Sparkles,
} from "lucide-react";

interface GitHubImporterProps {
  data: PortfolioData;
  onImportProjects: (newProjects: ProjectItem[]) => void;
  onSyncProfile: (ghUser: any) => void;
  onClose: () => void;
}

export default function GitHubImporter({
  data,
  onImportProjects,
  onSyncProfile,
  onClose,
}: GitHubImporterProps) {
  const [username, setUsername] = useState(data.personal.username.replace("@", "") || "shadcn");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ghUser, setGhUser] = useState<any | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [selectedRepoIds, setSelectedRepoIds] = useState<Set<string>>(new Set());

  const fetchGitHubData = async (userToFetch?: string) => {
    const target = (userToFetch || username).trim();
    if (!target) return;

    setLoading(true);
    setError(null);

    try {
      // 1. Fetch User Profile
      const userRes = await fetch(`/api/github/user/${encodeURIComponent(target)}`);
      if (!userRes.ok) {
        throw new Error(userRes.status === 404 ? `User "@${target}" not found on GitHub` : "Failed to fetch GitHub profile");
      }
      const userData = await userRes.json();
      setGhUser(userData);

      // 2. Fetch Repositories
      const reposRes = await fetch(`/api/github/repos/${encodeURIComponent(target)}`);
      if (!reposRes.ok) {
        throw new Error("Failed to fetch GitHub repositories");
      }
      const reposData = await reposRes.json();
      const fetchedRepos = reposData.repos || [];
      setRepos(fetchedRepos);

      // Auto-select top 4 repos with stars or active updates
      const initialSelected = new Set<string>();
      fetchedRepos.slice(0, 4).forEach((r: GitHubRepo) => initialSelected.add(r.id));
      setSelectedRepoIds(initialSelected);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to fetch GitHub data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const toggleRepoSelection = (id: string) => {
    setSelectedRepoIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const selectAll = () => {
    if (selectedRepoIds.size === repos.length) {
      setSelectedRepoIds(new Set());
    } else {
      setSelectedRepoIds(new Set(repos.map((r) => r.id)));
    }
  };

  const handleImport = () => {
    const selected = repos.filter((r) => selectedRepoIds.has(r.id));
    if (selected.length === 0) return;

    const formattedProjects: ProjectItem[] = selected.map((r) => {
      const techStack: string[] = [];
      if (r.language) techStack.push(r.language);
      if (Array.isArray(r.topics)) {
        r.topics.slice(0, 4).forEach((t) => {
          if (!techStack.includes(t)) techStack.push(t);
        });
      }
      if (techStack.length === 0) techStack.push("TypeScript");

      return {
        id: `gh-${r.id}`,
        title: r.name,
        tagline: r.description ? r.description.slice(0, 60) + (r.description.length > 60 ? "..." : "") : "Open source repository",
        description: r.description || `Open source project developed by @${username}. Built with modern developer tooling and clean architecture.`,
        techStack,
        githubUrl: r.html_url,
        liveUrl: r.homepage || undefined,
        stars: r.stargazers_count,
        forks: r.forks_count,
        metrics: r.stargazers_count > 0 ? [`⭐ ${r.stargazers_count} GitHub Stars`, `🔀 ${r.forks_count} Forks`] : ["⚡ Production Ready Codebase"],
        featured: r.stargazers_count > 10,
      };
    });

    onImportProjects(formattedProjects);
    if (ghUser) {
      onSyncProfile(ghUser);
    }
    onClose();
  };

  return (
    <div className="space-y-5">
      {/* Header Search Form */}
      <div className="space-y-2">
        <label className="block text-xs font-bold text-neutral-300">
          Enter GitHub Username
        </label>
        <div className="flex gap-2">
          <div className="flex-1 flex items-center bg-neutral-900 border border-neutral-800 rounded-lg overflow-hidden focus-within:border-emerald-500">
            <span className="pl-3 text-neutral-500 font-mono text-xs">github.com/</span>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && fetchGitHubData()}
              placeholder="e.g. torvalds, shadcn, alexrivera-dev"
              className="w-full px-2 py-2 bg-transparent outline-none text-xs text-white font-mono"
            />
          </div>
          <button
            onClick={() => fetchGitHubData()}
            disabled={loading || !username.trim()}
            className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-neutral-950 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
          >
            {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Search className="w-3.5 h-3.5" />}
            Fetch Repos
          </button>
        </div>

        {/* Quick demo handles */}
        <div className="flex items-center gap-2 text-[11px] text-neutral-500">
          <span>Try:</span>
          {["shadcn", "gaearon", "sindresorhus", "t3dotgg"].map((demo) => (
            <button
              key={demo}
              type="button"
              onClick={() => {
                setUsername(demo);
                fetchGitHubData(demo);
              }}
              className="text-emerald-400/80 hover:text-emerald-300 hover:underline cursor-pointer font-mono"
            >
              @{demo}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* User Card Preview */}
      {ghUser && (
        <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={ghUser.avatar_url}
              alt={ghUser.name}
              className="w-12 h-12 rounded-xl object-cover border border-neutral-700"
              referrerPolicy="no-referrer"
            />
            <div>
              <div className="text-sm font-bold text-white flex items-center gap-2">
                {ghUser.name}
                <span className="text-xs text-emerald-400 font-mono">@{ghUser.login}</span>
              </div>
              <p className="text-xs text-neutral-400 line-clamp-1">{ghUser.bio || "GitHub Engineer"}</p>
              <div className="flex items-center gap-3 text-[11px] text-neutral-500 mt-0.5 font-mono">
                <span>{ghUser.public_repos} Public Repos</span>
                <span>•</span>
                <span>{ghUser.followers} Followers</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onSyncProfile(ghUser)}
            className="px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            Apply Bio & Avatar
          </button>
        </div>
      )}

      {/* Repositories Selection List */}
      {repos.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="text-xs font-bold text-neutral-300">
              Select Repositories to Import ({selectedRepoIds.size} selected)
            </div>
            <button
              onClick={selectAll}
              className="text-[11px] text-emerald-400 hover:underline cursor-pointer font-mono"
            >
              {selectedRepoIds.size === repos.length ? "Deselect All" : "Select All"}
            </button>
          </div>

          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {repos.map((repo) => {
              const isSelected = selectedRepoIds.has(repo.id);
              return (
                <div
                  key={repo.id}
                  onClick={() => toggleRepoSelection(repo.id)}
                  className={`p-3 rounded-lg border text-left transition-all cursor-pointer flex items-start justify-between gap-3 ${
                    isSelected
                      ? "bg-emerald-500/10 border-emerald-500/50"
                      : "bg-neutral-900/60 border-neutral-800 hover:border-neutral-700"
                  }`}
                >
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-white">{repo.name}</span>
                      {repo.language && (
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-neutral-800 text-neutral-300 font-mono">
                          {repo.language}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-neutral-400 line-clamp-1">{repo.description}</p>
                    <div className="flex items-center gap-3 text-[10px] text-neutral-500 font-mono">
                      {repo.stargazers_count > 0 && (
                        <span className="flex items-center gap-0.5 text-amber-400">
                          <Star className="w-3 h-3 fill-amber-400" />
                          {repo.stargazers_count}
                        </span>
                      )}
                      {repo.forks_count > 0 && (
                        <span className="flex items-center gap-0.5">
                          <GitFork className="w-3 h-3" />
                          {repo.forks_count}
                        </span>
                      )}
                    </div>
                  </div>

                  <div
                    className={`w-5 h-5 rounded flex items-center justify-center border transition-colors ${
                      isSelected
                        ? "bg-emerald-500 border-emerald-500 text-neutral-950"
                        : "border-neutral-700 bg-neutral-800"
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-3 border-t border-neutral-800 flex items-center justify-between">
            <button
              onClick={onClose}
              className="px-3 py-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-400 text-xs font-semibold transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleImport}
              disabled={selectedRepoIds.size === 0}
              className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-neutral-950 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ArrowDownToLine className="w-3.5 h-3.5" />
              Import {selectedRepoIds.size} Repositories
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
