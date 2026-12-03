import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, Mail, MessageCircle, Phone, X } from 'lucide-react'
import { CONTACT_META } from '@/data/portfolioData'

interface ContactWizardModalProps {
  open: boolean
  onClose: () => void
}

const NEED_OPTIONS = [
  'Full-stack web app or ERP',
  'AI / ML / Computer Vision',
  'Quantum ML / Research work',
  'Backend API & database architecture',
  'Internship / Full-time opportunity',
  'I have a question about this website',
]

const TIMELINE_OPTIONS = [
  'Immediate / ASAP',
  'Within 2–4 weeks',
  '1–3 months',
  'Flexible / Exploring',
]

const ENGAGEMENT_OPTIONS = [
  'Internship / Full-time role',
  'Freelance project build',
  'Research collaboration',
  'Just connecting',
]

export default function ContactWizardModal({ open, onClose }: ContactWizardModalProps) {
  const [step, setStep] = useState(1)
  const [need, setNeed] = useState(NEED_OPTIONS[0])
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[1])
  const [engagement, setEngagement] = useState(ENGAGEMENT_OPTIONS[0])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [details, setDetails] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  const resetAndClose = () => {
    setStep(1)
    setSubmitted(false)
    setError(null)
    onClose()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const { submitContactForm } = await import('@/lib/contactForm')
      const composedMessage = [
        `Need: ${need}`,
        `Timeline: ${timeline}`,
        `Engagement: ${engagement}`,
        '',
        details.trim() || '(No extra notes provided)',
      ].join('\n')

      await submitContactForm({
        name: name.trim(),
        email: email.trim(),
        message: composedMessage,
      })
      setSubmitted(true)
      setName('')
      setEmail('')
      setDetails('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      id="modal"
      data-lenis-prevent
      className="modal open"
      role="dialog"
      aria-modal="true"
      aria-label="Contact Yashwanth S"
      onClick={resetAndClose}
    >
      <div className="modal__card" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="font-mono-code text-xs uppercase tracking-widest opacity-60 m-0 mb-1">
              {submitted ? 'Message Delivered' : `Step ${step} of 5`}
            </p>
            <h2 className="text-2xl font-semibold tracking-tight m-0">
              Tell me what you need built.
            </h2>
            <p className="text-sm opacity-70 m-0 mt-1">
              Five quick questions. I reply within one business day.
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="w-9 h-9 rounded-full border border-current/15 bg-transparent text-inherit grid place-items-center cursor-pointer shrink-0"
            aria-label="Close contact dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="w-14 h-14 mx-auto mb-3 text-emerald-600 dark:text-emerald-400" />
            <h3 className="text-xl font-semibold m-0 mb-2">Thanks! Your note is in.</h3>
            <p className="text-sm opacity-75 m-0 mb-6">
              I&apos;ll get back to you shortly at your email. You can also ping me directly on WhatsApp.
            </p>
            <button type="button" className="pill pill--dark" onClick={resetAndClose}>
              Back to portfolio
            </button>
          </div>
        ) : (
          <form className="mform" onSubmit={handleSubmit}>
            {step === 1 && (
              <div>
                <p className="text-sm font-semibold mb-3">1. What do you need?</p>
                <div className="grid gap-2.5">
                  {NEED_OPTIONS.map((opt) => (
                    <label
                      key={opt}
                      className={`qc ${need === opt ? 'selected' : ''}`}
                      onClick={() => setNeed(opt)}
                    >
                      <input
                        type="radio"
                        name="need"
                        checked={need === opt}
                        onChange={() => setNeed(opt)}
                        className="accent-current"
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <p className="text-sm font-semibold mb-3">2. What is your timeline?</p>
                <div className="grid gap-2.5">
                  {TIMELINE_OPTIONS.map((opt) => (
                    <label
                      key={opt}
                      className={`qc ${timeline === opt ? 'selected' : ''}`}
                      onClick={() => setTimeline(opt)}
                    >
                      <input
                        type="radio"
                        name="timeline"
                        checked={timeline === opt}
                        onChange={() => setTimeline(opt)}
                        className="accent-current"
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <p className="text-sm font-semibold mb-3">3. Engagement type?</p>
                <div className="grid gap-2.5">
                  {ENGAGEMENT_OPTIONS.map((opt) => (
                    <label
                      key={opt}
                      className={`qc ${engagement === opt ? 'selected' : ''}`}
                      onClick={() => setEngagement(opt)}
                    >
                      <input
                        type="radio"
                        name="engagement"
                        checked={engagement === opt}
                        onChange={() => setEngagement(opt)}
                        className="accent-current"
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <p className="text-sm font-semibold m-0">4. How should I reach you?</p>
                <div>
                  <label htmlFor="wizard-name" className="block text-xs font-medium opacity-75 mb-1.5">
                    Your name
                  </label>
                  <input
                    id="wizard-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Yashwanth / Recruiter / Founder"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-current/20 bg-transparent text-inherit text-sm outline-none focus:border-current"
                  />
                </div>
                <div>
                  <label htmlFor="wizard-email" className="block text-xs font-medium opacity-75 mb-1.5">
                    Email address
                  </label>
                  <input
                    id="wizard-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-current/20 bg-transparent text-inherit text-sm outline-none focus:border-current"
                  />
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-3">
                <p className="text-sm font-semibold m-0">5. Share project details or role info</p>
                <textarea
                  rows={4}
                  required
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Tell me a little about the scope, stack, or role..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-current/20 bg-transparent text-inherit text-sm outline-none focus:border-current resize-none"
                />
                {error && (
                  <p className="text-xs text-red-500 m-0">{error}</p>
                )}
              </div>
            )}

            <div className="flex items-center justify-between gap-3 mt-6 pt-4 border-t border-current/10">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => s - 1)}
                  className="pill pill--outline"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
              ) : (
                <span className="text-xs opacity-65">I reply within one business day.</span>
              )}

              {step < 5 ? (
                <button
                  type="button"
                  onClick={() => {
                    if (step === 4 && (!name.trim() || !email.trim())) {
                      setError('Please enter your name and email.')
                      return
                    }
                    setError(null)
                    setStep((s) => s + 1)
                  }}
                  className="pill pill--dark"
                >
                  Next
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button type="submit" disabled={loading} className="pill pill--dark">
                  {loading ? 'Sending...' : 'Send message'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
            {step === 4 && error && (
              <p className="text-xs text-red-500 mt-2 mb-0">{error}</p>
            )}
          </form>
        )}

        <div className="mt-5 pt-4 border-t border-current/10 flex flex-wrap gap-3 text-xs opacity-75">
          <a
            href={`mailto:${CONTACT_META.email}`}
            className="inline-flex items-center gap-1.5 text-inherit no-underline hover:opacity-100"
          >
            <Mail className="w-3.5 h-3.5" />
            {CONTACT_META.email}
          </a>
          <a
            href={CONTACT_META.phoneHref}
            className="inline-flex items-center gap-1.5 text-inherit no-underline hover:opacity-100"
          >
            <Phone className="w-3.5 h-3.5" />
            {CONTACT_META.phoneDisplay}
          </a>
          <a
            href={CONTACT_META.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-inherit no-underline hover:opacity-100"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}
