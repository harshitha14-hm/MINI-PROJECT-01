import { Eye, Sparkles } from 'lucide-react'
import SkillBadge from './SkillBadge'

export default function MatchCard({ student, onViewProfile }) {
  const isPerfect = student.matchType === 'Perfect Match'

  return (
    <article className="card-surface flex h-full flex-col justify-between p-5 hover:-translate-y-0.5 hover:shadow-cardHover">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <img
              src={student.avatar}
              alt={`${student.name} avatar`}
              className="h-12 w-12 rounded-full border border-[#E0E7FF] object-cover"
            />
            <div>
              <h3 className="text-base font-bold text-[#1E1B4B]">{student.name}</h3>
              <p className="text-xs text-slate-500">{student.role}</p>
            </div>
          </div>

          <span
            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
              isPerfect
                ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                : 'bg-[#EEF2FF] text-[#4F46E5] ring-1 ring-[#C7D2FE]'
            }`}
          >
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            {student.matchType}
          </span>
        </div>

        <p className="mt-3 line-clamp-2 text-sm text-slate-600">{student.bio}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          <SkillBadge skill={student.teachSkill} variant="teach" label="Teaches" />
          <SkillBadge skill={student.learnSkill} variant="learn" label="Learns" />
        </div>
      </div>

      <div className="mt-5 border-t border-slate-100 pt-3.5">
        <button
          type="button"
          onClick={() => onViewProfile(student)}
          className="btn-secondary w-full py-2 text-xs sm:text-sm"
        >
          <Eye className="h-4 w-4" aria-hidden="true" />
          View Profile
        </button>
      </div>
    </article>
  )
}
