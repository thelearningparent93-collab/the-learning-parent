import { useState } from 'react'

const WEB3FORMS_KEY = 'ec78a8ad-4bdf-4ae2-9d3f-1eb488528f44'

export default function SubscribeForm() {
  const [status, setStatus] = useState('idle') // idle | submitting | success | error

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('submitting')

    const form = e.target
    const data = new FormData(form)
    data.append('access_key', WEB3FORMS_KEY)

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
      })
      const json = await res.json()
      if (json.success) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section
      id="subscribe"
      aria-label="Subscribe for updates"
      className="bg-brand-accent-light/40 py-30"
    >
      <div className="mx-auto max-w-xl px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="font-body text-xs tracking-widest text-brand-accent uppercase mb-4">
            Stay in the Loop
          </p>
          <h2 className="font-display text-display-md text-brand-ink mb-4">
            Stay Updated
          </h2>
          <p className="font-body text-brand-ink-muted" style={{ lineHeight: '1.7' }}>
            Subscribe to receive updates on future books, parenting insights, and educational content from The Learning Parent.
          </p>
        </div>

        {status === 'success' ? (
          <div className="rounded-sm border border-brand-accent/40 bg-brand-surface p-8 text-center shadow-card">
            <p className="font-display text-xl text-brand-ink mb-2">Welcome to the community!</p>
            <p className="font-body text-sm text-brand-ink-muted" style={{ lineHeight: '1.7' }}>
              Thank you for subscribing. You'll be the first to know about new books and resources from The Learning Parent.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 rounded-sm border border-brand-border bg-brand-surface p-8 shadow-card"
          >
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="font-body text-xs tracking-wider text-brand-ink-muted uppercase">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                placeholder="Your name"
                className="w-full rounded-sm border border-brand-border bg-brand-bg px-4 py-3 font-body text-sm text-brand-ink placeholder-brand-ink-muted/40 transition-colors duration-150 ease-out focus:border-brand-accent focus:outline-none focus:ring-1 focus:ring-brand-accent"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="font-body text-xs tracking-wider text-brand-ink-muted uppercase">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                placeholder="you@example.com"
                className="w-full rounded-sm border border-brand-border bg-brand-bg px-4 py-3 font-body text-sm text-brand-ink placeholder-brand-ink-muted/40 transition-colors duration-150 ease-out focus:border-brand-accent focus:outline-none focus:ring-1 focus:ring-brand-accent"
              />
            </div>

            {status === 'error' && (
              <p className="font-body text-xs text-red-600">
                Something went wrong. Please try again.
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="mt-2 w-full rounded-sm bg-brand-accent px-6 py-4 font-body text-sm font-medium tracking-wider text-white shadow-button transition-transform duration-200 ease-spring hover:-translate-y-0.5 hover:shadow-button-hover active:translate-y-0 active:shadow-button focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-surface disabled:opacity-60 disabled:cursor-not-allowed uppercase"
            >
              {status === 'submitting' ? 'Subscribing…' : 'Subscribe Now'}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
