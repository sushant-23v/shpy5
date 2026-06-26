import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'
import { phases } from '../data/phases'

export default function PhasesPage() {
  return (
    <div>
      <section className="bg-gray-900 text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 lg:px-16">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-300">The Framework</p>
          <h1 className="max-w-3xl text-4xl font-bold md:text-5xl">The five phases of transformation</h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-300">
            A sequenced journey with clear deliverables, owners, and success criteria at every step.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24 lg:px-16">
        <div className="space-y-16">
          {phases.map((phase, i) => (
            <div
              key={phase.id}
              className={`grid items-center gap-10 md:grid-cols-2 ${i % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''}`}
            >
              <img
                src={phase.image}
                alt={phase.title}
                loading="lazy"
                className="h-64 w-full rounded-2xl object-cover shadow-md md:h-80"
              />
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 font-bold text-white">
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
                <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">{phase.title}</h2>
                <p className="mt-3 text-gray-600">{phase.summary}</p>
                <ul className="mt-6 space-y-2">
                  {phase.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-3 text-sm text-gray-700">
                      <span className="mt-1 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-[10px] text-white">✓</span>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 rounded-3xl bg-blue-50 px-8 py-14 text-center md:px-16">
          <SectionHeading
            center
            title="Not sure where to begin?"
            subtitle="Most organizations start with Phase 1 — a focused discovery sprint that sets the foundation."
          />
          <div className="mt-8">
            <Button to="/contact">Book a Discovery Call</Button>
          </div>
        </div>
      </section>
    </div>
  )
}
