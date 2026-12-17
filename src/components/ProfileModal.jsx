import { Calendar, CheckCircle2, Sparkles, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import SkillBadge from './SkillBadge'

export default function ProfileModal({ student, onClose }) {
  const [inviteSent, setInviteSent] = useState(false)

  useEffect(() => {
    setInviteSent(false)
  }, [student])

  useEffect(() => {
    if (!student) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [student, onClose])

  if (!student) return null

  const isPerfect = student.matchType === 'Perfect Match'

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B4B]/40 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[#E0E7FF] bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={student.avatar}
              alt={`${student.name} profile`}
              className="h-16 w-16 rounded-full border-2 border-[#E0E7FF] object-cover"
            />
            <div>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  isPerfect
                    ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                    : 'bg-[#EEF2FF] text-[#4F46E5] ring-1 ring-[#C7D2FE]'
                }`}
              >
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                {student.matchType}
              </span>
              <h3 id="profile-modal-title" className="mt-1.5 text-xl font-bold text-[#1E1B4B]">
                {student.name}
              </h3>
              <p className="text-sm text-slate-500">{student.role}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile dialog"
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-5 rounded-xl bg-[#F8FAFC] p-4 text-sm leading-relaxed text-slate-700">
          {student.bio}
        </p>

        <div className="mt-4 space-y-2.5">
          <div className="flex flex-wrap gap-2">
            <SkillBadge skill={student.teachSkill} variant="teach" label="Teaches" />
            <SkillBadge skill={student.learnSkill} variant="learn" label="Wants to Learn" />
          </div>

          {student.availability ? (
            <p className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <Calendar className="h-4 w-4 text-[#4F46E5]" aria-hidden="true" />
              Availability: {student.availability}
            </p>
          ) : null}

          {student.matchReason ? (
            <p className="text-xs font-medium text-[#4338CA]">
              Compatibility note: {student.matchReason}
            </p>
          ) : null}
        </div>

        <div className="mt-6 flex flex-col-reverse gap-2.5 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
          <button type="button" onClick={onClose} className="btn-secondary">
            Close
          </button>
          <button
            type="button"
            onClick={() => setInviteSent(true)}
            disabled={inviteSent}
            className="btn-primary"
          >
            {inviteSent ? (
              <>
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Study Invite Sent (Demo)
              </>
            ) : (
              'Send Study Invite'
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
