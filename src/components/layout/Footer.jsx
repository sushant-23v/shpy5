import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-3 md:px-8 lg:px-16">
        <div>
          <div className="flex items-center gap-2 text-xl font-bold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">N</span>
            NexPhase
          </div>
          <p className="mt-4 max-w-xs text-sm text-gray-400">
            A phased roadmap to architect, build, and sustain your digital transformation.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-300">Navigation</h3>
          <ul className="mt-4 space-y-2 text-sm text-gray-400">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/phases" className="hover:text-white">Phases</Link></li>
            <li><Link to="/approach" className="hover:text-white">Approach</Link></li>
            <li><Link to="/about" className="hover:text-white">About</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-300">Contact</h3>
          <ul className="mt-4 space-y-2 text-sm text-gray-400">
            <li>hello@nexphase.example.com</li>
            <li>+1 (555) 018-2024</li>
            <li>Remote-first &middot; Global</li>
          </ul>
          <div className="mt-4 flex gap-4 text-sm">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">Twitter</a>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800">
        <p className="mx-auto max-w-7xl px-4 py-6 text-sm text-gray-500 md:px-8 lg:px-16">
          &copy; {new Date().getFullYear()} NexPhase. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
