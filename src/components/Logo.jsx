import { ArrowLeftRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Logo({ to = '/' }) {
  return (
    <Link
      to={to}
      className="inline-flex items-center gap-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:ring-offset-2"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#4F46E5] text-white shadow-sm">
        <ArrowLeftRight className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="text-lg font-bold tracking-tight text-[#1E1B4B]">
        Skill <span className="text-[#4F46E5]">Swap</span>
      </span>
    </Link>
  )
}
