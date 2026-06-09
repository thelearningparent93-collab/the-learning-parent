const BOOK_URL = 'https://www.raket.ph/thelearningparent93/products/when-money-gets-tight-the-family-survival-guide-to-financial-freedom?src=share'

export default function BookPreview() {
  return (
    <section
      id="preview"
      aria-label="Book preview"
      className="bg-brand-bg py-30"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-12 text-center">
          <p className="font-body text-xs tracking-widest text-brand-accent uppercase mb-4">
            Sample Pages
          </p>
          <h2 className="font-display text-display-lg text-brand-ink mb-4">
            Read a Sample
          </h2>
          <p className="font-body text-brand-ink-muted max-w-md mx-auto" style={{ lineHeight: '1.7' }}>
            A few pages from the book — to let you feel what it's about before you decide.
          </p>
        </div>

        {/* Reading pane */}
        <div className="relative mx-auto max-w-2xl">
          <div className="relative rounded-sm border border-brand-border bg-brand-surface px-8 py-10 shadow-card sm:px-12 sm:py-14">

            {/* Author's Foreword */}
            <p className="font-body text-xs tracking-widest text-brand-accent uppercase mb-6">
              Author's Foreword
            </p>

            <div className="space-y-5 font-body text-brand-ink-muted" style={{ lineHeight: '1.8', fontSize: '1rem' }}>
              <p>
                There is a saying that money cannot buy happiness.
              </p>
              <p>
                While that may be true, anyone who has struggled to pay bills, provide food for the family, or find money for a child's education knows that financial problems can certainly steal peace of mind.
              </p>
              <p>
                Like many families, my wife and I have experienced seasons when money was tight. We have faced unexpected expenses, financial setbacks, and moments when we had to carefully stretch every peso just to make it through the month. We know what it feels like to worry about bills, prioritize needs over wants, and make difficult financial decisions for the sake of our family.
              </p>
              <p>
                I am not a financial expert. I am not a millionaire. I am not someone who has discovered a secret formula for becoming wealthy.
              </p>
              <p>
                I am simply a husband, a father, a teacher, and a family man who has learned valuable lessons through real-life experiences.
              </p>
              <p>
                The ideas shared in this book were not learned from perfect circumstances. Many of them were learned through challenges, mistakes, failures, and the determination to keep moving forward.
              </p>
            </div>

            {/* Chapter divider */}
            <div className="my-10 flex items-center gap-4">
              <div className="h-px flex-1 bg-brand-border" />
              <span className="font-body text-xs tracking-widest text-brand-ink-muted/50 uppercase">Introduction</span>
              <div className="h-px flex-1 bg-brand-border" />
            </div>

            {/* Introduction */}
            <p className="font-display italic text-display-md text-brand-ink mb-8 leading-snug">
              When Survival Becomes a Daily Routine
            </p>

            <div className="space-y-5 font-body text-brand-ink-muted" style={{ lineHeight: '1.8', fontSize: '1rem' }}>
              <p>
                Have you ever found yourself lying awake at night thinking about money?
              </p>
              <p>
                Perhaps you were wondering how to pay next month's bills. Maybe you were trying to stretch your budget until payday. Or perhaps you were worried about your children's needs, school expenses, debts, or unexpected emergencies.
              </p>
              <p>
                If you have experienced any of these, you are not alone.
              </p>
              <p>
                Financial struggles are part of the reality faced by countless families. Behind many smiling faces are parents quietly carrying the weight of financial responsibilities. They wake up early, work hard, make sacrifices, and do everything they can to provide a better life for their loved ones.
              </p>
              <p>
                Yet despite their efforts, many still find themselves asking:
              </p>
              <p className="font-display italic text-brand-ink text-lg pl-4 border-l-2 border-brand-accent">
                "Why does it feel like there is never enough?"
              </p>
              <p>
                The truth is that financial challenges affect more than just our wallets. They affect our emotions, our relationships, our confidence. They affect the way we view the future.
              </p>
              <p>
                When money becomes tight, stress often follows. Small problems feel bigger. Difficult decisions become more frequent. And sometimes, the pressure can make us feel discouraged and hopeless.
              </p>
              <p>
                I understand that feeling.
              </p>
            </div>

            {/* Fade out overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 rounded-b-sm"
              style={{ background: 'linear-gradient(to bottom, rgb(var(--brand-surface) / 0), rgb(var(--brand-surface)) 85%)' }}
            />
          </div>

          {/* CTA below fade */}
          <div className="mt-10 text-center">
            <p className="font-body text-brand-ink-muted mb-5" style={{ lineHeight: '1.7' }}>
              Enjoy reading? Get the full guide and start your family's journey to financial freedom.
            </p>
            <a
              href={BOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-sm bg-brand-accent px-8 py-4 font-body text-sm font-medium tracking-wider text-white shadow-button transition-transform duration-200 ease-spring hover:-translate-y-0.5 hover:shadow-button-hover active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 uppercase"
            >
              Get Your Copy Here
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
