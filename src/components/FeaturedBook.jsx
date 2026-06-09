const BOOK_URL = 'https://www.raket.ph/thelearningparent93/products/when-money-gets-tight-the-family-survival-guide-to-financial-freedom?src=share'

const highlights = [
  'Understanding the hidden emotional stress behind financial struggles',
  'Building a simple, realistic budget your family can actually follow',
  'Finding extra income without sacrificing time with loved ones',
  'Breaking free from the cycle of debt and financial pressure',
  'Raising financially aware children and building long-term stability',
]

export default function FeaturedBook() {
  return (
    <section
      id="book"
      aria-label="Featured book"
      className="bg-brand-surface py-30"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section eyebrow */}
        <div className="mb-16 text-center">
          <p className="font-body text-xs tracking-widest text-brand-accent uppercase mb-4">
            Now Available
          </p>
          <h2 className="font-display text-display-lg text-brand-ink">
            Our First Book
          </h2>
        </div>

        {/* Book showcase */}
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-20 items-start">

          {/* Cover */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[300px] lg:max-w-[340px]">
              {/* Offset shadow decoration */}
              <div
                aria-hidden="true"
                className="absolute -bottom-6 -right-6 h-full w-full rounded-sm bg-brand-accent-light"
              />
              <img
                src="/book-cover.jpeg"
                alt="When Money Gets Tight book cover"
                className="relative w-full rounded-sm shadow-card-hover"
              />
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col">
            {/* Badge */}
            <span className="mb-5 inline-flex w-fit items-center rounded-sm border border-brand-accent/40 bg-brand-accent-light px-3 py-1 font-body text-xs tracking-widest text-brand-accent uppercase">
              Available Now
            </span>

            {/* Title */}
            <h3 className="font-display text-display-md text-brand-ink mb-2">
              When Money Gets Tight
            </h3>
            <p className="font-body text-sm tracking-wider text-brand-ink-muted uppercase mb-2">
              The Family Survival Guide to Financial Freedom
            </p>
            <p className="font-body text-sm text-brand-accent mb-6">
              By The Learning Parent
            </p>

            {/* Divider */}
            <div className="mb-6 h-px w-12 bg-brand-border" />

            {/* Description */}
            <div className="space-y-4 font-body text-brand-ink-muted mb-8" style={{ lineHeight: '1.7' }}>
              <p>
                For every family that has ever asked <em>"Why does it feel like there is never enough?"</em> — this book was written for you.
              </p>
              <p>
                Written by a husband, father, and teacher who has lived through real financial struggles, <strong className="text-brand-ink font-medium">When Money Gets Tight</strong> is a heartfelt, practical guide for families who want to stop surviving paycheck to paycheck and start building a more secure future — one realistic step at a time.
              </p>
            </div>

            {/* What you'll learn */}
            <p className="font-body text-xs tracking-widest text-brand-accent uppercase mb-4">
              What You'll Learn
            </p>
            <ul className="mb-10 space-y-2.5">
              {highlights.map((item, i) => (
                <li key={i} className="flex items-start gap-3 font-body text-sm text-brand-ink-muted" style={{ lineHeight: '1.6' }}>
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-accent" />
                  {item}
                </li>
              ))}
            </ul>

            {/* CTA */}
            <a
              href={BOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center rounded-sm bg-brand-accent px-8 py-4 font-body text-sm font-medium tracking-wider text-white shadow-button transition-transform duration-200 ease-spring hover:-translate-y-0.5 hover:shadow-button-hover active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 uppercase sm:w-auto"
            >
              Get Your Copy Here
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
