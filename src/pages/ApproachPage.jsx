import Card from '../components/ui/Card'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'

const principles = [
  {
    title: 'Outcome-driven',
    text: 'Every engagement starts with the measurable outcomes you want and works backward from there.',
  },
  {
    title: 'Iterative delivery',
    text: 'We deliver value in increments so you see progress and reduce risk along the way.',
  },
  {
    title: 'People first',
    text: 'Change management and enablement run in parallel with the technical work, never as an afterthought.',
  },
  {
    title: 'Built to last',
    text: 'Governance and monitoring ensure the transformation keeps delivering long after go-live.',
  },
]

const steps = [
  { n: '01', title: 'Align', text: 'Define goals, success metrics, and the current baseline together.' },
  { n: '02', title: 'Design', text: 'Shape the target architecture and a realistic implementation plan.' },
  { n: '03', title: 'Deliver', text: 'Execute in phases with continuous feedback and adoption support.' },
  { n: '04', title: 'Sustain', text: 'Hand over governance, dashboards, and a continuous-improvement loop.' },
]

export default function ApproachPage() {
  return (
    <div>
      <section className="relative">
        <img
          src="https://images.pexels.com/photos/2102416/pexels-photo-2102416.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Digital architecture and planning"
          loading="lazy"
          className="h-72 w-full object-cover md:h-96"
        />
        <div className="absolute inset-0 flex items-center bg-gray-900/65">
          <div className="mx-auto w-full max-w-7xl px-4 md:px-8 lg:px-16">
            <h1 className="text-4xl font-bold text-white md:text-5xl">Our Approach</h1>
            <p className="mt-4 max-w-2xl text-lg text-gray-200">
              A disciplined method that balances strategy, delivery, and adoption.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24 lg:px-16">
        <SectionHeading
          center
          eyebrow="Principles"
          title="What guides every engagement"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p) => (
            <Card key={p.title}>
              <h3 className="text-lg font-semibold text-gray-900">{p.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{p.text}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-blue-50">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24 lg:px-16">
          <SectionHeading center eyebrow="The Method" title="Four moves, repeated for impact" />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.n} className="rounded-2xl bg-white p-6 shadow-sm">
                <span className="text-3xl font-bold text-blue-600">{s.n}</span>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">{s.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{s.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button to="/contact">Discuss Your Roadmap</Button>
          </div>
        </div>
      </section>
    </div>
  )
}
