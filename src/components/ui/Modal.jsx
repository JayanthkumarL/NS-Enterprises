import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { MessageCircle, X } from 'lucide-react'
import { properties } from '../../data/properties'
import { useScrollLock } from '../../hooks/useSmoothScroll'
import {
  formatEnquiryWhatsAppMessage,
  getWhatsAppUrl,
  validateIndianPhone,
} from '../../utils/contact'
import { Button } from './Button'

export function Modal({ isOpen, onClose, defaultInterest = '' }) {
  const reduced = useReducedMotion()
  useScrollLock(isOpen)

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [interest, setInterest] = useState(defaultInterest || 'General Enquiry')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (!isOpen) return undefined
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  function handleSubmit(e) {
    e.preventDefault()
    const nextErrors = {}

    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.'
    }
    if (!validateIndianPhone(phone)) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.'
    }
    if (!interest.trim()) {
      nextErrors.interest = 'Please select a property or interest.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    const formatted = formatEnquiryWhatsAppMessage({
      name,
      phone,
      interest,
      message,
    })
    const url = getWhatsAppUrl(formatted)
    window.open(url, '_blank', 'noopener,noreferrer')
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-navy/40"
          />

          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: reduced ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg rounded-3xl border border-line bg-surface p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald">
                  Direct Enquiry
                </p>
                <h2
                  id="enquiry-modal-title"
                  className="mt-1 font-serif text-2xl font-normal text-ink sm:text-3xl"
                >
                  Speak with N.S. Enterprises
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close enquiry modal"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line text-ink-muted transition-colors hover:bg-surface-alt hover:text-ink"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <p className="mt-2 text-sm text-ink-muted">
              Submit your details to continue directly on WhatsApp with our Hoodi office team.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label htmlFor="enquiry-name" className="mb-1.5 block text-sm font-medium text-ink">
                  Your Name
                </label>
                <input
                  id="enquiry-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="min-h-[48px] w-full rounded-2xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:border-emerald focus:outline-none"
                />
                {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="enquiry-phone" className="mb-1.5 block text-sm font-medium text-ink">
                  Mobile Number
                </label>
                <input
                  id="enquiry-phone"
                  type="tel"
                  inputMode="numeric"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit Indian mobile number"
                  className="min-h-[48px] w-full rounded-2xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:border-emerald focus:outline-none"
                />
                {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
              </div>

              <div>
                <label
                  htmlFor="enquiry-interest"
                  className="mb-1.5 block text-sm font-medium text-ink"
                >
                  Property / Interest
                </label>
                <select
                  id="enquiry-interest"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="min-h-[48px] w-full rounded-2xl border border-line bg-surface px-4 py-3 text-sm text-ink focus:border-emerald focus:outline-none"
                >
                  <option value="General Enquiry">General Enquiry</option>
                  <option value="Rent">Rent — Commercial Space</option>
                  <option value="Build-to-Suit">Build-to-Suit Development</option>
                  <option value="Sale">Buy / Land Parcel</option>
                  {properties.map((p) => (
                    <option key={p.slug} value={p.title}>
                      {p.title}
                    </option>
                  ))}
                </select>
                {errors.interest && <p className="mt-1 text-xs text-red-700">{errors.interest}</p>}
              </div>

              <div>
                <label
                  htmlFor="enquiry-message"
                  className="mb-1.5 block text-sm font-medium text-ink"
                >
                  Message <span className="text-ink-subtle">(optional)</span>
                </label>
                <textarea
                  id="enquiry-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share space requirement, preferred visit date, or questions"
                  className="w-full rounded-2xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:border-emerald focus:outline-none"
                />
              </div>

              <div className="pt-2">
                <Button type="submit" variant="primary" className="w-full">
                  <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                  Continue to WhatsApp
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
