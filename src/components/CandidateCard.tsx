import Link from "next/link";
import type { Candidate } from "@/data/candidates";
import { photoForSlug } from "@/data/photos";
import { Avatar } from "./Avatar";
import { StackTags } from "./StackTags";

export function CandidateCard({ candidate }: { candidate: Candidate }) {
  const photoSrc = photoForSlug(candidate.slug);
  return (
    <Link
      href={`/in/${candidate.slug}`}
      className="group block overflow-hidden rounded-xl border border-border-soft bg-card transition hover:shadow-md"
    >
      <div className="h-14 bg-gradient-to-r from-linkedin to-linkedin-dark" />
      <div className="px-5 pb-5">
        <div className="-mt-9 mb-3">
          <Avatar candidate={candidate} size={72} photoSrc={photoSrc} />
        </div>
        <h2 className="text-lg font-semibold text-foreground group-hover:text-linkedin group-hover:underline">
          {candidate.name}
        </h2>
        <p className="mt-0.5 text-sm text-foreground/80">{candidate.headline}</p>
        <p className="mt-1 flex items-center gap-1 text-sm text-muted">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Z"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.6" />
          </svg>
          {candidate.location}
        </p>

        <div className="mt-3">
          <StackTags stack={candidate.stack} limit={5} />
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-border-soft pt-3 text-xs text-muted">
          <span>Notice: {candidate.noticePeriod}</span>
          <span className="font-medium text-linkedin group-hover:underline">
            View profile →
          </span>
        </div>
      </div>
    </Link>
  );
}
