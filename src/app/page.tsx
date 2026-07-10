import { candidates } from "@/data/candidates";
import { CandidateCard } from "@/components/CandidateCard";
import { Header } from "@/components/Header";

export default function Home() {
  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-foreground">Engineers Pool</h1>
          <p className="mt-1 text-muted">{candidates.length} engineers</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {candidates.map((c) => (
            <CandidateCard key={c.id} candidate={c} />
          ))}
        </div>
      </main>

      <footer className="border-t border-border-soft bg-white py-6">
        <div className="mx-auto max-w-5xl px-4 text-sm text-muted">
          TalentIn · Engineers Pool
        </div>
      </footer>
    </>
  );
}
