import { books } from '../data/books.js'
import BookCard from './BookCard.jsx'

export default function UpcomingReleases() {
  return (
    <section
      id="releases"
      aria-label="Upcoming ebook releases"
      className="bg-brand-surface py-30"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16 text-center">
          <p className="font-body text-xs tracking-widest text-brand-accent uppercase mb-4">
            Coming Soon
          </p>
          <h2 className="font-display text-display-lg text-brand-ink">
            Upcoming Releases
          </h2>
          <p className="mt-4 font-body text-brand-ink-muted max-w-lg mx-auto" style={{ lineHeight: '1.7' }}>
            Our first ebooks are in the works — each one crafted to give parents practical, meaningful guidance for the journey ahead.
          </p>
        </div>

        {/* Book grid */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {books.map((book) => (
            <BookCard
              key={book.id}
              title={book.title}
              genre={book.genre}
              teaser={book.teaser}
              coverUrl={book.coverUrl}
              expectedSeason={book.expectedSeason}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
