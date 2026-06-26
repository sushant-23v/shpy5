import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import SectionHeading from '../components/ui/SectionHeading'
import { phases } from '../data/phases'

export default function HomePage() {
  return (
    <div>
      <section className="relative flex min-h-screen items-center">
        <img
          src="https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Team planning a digital transformation roadmap"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gray-900/70" />
        <div className="relative mx-auto max-w-7xl px-4 py-32 md:px-8 lg:px-16">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-blue-300">
            5-Phase Transformation Framework
          </p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight text-white md:text-6xl">
            Architect, build, and sustain your digital transformation.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-gray-200">
            NexPhase guides organizations through a structured, phased journey — from discovery and
            assessment to governance and long-term sustainability.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button to="/phases">Explore the Phases</Button>
            <Button to="/contact" variant="ghost">Talk to an Advisor</Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24 lg:px-16">
        <SectionHeading
          center
          eyebrow="The Roadmap"
          title="Five phases, one clear path forward"
          subtitle="Each phase builds on the last, with concrete deliverables and measurable outcomes."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {phases.map((phase) => (
            <Card key={phase.id}>
              <div className="mb-4 flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 font-bold text-blue-600">
                  {phase.id}
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    phase.status === 'active'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {phase.status}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">{phase.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{phase.summary}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-blue-50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 md:grid-cols-2 md:px-8 md:py-24 lg:px-16">
          <div>
            <SectionHeading
              eyebrow="Why NexPhase"
              title="Transformation without the guesswork"
              subtitle="We replace ambiguity with a repeatable framework that keeps stakeholders aligned at every step."
            />
            <ul className="mt-8 space-y-4">
              {[
                'Evidence-based discovery before any build begins',
                'Architecture and platform decisions grounded in your goals',
                'Change management baked into the rollout',
                'Governance that keeps the gains sustainable',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <span className="mt-1 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs text-white">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <img
            src="https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Stakeholders reviewing a transformation plan"
            loading="lazy"
            className="rounded-2xl shadow-lg"
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24 lg:px-16">
        <div className="rounded-3xl bg-gray-900 px-8 py-16 text-center text-white md:px-16">
          <h2 className="text-3xl font-bold md:text-4xl">Ready to start Phase 1?</h2>
          <p className="mx-auto mt-4 max-w-xl text-gray-300">
            Begin with Discovery &amp; Current State Assessment and build momentum from there.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button to="/contact">Get Started</Button>
            <Button to="/phases" variant="ghost">View All Phases</Button>
          </div>
        </div>
      </section>
    </div>
  )
}
