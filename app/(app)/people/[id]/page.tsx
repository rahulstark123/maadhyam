import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, MessageCircle, Star } from "lucide-react";
import { Avatar, VerifiedBadge } from "@/components/app/avatar";
import { formatDate } from "@/lib/format";
import { REVIEWS, VERIFICATION_STEPS } from "@/lib/community-data";
import { CURRENT_USER_ID, getPerson, getProfile } from "@/lib/mock-data";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const person = id === CURRENT_USER_ID ? getProfile() : getPerson(id);
  return { title: person?.name ?? "Profile" };
}

export default async function PersonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const isMe = id === CURRENT_USER_ID;
  const profile = isMe ? getProfile() : null;
  const person = profile ?? getPerson(id);
  if (!person) notFound();

  const reviews = REVIEWS.filter((r) => r.subjectId === id);
  const average = reviews.length ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : person.rating;
  const idVerified = isMe ? VERIFICATION_STEPS.find((s) => s.key === "id")?.status === "verified" : true;

  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-[2rem] bg-[#6d28d9] p-6 text-white shadow-2xl shadow-primary/25 sm:p-10">
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-center gap-5">
            <Avatar name={person.name} id={person.id} size="lg" />
            <div>
              <p className="text-xs font-bold tracking-widest uppercase text-white/80">{isMe ? "Your public profile" : "Helper"}</p>
              <h1 className="mt-1 font-display text-4xl font-extrabold tracking-[-0.03em]">{person.name}</h1>
              <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-white/85">
                <MapPin className="size-4" aria-hidden="true" />
                {person.area}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {idVerified && <VerifiedBadge />}
            {!isMe && (
              <Link href="/messages" className="btn-chunky inline-flex h-12 items-center gap-2 rounded-2xl bg-sun px-5 text-sm font-bold text-[#1d1640] shadow-[0_5px_0_#c99410]">
                <MessageCircle className="size-4" aria-hidden="true" />
                Message
              </Link>
            )}
          </div>
        </div>
      </section>

      <section aria-label="Summary" className="grid grid-cols-3 gap-4">
        <div className="card-pop rounded-3xl border-2 border-border bg-card p-5">
          <p className="text-xs font-bold tracking-wider uppercase opacity-80">Rating</p>
          <p className="mt-2 flex items-center gap-2 font-mono text-2xl font-bold">
            <Star className="size-5 fill-current" aria-hidden="true" />
            {average.toFixed(1)}
          </p>
        </div>
        <div className="card-pop rounded-3xl border-2 border-border bg-card p-5">
          <p className="text-xs font-bold tracking-wider uppercase opacity-80">Tasks done</p>
          <p className="mt-2 font-mono text-2xl font-bold">{person.completedTasks}</p>
        </div>
        <div className="card-pop rounded-3xl border-2 border-border bg-card p-5">
          <p className="text-xs font-bold tracking-wider uppercase opacity-80">Reviews</p>
          <p className="mt-2 font-mono text-2xl font-bold">{reviews.length}</p>
        </div>
      </section>

      {profile && (
        <section aria-labelledby="about-heading" className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border-2 border-border bg-card p-6 sm:p-8">
            <h2 id="about-heading" className="font-display text-xl font-extrabold">
              About
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{profile.bio}</p>
          </div>
          <div className="rounded-3xl border-2 border-border bg-card p-6 sm:p-8">
            <h2 className="font-display text-xl font-extrabold">Skills</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {profile.skills.map((s) => (
                <li key={s} className="rounded-full bg-tint-lilac px-3 py-1.5 text-sm font-bold text-foreground">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section aria-labelledby="reviews-heading" className="space-y-4">
        <h2 id="reviews-heading" className="font-display text-2xl font-extrabold tracking-[-0.02em]">
          Reviews
        </h2>
        {reviews.length === 0 ? (
          <p className="rounded-3xl border-2 border-dashed border-border p-8 text-center text-muted-foreground">No reviews yet. Reviews appear after a finished task.</p>
        ) : (
          <ul className="grid gap-4 md:grid-cols-2">
            {reviews.map((r) => {
              const author = getPerson(r.authorId) ?? getProfile();
              return (
                <li key={r.id} className="card-pop rounded-3xl border-2 border-border bg-card p-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-bold">{author.name}</p>
                    <span className="flex gap-0.5 text-sun" aria-label={`${r.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`size-4 ${i < r.rating ? "fill-current" : "opacity-25"}`} aria-hidden="true" />
                      ))}
                    </span>
                  </div>
                  <p className="mt-3 leading-relaxed text-muted-foreground">“{r.text}”</p>
                  <time dateTime={r.date} className="mt-3 block text-xs font-semibold text-muted-foreground">
                    {formatDate(r.date)}
                  </time>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
