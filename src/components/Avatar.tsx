import Image from "next/image";
import type { Candidate } from "@/data/candidates";

function initials(name: string): string {
  return name
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

/** Deterministic pleasant background color derived from the name. */
function colorFor(name: string): string {
  const palette = [
    "#0a66c2",
    "#3f6b9c",
    "#5a7d8c",
    "#7a5c9e",
    "#b96a5c",
    "#4d7a6a",
    "#8c5a5a",
    "#6a6a8c",
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return palette[Math.abs(hash) % palette.length];
}

export function Avatar({
  candidate,
  size = 72,
  photoSrc,
}: {
  candidate: Candidate;
  size?: number;
  /** Resolved photo URL. Falls back to candidate.photo, then initials. */
  photoSrc?: string | null;
}) {
  const { name } = candidate;
  const photo = photoSrc ?? candidate.photo ?? null;

  if (photo) {
    return (
      <Image
        src={photo}
        alt={name}
        width={size}
        height={size}
        className="rounded-full object-cover ring-4 ring-white"
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <div
      className="flex items-center justify-center rounded-full font-semibold text-white ring-4 ring-white select-none"
      style={{
        width: size,
        height: size,
        background: colorFor(name),
        fontSize: size * 0.36,
      }}
      aria-label={name}
    >
      {initials(name)}
    </div>
  );
}
