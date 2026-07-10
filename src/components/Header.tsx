import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-border-soft bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-5xl items-center gap-3 px-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded bg-linkedin text-lg font-bold text-white">
            in
          </span>
          <span className="text-lg font-semibold text-linkedin">TalentIn</span>
        </Link>
        <div className="ml-auto text-sm text-muted">Engineers Pool</div>
      </div>
    </header>
  );
}
