"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, RefreshCw } from "lucide-react";
import {
  FALLBACK_GITHUB_REPOS,
  GitHubRepoItem,
  PROFILE,
} from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface GitHubEventItem {
  id: string;
  type: string;
  repo: string;
  created_at: string;
}

function formatEventType(type: string) {
  return type.replace(/Event$/, "").replace(/([A-Z])/g, " $1").trim();
}

export function GitHubSection() {
  const [repos, setRepos] = useState<GitHubRepoItem[]>([]);
  const [events, setEvents] = useState<GitHubEventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState<"github-api" | "fallback">("github-api");
  const [errorNote, setErrorNote] = useState<string | null>(null);

  const fetchGitHub = async () => {
    setLoading(true);
    setErrorNote(null);
    try {
      const res = await fetch("/api/github");
      if (!res.ok) throw new Error("Failed to load GitHub data");
      const data = await res.json();
      setRepos(data.repos ?? FALLBACK_GITHUB_REPOS);
      setEvents(data.events ?? []);
      setSource(data.source ?? "github-api");
      if (data.message) setErrorNote(data.message);
    } catch {
      setRepos(FALLBACK_GITHUB_REPOS);
      setEvents([]);
      setSource("fallback");
      setErrorNote("Live GitHub feed unavailable; showing verified repository.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGitHub();
  }, []);

  return (
    <section
      id="github"
      className="border-b border-[#E5E2DC] bg-[#F7F6F2] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading
            index="05"
            label="Open Source"
            title="Public GitHub repositories."
            description="Fetched directly from GitHub's official REST API."
            className="mb-0 border-b-0 pb-0 md:mb-0"
          />

          <div className="flex items-center gap-3 self-start md:self-auto">
            <button
              type="button"
              onClick={fetchGitHub}
              disabled={loading}
              aria-label="Refresh GitHub repositories"
              className="inline-flex items-center gap-2 rounded-md border border-[#E5E2DC] bg-white px-3.5 py-2 font-mono text-xs text-[#191919] transition-colors hover:border-[#191919] disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#191919] bg-[#191919] px-3.5 py-2 font-mono text-xs text-[#F7F6F2] transition-colors hover:border-[#A85D43] hover:bg-[#A85D43]"
            >
              @{PROFILE.githubUsername}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-[#E5E2DC] pt-8">
          {errorNote && source === "fallback" && (
            <div className="mb-6 rounded-md border border-[#E5E2DC] bg-white px-4 py-2.5 font-mono text-xs text-[#737373]">
              {errorNote}
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {loading
              ? Array.from({ length: 3 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-44 animate-pulse rounded-lg border border-[#E5E2DC] bg-white p-6"
                  >
                    <div className="h-4 w-1/2 rounded bg-[#E5E2DC]" />
                    <div className="mt-4 h-3 w-full rounded bg-[#F7F6F2]" />
                    <div className="mt-2 h-3 w-4/5 rounded bg-[#F7F6F2]" />
                  </div>
                ))
              : repos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-lg border border-[#E5E2DC] bg-white p-6 transition-colors duration-200 hover:border-[#191919]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-base font-bold text-[#191919] transition-colors group-hover:text-[#A85D43]">
                          {repo.name}
                        </h3>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#737373] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#191919]" />
                      </div>
                      <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-[#737373]">
                        {repo.description ||
                          "Public repository on GitHub. View source code and documentation."}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#E5E2DC] pt-3 font-mono text-[11px] text-[#737373]">
                      <span>{repo.language || "Repository"}</span>
                      <div className="flex items-center gap-3">
                        {typeof repo.stargazers_count === "number" && (
                          <span>Stars: {repo.stargazers_count}</span>
                        )}
                        {typeof repo.forks_count === "number" && (
                          <span>Forks: {repo.forks_count}</span>
                        )}
                      </div>
                    </div>
                  </a>
                ))}
          </div>

          {!loading && events.length > 0 && (
            <div className="mt-8 rounded-lg border border-[#E5E2DC] bg-white p-5">
              <p className="mb-3 font-mono text-xs uppercase tracking-wider text-[#737373]">
                Recent Public Activity
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {events.map((ev) => (
                  <div
                    key={ev.id}
                    className="flex items-center justify-between rounded border border-[#E5E2DC] bg-[#F7F6F2] px-3.5 py-2 font-mono text-[11px]"
                  >
                    <span className="truncate text-[#191919]">
                      <span className="text-[#A85D43]">
                        {formatEventType(ev.type)}
                      </span>{" "}
                      · {ev.repo}
                    </span>
                    <span className="ml-2 shrink-0 text-[#737373]">
                      {new Date(ev.created_at).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
