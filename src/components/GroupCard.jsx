import { Calendar, LogOut, Trash2, User, UserPlus, Users } from 'lucide-react'
import SkillBadge from './SkillBadge'

export default function GroupCard({
  group,
  variant = 'suggested',
  isHost = false,
  onJoin,
  onLeave,
  onDelete,
}) {
  const isFull = group.currentMembers >= group.maxMembers
  const fillPercent = Math.min(100, Math.round((group.currentMembers / group.maxMembers) * 100))

  return (
    <article className="card-surface flex h-full flex-col justify-between p-5 hover:-translate-y-0.5 hover:shadow-cardHover">
      <div>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <SkillBadge skill={group.skill} variant="teach" />
          {isHost ? (
            <span className="rounded-full bg-[#EEF2FF] px-2.5 py-0.5 text-xs font-semibold text-[#4F46E5] ring-1 ring-[#C7D2FE]">
              Host
            </span>
          ) : variant === 'my' ? (
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
              Joined
            </span>
          ) : null}
        </div>

        <h3 className="mt-3 text-lg font-bold text-[#1E1B4B]">{group.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{group.description}</p>

        <div className="mt-4 space-y-2 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 shrink-0 text-[#4F46E5]" aria-hidden="true" />
            <span>
              Host: <strong className="font-semibold text-[#1E1B4B]">{group.hostName}</strong>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 shrink-0 text-[#8B5CF6]" aria-hidden="true" />
            <span>{group.schedule}</span>
          </div>
        </div>
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4">
        <div className="mb-3">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 text-slate-600">
              <Users className="h-3.5 w-3.5 text-[#4F46E5]" aria-hidden="true" />
              Members
            </span>
            <span className={isFull ? 'text-rose-600' : 'text-[#1E1B4B]'}>
              {group.currentMembers}/{group.maxMembers}
            </span>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#EEF2FF]">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                isFull ? 'bg-rose-500' : 'bg-[#4F46E5]'
              }`}
              style={{ width: `${fillPercent}%` }}
            />
          </div>
        </div>

        {variant === 'suggested' ? (
          <button
            type="button"
            disabled={isFull}
            onClick={() => onJoin?.(group.id)}
            className={`w-full ${isFull ? 'btn-secondary border-slate-200 bg-slate-100 text-slate-500' : 'btn-primary'}`}
          >
            {isFull ? (
              'Full'
            ) : (
              <>
                <UserPlus className="h-4 w-4" aria-hidden="true" />
                Join
              </>
            )}
          </button>
        ) : isHost ? (
          <button
            type="button"
            onClick={() => onDelete?.(group.id)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-semibold text-rose-700 transition-colors hover:bg-rose-100 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            Delete
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onLeave?.(group.id)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-amber-200 hover:bg-amber-50 hover:text-amber-800 focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:ring-offset-2"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Leave
          </button>
        )}
      </div>
    </article>
  )
}
