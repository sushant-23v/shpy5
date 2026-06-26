import { useState } from 'react'
import Button from '../components/ui/Button'
import SectionHeading from '../components/ui/SectionHeading'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phase: 'Phase 1', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24 lg:px-16">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Get in Touch"
            title="Let's plan your next phase"
            subtitle="Tell us where you are today and we'll recommend the right starting point."
          />
          <div className="mt-8 space-y-4 text-gray-700">
            <p><span className="font-semibold">Email:</span> hello@nexphase.example.com</p>
            <p><span className="font-semibold">Phone:</span> +1 (555) 018-2024</p>
            <p><span className="font-semibold">Hours:</span> Mon–Fri, 9am–6pm</p>
          </div>
          <img
            src="https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=600"
            alt="NexPhase advisor ready to help"
            loading="lazy"
            className="mt-8 rounded-2xl shadow-md"
          />
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-2xl text-green-600">✓</span>
              <h3 className="mt-4 text-xl font-semibold text-gray-900">Thank you!</h3>
              <p className="mt-2 text-gray-600">We received your message and will reply within one business day.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="mb-1 block text-sm font-medium text-gray-700">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1 block text-sm font-medium text-gray-700">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label htmlFor="phase" className="mb-1 block text-sm font-medium text-gray-700">Interested phase</label>
                <select
                  id="phase"
                  name="phase"
                  value={form.phase}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option>Phase 1 — Discovery</option>
                  <option>Phase 2 — Architecture</option>
                  <option>Phase 3 — Implementation</option>
                  <option>Phase 4 — Change Management</option>
                  <option>Phase 5 — Governance</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="mb-1 block text-sm font-medium text-gray-700">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  required
                  value={form.message}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <Button type="submit" className="w-full">Send Message</Button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
