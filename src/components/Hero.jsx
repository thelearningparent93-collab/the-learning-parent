const BOOK_URL = 'https://www.raket.ph/thelearningparent93/products/when-money-gets-tight-the-family-survival-guide-to-financial-freedom?src=share'

export default function Hero() {
  return (
    <header className="relative min-h-screen bg-brand-bg overflow-hidden">
      {/* Subtle texture layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
        }}
      />

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-16 lg:flex-row lg:items-center lg:gap-16 lg:px-8 lg:py-0">
        {/* Text content */}
        <div className="order-2 flex flex-col justify-center pt-8 lg:order-1 lg:w-1/2 lg:pt-0">
          {/* Eyebrow */}
          <p className="mb-5 font-body text-xs tracking-[0.2em] text-brand-accent uppercase">
            Parenting &bull; Learning &bull; Growing Together
          </p>

          {/* Brand name */}
          <h1 className="font-display text-display-xl text-brand-ink">
            The Learning<br />Parent
          </h1>

          {/* Accent rule */}
          <div className="mt-6 mb-7 h-px w-16 bg-brand-accent" />

          {/* Intro */}
          <p className="max-w-md font-body text-brand-ink-muted" style={{ lineHeight: '1.7', fontSize: '1.0625rem' }}>
            Helping parents learn, grow, and navigate the journey of raising confident and capable children. Our first ebook is now available.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={BOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-sm bg-brand-accent px-7 py-3.5 font-body text-sm font-medium tracking-wider text-white shadow-button transition-transform duration-200 ease-spring hover:-translate-y-0.5 hover:shadow-button-hover active:translate-y-0 active:shadow-button focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg uppercase"
            >
              Get Your Copy Here
            </a>
            <a
              href="#subscribe"
              className="inline-flex items-center rounded-sm border border-brand-ink px-7 py-3.5 font-body text-sm font-medium tracking-wider text-brand-ink transition-colors duration-150 ease-out hover:bg-brand-accent-light transition-transform duration-200 ease-spring hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg uppercase"
            >
              Join Our Community
            </a>
          </div>
        </div>

        {/* Cover image */}
        <div className="order-1 flex justify-center lg:order-2 lg:w-1/2 lg:justify-end">
          <figure className="relative w-full max-w-[280px] lg:max-w-[360px]">
            {/* Decorative offset */}
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -right-5 h-full w-full rounded-sm bg-brand-accent-light"
            />
            <a href={BOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Get your copy of When Money Gets Tight">
              <img
                src="/book-cover.jpeg"
                alt="When Money Gets Tight — The Family Survival Guide to Financial Freedom"
                className="relative w-full rounded-sm shadow-card-hover transition-transform duration-300 ease-out hover:scale-[1.02]"
              />
            </a>
          </figure>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-y"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5 text-brand-ink-muted"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>
    </header>
  )
}
