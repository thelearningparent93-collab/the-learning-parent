export default function About() {
  return (
    <section
      id="about"
      aria-label="About The Learning Parent"
      className="bg-brand-bg py-30"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-10 text-center">
          <p className="font-body text-xs tracking-widest text-brand-accent uppercase mb-4">
            Our Story
          </p>
          <h2 className="font-display text-display-lg text-brand-ink">
            About The Learning Parent
          </h2>
        </div>

        {/* Full-width cover photo */}
        <div className="relative mb-14 overflow-hidden rounded-sm shadow-card">
          <img
            src="/cover-photo.jpg"
            alt="The Learning Parent — Growing Together, Learning Every Day"
            className="w-full object-cover"
          />
        </div>

        {/* Text content — centered column */}
        <div className="mx-auto max-w-2xl">
          <div className="space-y-5 font-body text-brand-ink-muted" style={{ lineHeight: '1.7' }}>
            <p>
              The Learning Parent was created by a husband, father, and teacher who believes that every family deserves practical tools to build a better future — no matter where they are starting from.
            </p>
            <p>
              Born from real-life experiences of financial struggle, family challenges, and the determination to keep moving forward, The Learning Parent exists to walk alongside parents with honest, encouraging, and actionable guidance.
            </p>
            <p>
              Our first published ebook, <em>When Money Gets Tight: The Family Survival Guide to Financial Freedom</em>, is a reflection of lessons learned through challenges, failures, and the quiet perseverance of a family working toward a brighter future together.
            </p>
          </div>

          {/* Mission statement */}
          <blockquote className="mt-8 border-l-2 border-brand-accent pl-6">
            <p className="font-display italic text-brand-ink text-lg leading-snug">
              "We create resources for parents because we believe that a learning parent raises a learning child — and that is one of the greatest gifts a family can share."
            </p>
          </blockquote>
        </div>
      </div>
    </section>
  )
}
