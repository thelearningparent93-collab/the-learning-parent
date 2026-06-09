export default function QuoteSection() {
  return (
    <section
      aria-label="Featured quote"
      className="relative w-full overflow-hidden bg-brand-invert-bg py-30"
    >
      {/* Decorative quotation mark */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 left-8 select-none font-display text-[12rem] leading-none text-brand-accent opacity-10 lg:left-16"
      >
        &ldquo;
      </span>

      <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-8">
        <blockquote>
          <p className="font-display italic text-display-md text-brand-invert-text leading-editorial">
            Your family is worth every effort. Every budget you create. Every sacrifice you make. Every dream you continue to pursue.
          </p>
          <footer className="mt-8">
            <cite className="font-body text-sm tracking-widest text-brand-accent/70 not-italic">
              &mdash; When Money Gets Tight, The Learning Parent
            </cite>
          </footer>
        </blockquote>
      </div>
    </section>
  )
}
