import { Link } from 'react-router-dom'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="border-t border-[#E0E7FF] bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-2">
            <Logo to="/" />
            <p className="max-w-md text-sm text-slate-600">
              A collaborative student skill-exchange and peer study group platform designed to make
              learning accessible and community-driven.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <Link to="/" className="font-medium text-slate-600 hover:text-[#4F46E5]">
              Home
            </Link>
            <Link to="/login" className="font-medium text-slate-600 hover:text-[#4F46E5]">
              Login
            </Link>
            <Link to="/register" className="font-medium text-slate-600 hover:text-[#4F46E5]">
              Register
            </Link>
            <Link to="/dashboard" className="font-medium text-slate-600 hover:text-[#4F46E5]">
              Dashboard
            </Link>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Skill Swap Prototype. Built for student collaboration.</p>
          <p>Frontend-only prototype using sample data and localStorage (no live backend).</p>
        </div>
      </div>
    </footer>
  )
}
