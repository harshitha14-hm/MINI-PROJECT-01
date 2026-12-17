import { AlertCircle, CheckCircle2, FolderHeart, PlusCircle, Users } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useApp } from '../context/AppContext'
import { validateCreateGroupForm } from '../utils/validation'
import EmptyState from './EmptyState'
import GroupCard from './GroupCard'

const INITIAL_GROUP_FORM = {
  title: '',
  skill: '',
  description: '',
  maxMembers: '8',
  schedule: '',
}

export default function GroupsTab() {
  const { currentUser, groups, createGroup, joinGroup, leaveGroup, deleteGroup } = useApp()

  const [form, setForm] = useState(INITIAL_GROUP_FORM)
  const [errors, setErrors] = useState({})
  const [formFeedback, setFormFeedback] = useState({ type: '', text: '' })
  const [actionBanner, setActionBanner] = useState({ type: '', text: '' })

  const { suggestedGroups, myGroups } = useMemo(() => {
    const mine = []
    const suggested = []

    for (const group of groups) {
      const isHost = group.hostId === currentUser.id
      const isMember = group.memberIds.includes(currentUser.id)

      if (isHost || isMember) {
        mine.push(group)
      } else {
        suggested.push(group)
      }
    }

    return { suggestedGroups: suggested, myGroups: mine }
  }, [groups, currentUser.id])

  const handleFieldChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
    setFormFeedback({ type: '', text: '' })
  }

  const handleCreateSubmit = (e) => {
    e.preventDefault()
    setFormFeedback({ type: '', text: '' })

    const validationErrors = validateCreateGroupForm(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setFormFeedback({
        type: 'error',
        text: 'Please fix the highlighted fields before creating your study group.',
      })
      return
    }

    const result = createGroup(form)
    if (result.ok) {
      setForm(INITIAL_GROUP_FORM)
      setErrors({})
      setFormFeedback({
        type: 'success',
        text: `Study group "${result.group.title}" created and added to My Groups!`,
      })
    } else {
      setFormFeedback({ type: 'error', text: result.error })
    }
  }

  const handleJoin = (groupId) => {
    const result = joinGroup(groupId)
    if (result.ok) {
      setActionBanner({
        type: 'success',
        text: `Joined "${result.groupTitle}". It is now listed under My Groups.`,
      })
    } else {
      setActionBanner({ type: 'error', text: result.error })
    }
  }

  const handleLeave = (groupId) => {
    const result = leaveGroup(groupId)
    if (result.ok) {
      setActionBanner({
        type: 'success',
        text: `You left "${result.groupTitle}".`,
      })
    } else {
      setActionBanner({ type: 'error', text: result.error })
    }
  }

  const handleDelete = (groupId) => {
    const result = deleteGroup(groupId)
    if (result.ok) {
      setActionBanner({
        type: 'success',
        text: `Deleted your group "${result.groupTitle}".`,
      })
    } else {
      setActionBanner({ type: 'error', text: result.error })
    }
  }

  return (
    <div className="space-y-10">
      {actionBanner.text ? (
        <div
          role="status"
          className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm font-medium ${
            actionBanner.type === 'error'
              ? 'border-rose-200 bg-rose-50 text-rose-700'
              : 'border-emerald-200 bg-emerald-50 text-emerald-700'
          }`}
        >
          <span className="flex items-center gap-2">
            {actionBanner.type === 'error' ? (
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            {actionBanner.text}
          </span>
          <button
            type="button"
            onClick={() => setActionBanner({ type: '', text: '' })}
            className="text-xs font-semibold underline underline-offset-2"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      {/* A. Create Group Form */}
      <section aria-labelledby="create-group-heading" className="card-surface p-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5]">
            <PlusCircle className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 id="create-group-heading" className="text-lg font-bold text-[#1E1B4B]">
              Create a Study Group
            </h2>
            <p className="text-sm text-slate-600">
              Start a peer learning circle and invite fellow students to join.
            </p>
          </div>
        </div>

        {formFeedback.text ? (
          <div
            role="status"
            className={`mt-4 flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold ${
              formFeedback.type === 'error'
                ? 'border-rose-200 bg-rose-50 text-rose-700'
                : 'border-emerald-200 bg-emerald-50 text-emerald-700'
            }`}
          >
            {formFeedback.type === 'error' ? (
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>{formFeedback.text}</span>
          </div>
        ) : null}

        <form onSubmit={handleCreateSubmit} noValidate className="mt-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2">
              <label htmlFor="grp-title" className="mb-1.5 block text-sm font-semibold text-[#1E1B4B]">
                Group title
              </label>
              <input
                id="grp-title"
                name="title"
                type="text"
                value={form.title}
                onChange={handleFieldChange}
                placeholder="e.g. Weekend TypeScript Workshop"
                className={`input-field ${errors.title ? 'input-field-error' : ''}`}
                aria-invalid={Boolean(errors.title)}
                aria-describedby="grp-title-error"
              />
              <p id="grp-title-error" className="mt-1 min-h-[1rem] text-xs font-medium text-rose-600">
                {errors.title || ''}
              </p>
            </div>

            <div>
              <label htmlFor="grp-skill" className="mb-1.5 block text-sm font-semibold text-[#1E1B4B]">
                Skill or subject
              </label>
              <input
                id="grp-skill"
                name="skill"
                type="text"
                value={form.skill}
                onChange={handleFieldChange}
                placeholder="e.g. TypeScript"
                className={`input-field ${errors.skill ? 'input-field-error' : ''}`}
                aria-invalid={Boolean(errors.skill)}
                aria-describedby="grp-skill-error"
              />
              <p id="grp-skill-error" className="mt-1 min-h-[1rem] text-xs font-medium text-rose-600">
                {errors.skill || ''}
              </p>
            </div>

            <div>
              <label htmlFor="grp-max" className="mb-1.5 block text-sm font-semibold text-[#1E1B4B]">
                Maximum members
              </label>
              <input
                id="grp-max"
                name="maxMembers"
                type="number"
                min="2"
                max="100"
                value={form.maxMembers}
                onChange={handleFieldChange}
                placeholder="8"
                className={`input-field ${errors.maxMembers ? 'input-field-error' : ''}`}
                aria-invalid={Boolean(errors.maxMembers)}
                aria-describedby="grp-max-error"
              />
              <p id="grp-max-error" className="mt-1 min-h-[1rem] text-xs font-medium text-rose-600">
                {errors.maxMembers || ''}
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="grp-schedule"
                className="mb-1.5 block text-sm font-semibold text-[#1E1B4B]"
              >
                Schedule
              </label>
              <input
                id="grp-schedule"
                name="schedule"
                type="text"
                value={form.schedule}
                onChange={handleFieldChange}
                placeholder="e.g. Wednesdays, 5:30 PM"
                className={`input-field ${errors.schedule ? 'input-field-error' : ''}`}
                aria-invalid={Boolean(errors.schedule)}
                aria-describedby="grp-schedule-error"
              />
              <p
                id="grp-schedule-error"
                className="mt-1 min-h-[1rem] text-xs font-medium text-rose-600"
              >
                {errors.schedule || ''}
              </p>
            </div>

            <div>
              <label htmlFor="grp-desc" className="mb-1.5 block text-sm font-semibold text-[#1E1B4B]">
                Description
              </label>
              <input
                id="grp-desc"
                name="description"
                type="text"
                value={form.description}
                onChange={handleFieldChange}
                placeholder="Short summary of goals and weekly format"
                className={`input-field ${errors.description ? 'input-field-error' : ''}`}
                aria-invalid={Boolean(errors.description)}
                aria-describedby="grp-desc-error"
              />
              <p id="grp-desc-error" className="mt-1 min-h-[1rem] text-xs font-medium text-rose-600">
                {errors.description || ''}
              </p>
            </div>
          </div>

          <div className="flex justify-end">
            <button type="submit" className="btn-primary">
              <PlusCircle className="h-4 w-4" aria-hidden="true" />
              Create Group
            </button>
          </div>
        </form>
      </section>

      {/* B. Suggested Groups */}
      <section aria-labelledby="suggested-groups-heading">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              id="suggested-groups-heading"
              className="flex items-center gap-2 text-xl font-bold text-[#1E1B4B]"
            >
              <Users className="h-5 w-5 text-[#4F46E5]" aria-hidden="true" />
              Suggested Groups
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Open study circles you haven&apos;t joined yet. Full groups are clearly marked.
            </p>
          </div>
          <span className="rounded-full border border-[#C7D2FE] bg-[#EEF2FF] px-3 py-1 text-xs font-semibold text-[#4338CA]">
            {suggestedGroups.length} available
          </span>
        </div>

        {suggestedGroups.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No suggested groups available"
            description="You've already joined or hosted all listed study groups! Create a new group above to start a fresh circle."
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {suggestedGroups.map((group) => (
              <GroupCard
                key={group.id}
                group={group}
                variant="suggested"
                onJoin={handleJoin}
              />
            ))}
          </div>
        )}
      </section>

      {/* C. My Groups */}
      <section aria-labelledby="my-groups-heading">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              id="my-groups-heading"
              className="flex items-center gap-2 text-xl font-bold text-[#1E1B4B]"
            >
              <FolderHeart className="h-5 w-5 text-[#8B5CF6]" aria-hidden="true" />
              My Groups
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Groups you host (can delete) or joined as a member (can leave).
            </p>
          </div>
          <span className="rounded-full border border-[#DDD6FE] bg-[#F5F3FF] px-3 py-1 text-xs font-semibold text-[#6D28D9]">
            {myGroups.length} {myGroups.length === 1 ? 'group' : 'groups'}
          </span>
        </div>

        {myGroups.length === 0 ? (
          <EmptyState
            icon={FolderHeart}
            title="You haven't joined or created any groups yet"
            description="Join a group from Suggested Groups above or create your own study group to collaborate with peers."
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {myGroups.map((group) => (
              <GroupCard
                key={group.id}
                group={group}
                variant="my"
                isHost={group.hostId === currentUser.id}
                onLeave={handleLeave}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
