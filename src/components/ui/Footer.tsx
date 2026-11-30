import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-[#E5E2DC] bg-[#F7F6F2] py-10">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-display text-sm font-bold text-[#191919]">
            {PROFILE.fullName}
          </p>
          <p className="mt-0.5 font-mono text-xs text-[#737373]">
            {PROFILE.introLabel} · {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 font-mono text-xs text-[#737373]">
          <a
            href={`mailto:${PROFILE.email}`}
            className="transition-colors hover:text-[#191919]"
          >
            {PROFILE.email}
          </a>
          <a
            href={`tel:+${PROFILE.phoneDigits}`}
            className="transition-colors hover:text-[#191919]"
          >
            {PROFILE.phone}
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#191919]"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#191919]"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
