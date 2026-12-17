import { CheckCircle2, Compass, Save, Sparkles } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useApp } from '../context/AppContext'
import { QUICK_SKILL_SUGGESTIONS } from '../data/sampleData'
import { getSuggestedMatches } from '../utils/matching'
import { validateSkillsForm } from '../utils/validation'
import EmptyState from './EmptyState'
import MatchCard from './MatchCard'
import ProfileModal from './ProfileModal'
import SkillBadge from './SkillBadge'

export default function SkillsAndMatchesTab() {
  const { currentUser, sampleStudents, updateSkills } = useApp()

  const [teachSkill, setTeachSkill] = useState(currentUser?.teachSkill || '')
  const [learnSkill, setLearnSkill] = useState(currentUser?.learnSkill || '')
  const [errors, setErrors] = useState({})
  const [successMessage, setSuccessMessage] = useState('')
  const [selectedStudent, setSelectedStudent] = useState(null)

  useEffect(() => {
    setTeachSkill(currentUser?.teachSkill || '')
    setLearnSkill(currentUser?.learnSkill || '')
  }, [currentUser?.id, currentUser?.teachSkill, currentUser?.learnSkill])

  const matches = useMemo(
    () => getSuggestedMatches(currentUser, sampleStudents),
    [currentUser, sampleStudents]
  )

  const perfectCount = useMemo(
    () => matches.filter((m) => m.matchType === 'Perfect Match').length,
    [matches]
  )

  const handleSubmit = (e) => {
    e.preventDefault()
    setSuccessMessage('')

    const validationErrors = validateSkillsForm({ teachSkill, learnSkill })
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    const result = updateSkills({ teachSkill, learnSkill })
    if (result.ok) {
      setErrors({})
      setSuccessMessage('Your teaching and learning skills have been updated!')
    }
  }

  return (
    <div className="space-y-8">
      {/* Top row: Profile Card + Update Skills Form */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Student Profile Card */}
        <section
          aria-labelledby="student-profile-heading"
          className="card-surface flex flex-col justify-between p-6 lg:col-span-5"
        >
          <div>
            <div className="flex items-center gap-4">
              <img
                src={currentUser.avatar}
                alt={`${currentUser.name} profile avatar`}
                className="h-16 w-16 rounded-full border-2 border-[#E0E7FF] object-cover"
              />
              <div>
                <span className="inline-flex items-center rounded-full bg-[#EEF2FF] px-2.5 py-0.5 text-xs font-semibold text-[#4F46E5]">
                  Student Profile
                </span>
                <h2
                  id="student-profile-heading"
                  className="mt-1 text-xl font-bold text-[#1E1B4B]"
                >
                  {currentUser.name}
                </h2>
                <p className="text-xs font-medium text-slate-500">{currentUser.role}</p>
              </div>
            </div>

            <p className="mt-4 rounded-xl bg-[#F8FAFC] p-3.5 text-sm leading-relaxed text-slate-600">
              {currentUser.bio}
            </p>
          </div>

          <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Skill I can teach
              </span>
              <SkillBadge skill={currentUser.teachSkill} variant="teach" />
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Skill I want to learn
              </span>
              <SkillBadge skill={currentUser.learnSkill} variant="learn" />
            </div>
          </div>
        </section>

        {/* Update Your Skills Form */}
        <section
          aria-labelledby="update-skills-heading"
          className="card-surface p-6 lg:col-span-7"
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h2 id="update-skills-heading" className="text-lg font-bold text-[#1E1B4B]">
                Update Your Skills
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Keep one teaching skill and one learning goal to refresh your matches instantly.
              </p>
            </div>
          </div>

          {successMessage ? (
            <div
              role="status"
              className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-700"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{successMessage}</span>
            </div>
          ) : null}

          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="teach-skill-input"
                  className="mb-1.5 block text-sm font-semibold text-[#1E1B4B]"
                >
                  Skill I can teach
                </label>
                <input
                  id="teach-skill-input"
                  type="text"
                  list="skill-suggestions-list"
                  value={teachSkill}
                  onChange={(e) => {
                    setTeachSkill(e.target.value)
                    setErrors((prev) => ({ ...prev, teachSkill: '' }))
                    setSuccessMessage('')
                  }}
                  placeholder="e.g. React"
                  className={`input-field ${errors.teachSkill ? 'input-field-error' : ''}`}
                  aria-invalid={Boolean(errors.teachSkill)}
                  aria-describedby="teach-skill-error"
                />
                <p id="teach-skill-error" className="mt-1 min-h-[1rem] text-xs font-medium text-rose-600">
                  {errors.teachSkill || ''}
                </p>
              </div>

              <div>
                <label
                  htmlFor="learn-skill-input"
                  className="mb-1.5 block text-sm font-semibold text-[#1E1B4B]"
                >
                  Skill I want to learn
                </label>
                <input
                  id="learn-skill-input"
                  type="text"
                  list="skill-suggestions-list"
                  value={learnSkill}
                  onChange={(e) => {
                    setLearnSkill(e.target.value)
                    setErrors((prev) => ({ ...prev, learnSkill: '' }))
                    setSuccessMessage('')
                  }}
                  placeholder="e.g. Spanish"
                  className={`input-field ${errors.learnSkill ? 'input-field-error' : ''}`}
                  aria-invalid={Boolean(errors.learnSkill)}
                  aria-describedby="learn-skill-error"
                />
                <p id="learn-skill-error" className="mt-1 min-h-[1rem] text-xs font-medium text-rose-600">
                  {errors.learnSkill || ''}
                </p>
              </div>
            </div>

            <datalist id="skill-suggestions-list">
              {QUICK_SKILL_SUGGESTIONS.map((item) => (
                <option key={item} value={item} />
              ))}
            </datalist>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                <span>Try:</span>
                {['React', 'Spanish', 'Python', 'UI/UX Design'].map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => {
                      setLearnSkill(sample)
                      setErrors((prev) => ({ ...prev, learnSkill: '' }))
                      setSuccessMessage('')
                    }}
                    className="rounded-full bg-[#EEF2FF] px-2.5 py-0.5 font-medium text-[#4F46E5] transition-colors hover:bg-[#E0E7FF]"
                  >
                    {sample}
                  </button>
                ))}
              </div>

              <button type="submit" className="btn-primary">
                <Save className="h-4 w-4" aria-hidden="true" />
                Save
              </button>
            </div>
          </form>
        </section>
      </div>

      {/* Suggested Matches */}
      <section aria-labelledby="suggested-matches-heading">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              id="suggested-matches-heading"
              className="flex items-center gap-2 text-xl font-bold text-[#1E1B4B]"
            >
              <Sparkles className="h-5 w-5 text-[#4F46E5]" aria-hidden="true" />
              Suggested Matches
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Mutual Perfect Matches appear first, followed by Potential Matches.
            </p>
          </div>

          {matches.length > 0 ? (
            <span className="rounded-full border border-[#C7D2FE] bg-[#EEF2FF] px-3.5 py-1 text-xs font-semibold text-[#4338CA]">
              {matches.length} {matches.length === 1 ? 'match' : 'matches'} ({perfectCount} Perfect)
            </span>
          ) : null}
        </div>

        {matches.length === 0 ? (
          <EmptyState
            icon={Compass}
            title="No matching students found yet"
            description={`No sample students currently match teaching "${currentUser.teachSkill}" or learning "${currentUser.learnSkill}". Try updating your skills to popular topics like React, Spanish, Python, or UI/UX Design.`}
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {matches.map((student) => (
              <MatchCard
                key={student.id}
                student={student}
                onViewProfile={(profile) => setSelectedStudent(profile)}
              />
            ))}
          </div>
        )}
      </section>

      <ProfileModal student={selectedStudent} onClose={() => setSelectedStudent(null)} />
    </div>
  )
}
