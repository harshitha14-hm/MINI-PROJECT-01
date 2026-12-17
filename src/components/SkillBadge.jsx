import { ArrowUpRight, BookOpen } from 'lucide-react'

export default function SkillBadge({ skill, variant = 'teach', label }) {
  const styles =
    variant === 'learn'
      ? 'border-[#DDD6FE] bg-[#F5F3FF] text-[#6D28D9]'
      : 'border-[#C7D2FE] bg-[#EEF2FF] text-[#4338CA]'

  const Icon = variant === 'learn' ? BookOpen : ArrowUpRight

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${styles}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {label ? <span className="opacity-75">{label}:</span> : null}
      <span>{skill}</span>
    </span>
  )
}
