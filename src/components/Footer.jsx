const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Releases', href: '#releases' },
  { label: 'Subscribe', href: '#subscribe' },
  { label: 'Connect', href: '#contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-brand-border bg-brand-bg py-10">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          {/* Brand */}
          <p className="font-display text-lg text-brand-ink tracking-tight">
            The Learning Parent
          </p>

          {/* Nav */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {navLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="font-body text-xs text-brand-ink-muted transition-colors duration-150 ease-out hover:text-brand-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-sm"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Copyright */}
          <p className="font-body text-xs text-brand-ink-muted">
            &copy; {year} The Learning Parent. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
