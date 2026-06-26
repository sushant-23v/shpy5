import Card from '../components/ui/Card'
import SectionHeading from '../components/ui/SectionHeading'

const values = [
  { title: 'Clarity', text: 'We turn complex transformation into a clear, sequenced plan everyone can follow.' },
  { title: 'Rigor', text: 'Decisions are grounded in evidence, not assumptions or hype.' },
  { title: 'Adoption', text: 'Technology only matters if people use it — enablement is core to every phase.' },
  { title: 'Sustainability', text: 'We build governance that keeps the gains in place long after launch.' },
]

export default function AboutPage() {
  return (
    <div>
      <section className="relative">
        <img
          src="https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="NexPhase team collaborating"
          loading="lazy"
          className="h-72 w-full object-cover md:h-96"
        />
        <div className="absolute inset-0 flex items-center bg-gray-900/65">
          <div className="mx-auto w-full max-w-7xl px-4 md:px-8 lg:px-16">
            <h1 className="text-4xl font-bold text-white md:text-5xl">About NexPhase</h1>
            <p className="mt-4 max-w-2xl text-lg text-gray-200">
              We help organizations move from intent to lasting digital capability.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24 lg:px-16">
        <SectionHeading
          eyebrow="Our Mission"
          title="Transformation that actually sticks"
          subtitle="Too many initiatives stall after the launch. Our phased framework is designed to deliver value early and sustain it for the long term."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <Card key={v.title}>
              <h3 className="text-lg font-semibold text-gray-900">{v.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{v.text}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-blue-50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 md:grid-cols-2 md:px-8 md:py-24 lg:px-16">
          <img
            src="https://images.pexels.com/photos/2566573/pexels-photo-2566573.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Advisors working through a roadmap"
            loading="lazy"
            className="rounded-2xl shadow-lg"
          />
          <div>
            <SectionHeading
              eyebrow="How We Work"
              title="Partners, not just consultants"
              subtitle="We embed alongside your teams, transfer knowledge, and leave you stronger and more self-sufficient."
            />
            <p className="mt-6 text-gray-600">
              From the first discovery workshop to the final governance review, NexPhase stays
              accountable to outcomes — not slideware. Every phase ends with deliverables your
              organization owns and can act on immediately.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
