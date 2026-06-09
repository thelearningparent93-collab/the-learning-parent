export default function BookCard({ title, genre, teaser, coverUrl, expectedSeason }) {
  return (
    <article className="group flex flex-col">
      {/* Cover */}
      <div className="relative aspect-[2/3] overflow-hidden rounded-sm shadow-card transition-shadow duration-300 ease-out group-hover:shadow-card-hover">
        <img
          src={coverUrl}
          alt={`${title} book cover placeholder`}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
        {/* Depth overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        {/* Coming Soon badge */}
        <div className="absolute bottom-4 left-4">
          <span className="inline-flex items-center gap-1.5 rounded-sm border border-brand-accent/40 bg-brand-bg/90 px-3 py-1 font-body text-xs tracking-widest text-brand-accent uppercase">
            Coming Soon
          </span>
        </div>
      </div>

      {/* Meta */}
      <div className="mt-5 flex flex-col gap-1.5">
        <p className="font-body text-xs tracking-widest text-brand-accent uppercase">
          {genre}
        </p>
        <h3 className="font-display text-xl text-brand-ink leading-snug">
          {title}
        </h3>
        <p className="font-body text-sm text-brand-ink-muted" style={{ lineHeight: '1.7' }}>
          {teaser}
        </p>
        <p className="mt-1 font-body text-xs italic text-brand-ink-muted/60">
          Expected: {expectedSeason}
        </p>
      </div>
    </article>
  )
}
