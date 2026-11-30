import { NextResponse } from "next/server";
import { FALLBACK_GITHUB_REPOS, PROFILE } from "@/data/portfolio";

export const revalidate = 1800; // Cache for 30 minutes

export async function GET() {
  const username = PROFILE.githubUsername;
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "satwika-portfolio-app",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [reposRes, eventsRes] = await Promise.all([
      fetch(
        `https://api.github.com/users/${username}/repos?sort=updated&per_page=6&type=owner`,
        { headers, next: { revalidate: 1800 } }
      ),
      fetch(
        `https://api.github.com/users/${username}/events/public?per_page=5`,
        { headers, next: { revalidate: 1800 } }
      ),
    ]);

    if (!reposRes.ok) {
      return NextResponse.json(
        {
          repos: FALLBACK_GITHUB_REPOS,
          events: [],
          source: "fallback",
          message: `GitHub API returned status ${reposRes.status}`,
        },
        { status: 200 }
      );
    }

    const reposData = await reposRes.json();
    const eventsData = eventsRes.ok ? await eventsRes.json() : [];

    const repos = Array.isArray(reposData)
      ? reposData
          .filter((r) => !r.fork)
          .slice(0, 6)
          .map((r) => ({
            id: r.id,
            name: r.name,
            description: r.description,
            html_url: r.html_url,
            language: r.language,
            stargazers_count: r.stargazers_count,
            forks_count: r.forks_count,
            updated_at: r.updated_at,
            topics: Array.isArray(r.topics) ? r.topics.slice(0, 4) : [],
          }))
      : FALLBACK_GITHUB_REPOS;

    const events = Array.isArray(eventsData)
      ? eventsData.slice(0, 4).map((ev) => ({
          id: ev.id,
          type: ev.type,
          repo: ev.repo?.name ?? "",
          created_at: ev.created_at,
        }))
      : [];

    return NextResponse.json({
      repos: repos.length > 0 ? repos : FALLBACK_GITHUB_REPOS,
      events,
      source: "github-api",
    });
  } catch {
    return NextResponse.json(
      {
        repos: FALLBACK_GITHUB_REPOS,
        events: [],
        source: "fallback",
        message: "Unable to reach GitHub API; showing verified fallback data.",
      },
      { status: 200 }
    );
  }
}
