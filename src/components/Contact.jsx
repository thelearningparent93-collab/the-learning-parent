const socialLinks = [
  {
    label: 'Email',
    href: 'mailto:thelearningparent93@gmail.com',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61590218444797',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: '0928 350 8700',
    href: 'tel:+639283508700',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6.29 6.29l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
]

export default function Contact() {
  return (
    <section
      id="contact"
      aria-label="Contact information"
      className="bg-brand-bg py-26"
    >
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
        <p className="font-body text-xs tracking-widest text-brand-accent uppercase mb-4">
          Get in Touch
        </p>

        <h2 className="font-display text-display-md text-brand-ink mb-4">
          Connect With Us
        </h2>

        <p className="font-body text-brand-ink-muted mb-12 max-w-md mx-auto" style={{ lineHeight: '1.7' }}>
          We'd love to hear from you — whether you're a parent, educator, or fellow learner. Reach out anytime.
        </p>

        <div className="flex flex-wrap justify-center gap-10">
          {socialLinks.map(({ label, href, icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="group flex flex-col items-center gap-2 text-brand-ink-muted transition-colors duration-150 ease-out hover:text-brand-accent active:text-brand-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg rounded-sm"
            >
              <span className="transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-active:translate-y-0">
                {icon}
              </span>
              <span className="font-body text-xs tracking-wider">
                {label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
