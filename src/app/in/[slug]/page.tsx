import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { candidates, getCandidate } from "@/data/candidates";
import { photoForSlug } from "@/data/photos";
import { Avatar } from "@/components/Avatar";
import { StackTags } from "@/components/StackTags";
import { Header } from "@/components/Header";

export function generateStaticParams() {
  return candidates.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = getCandidate(slug);
  if (!c) return { title: "Not found" };
  return { title: `${c.name} — ${c.headline}` };
}

function InfoRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-0.5 py-2 sm:flex-row sm:gap-4">
      <span className="w-32 shrink-0 text-sm font-medium text-muted">{label}</span>
      <span className="text-sm text-foreground break-words">{children}</span>
    </div>
  );
}

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = getCandidate(slug);
  if (!c) notFound();

  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6">
        <Link
          href="/"
          className="mb-4 inline-flex items-center gap-1 text-sm text-linkedin hover:underline"
        >
          ← Back to engineers pool
        </Link>

        {/* Profile header card */}
        <section className="overflow-hidden rounded-xl border border-border-soft bg-card">
          <div className="h-28 bg-gradient-to-r from-linkedin to-linkedin-dark" />
          <div className="px-6 pb-6">
            <div className="-mt-14 mb-3">
              <Avatar candidate={c} size={112} photoSrc={photoForSlug(c.slug)} />
            </div>
            <h1 className="text-2xl font-semibold text-foreground">{c.name}</h1>
            <p className="mt-1 text-foreground/80">{c.headline}</p>
            <p className="mt-1 text-sm text-muted">{c.location}</p>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={c.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-linkedin px-5 py-1.5 text-sm font-semibold text-white transition hover:bg-linkedin-dark"
              >
                View CV
              </a>
              <a
                href={c.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-linkedin px-5 py-1.5 text-sm font-semibold text-linkedin transition hover:bg-[#eef3f8]"
              >
                ▶ Watch intro video
              </a>
              {c.linkedin && (
                <a
                  href={c.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-border-soft px-5 py-1.5 text-sm font-semibold text-foreground transition hover:bg-[#f0efeb]"
                >
                  LinkedIn ↗
                </a>
              )}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="mt-5 rounded-xl border border-border-soft bg-card p-6">
          <h2 className="mb-2 text-lg font-semibold text-foreground">Contact</h2>
          <div className="divide-y divide-border-soft">
            <InfoRow label="Email">
              <a href={`mailto:${c.email}`} className="text-linkedin hover:underline">
                {c.email}
              </a>
            </InfoRow>
            <InfoRow label="Phone">
              <a href={`tel:${c.phone.replace(/[^\d+]/g, "")}`} className="hover:underline">
                {c.phone}
              </a>
            </InfoRow>
            <InfoRow label="Telegram">
              <a
                href={`https://t.me/${c.telegram.replace(/^@/, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-linkedin hover:underline"
              >
                {c.telegram.startsWith("@") ? c.telegram : `@${c.telegram}`}
              </a>
            </InfoRow>
            <InfoRow label="Notice period">{c.noticePeriod}</InfoRow>
            <InfoRow label="LinkedIn">
              {c.linkedin ? (
                <a
                  href={c.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-linkedin hover:underline"
                >
                  {c.linkedin.replace("https://www.", "")}
                </a>
              ) : (
                <span className="text-muted">
                  {c.linkedinNote ?? "Not available"}
                </span>
              )}
            </InfoRow>
          </div>
        </section>

        {/* Tech stack */}
        <section className="mt-5 rounded-xl border border-border-soft bg-card p-6">
          <h2 className="mb-3 text-lg font-semibold text-foreground">Tech stack</h2>
          <StackTags stack={c.stack} />
        </section>
      </main>

      <footer className="border-t border-border-soft bg-white py-6">
        <div className="mx-auto max-w-3xl px-4 text-sm text-muted">
          TalentIn · Engineers Pool
        </div>
      </footer>
    </>
  );
}
