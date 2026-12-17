import { Lock, Sparkles, UserCheck, Users } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import GroupsTab from '../components/GroupsTab'
import SkillsAndMatchesTab from '../components/SkillsAndMatchesTab'
import { useApp } from '../context/AppContext'

export default function DashboardPage() {
  const { isSignedIn, currentUser, signInAsDemo } = useApp()
  const [searchParams, setSearchParams] = useSearchParams()

  const initialTab = searchParams.get('tab') === 'groups' ? 'groups' : 'skills'
  const [activeTab, setActiveTab] = useState(initialTab)

  useEffect(() => {
    const paramTab = searchParams.get('tab')
    if (paramTab === 'groups' || paramTab === 'skills') {
      setActiveTab(paramTab)
    }
  }, [searchParams])

  const handleTabChange = (tab) => {
    setActiveTab(tab)
    setSearchParams({ tab }, { replace: true })
  }

  if (!isSignedIn || !currentUser) {
    return (
      <div className="mx-auto flex min-h-[calc(100vh-14rem)] max-w-6xl items-center justify-center px-4 py-12 sm:px-6">
        <div className="card-surface max-w-lg p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EEF2FF] text-[#4F46E5]">
            <Lock className="h-7 w-7" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-[#1E1B4B]">Visitor Mode Active</h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Sign in with a sample student profile—or toggle the Sample User switch in the navbar—to
            update your skills, view suggested matches, and join or create study groups.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button type="button" onClick={signInAsDemo} className="btn-primary">
              <UserCheck className="h-4 w-4" aria-hidden="true" />
              Sign In as Sample Student
            </button>
            <Link to="/login" className="btn-secondary">
              Go to Login
            </Link>
            <Link
              to="/register"
              className="text-sm font-semibold text-[#4F46E5] hover:underline"
            >
              Register New Profile
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Dashboard header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E0E7FF] pb-6 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center rounded-full bg-[#EEF2FF] px-3 py-1 text-xs font-semibold text-[#4F46E5]">
            Student Dashboard
          </span>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[#1E1B4B] sm:text-3xl">
            Welcome, {currentUser.name}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Manage your skill exchange profile, browse peer matches, and collaborate in study
            groups.
          </p>
        </div>

        {/* Two main dashboard tabs */}
        <div
          role="tablist"
          aria-label="Dashboard sections"
          className="inline-flex rounded-2xl border border-[#E0E7FF] bg-white p-1.5 shadow-sm"
        >
          <button
            type="button"
            role="tab"
            id="tab-skills"
            aria-selected={activeTab === 'skills'}
            aria-controls="panel-skills"
            onClick={() => handleTabChange('skills')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
              activeTab === 'skills'
                ? 'bg-[#4F46E5] text-white shadow-sm'
                : 'text-slate-600 hover:bg-[#EEF2FF] hover:text-[#1E1B4B]'
            }`}
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Skills and Matches
          </button>

          <button
            type="button"
            role="tab"
            id="tab-groups"
            aria-selected={activeTab === 'groups'}
            aria-controls="panel-groups"
            onClick={() => handleTabChange('groups')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
              activeTab === 'groups'
                ? 'bg-[#4F46E5] text-white shadow-sm'
                : 'text-slate-600 hover:bg-[#EEF2FF] hover:text-[#1E1B4B]'
            }`}
          >
            <Users className="h-4 w-4" aria-hidden="true" />
            Groups
          </button>
        </div>
      </div>

      {/* Tab content */}
      <div className="mt-8">
        {activeTab === 'skills' ? (
          <div id="panel-skills" role="tabpanel" aria-labelledby="tab-skills">
            <SkillsAndMatchesTab />
          </div>
        ) : (
          <div id="panel-groups" role="tabpanel" aria-labelledby="tab-groups">
            <GroupsTab />
          </div>
        )}
      </div>
    </div>
  )
}
