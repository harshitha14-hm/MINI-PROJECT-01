import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { createAvatarSvg } from '../assets/avatars'
import {
  DEFAULT_SAMPLE_USER,
  SAMPLE_CREDENTIALS,
  SAMPLE_GROUPS,
  SAMPLE_STUDENTS,
} from '../data/sampleData'
import { loadAppState, saveAppState } from '../utils/storage'

const AppContext = createContext(null)

function getInitials(name) {
  const parts = String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
  if (parts.length === 0) return 'SS'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

function buildInitialState() {
  const saved = loadAppState()
  if (saved && Array.isArray(saved.accounts) && Array.isArray(saved.groups)) {
    return {
      isSignedIn: Boolean(saved.isSignedIn),
      activeEmail: saved.activeEmail || DEFAULT_SAMPLE_USER.email,
      accounts: saved.accounts,
      groups: saved.groups,
    }
  }

  return {
    isSignedIn: false,
    activeEmail: DEFAULT_SAMPLE_USER.email,
    accounts: [
      {
        email: DEFAULT_SAMPLE_USER.email,
        password: SAMPLE_CREDENTIALS[0].password,
        profile: { ...DEFAULT_SAMPLE_USER },
      },
    ],
    groups: SAMPLE_GROUPS.map((group) => ({
      ...group,
      memberIds: [...group.memberIds],
    })),
  }
}

export function AppProvider({ children }) {
  const [state, setState] = useState(buildInitialState)

  useEffect(() => {
    saveAppState(state)
  }, [state])

  const activeAccount = useMemo(() => {
    return (
      state.accounts.find(
        (acc) => acc.email.toLowerCase() === String(state.activeEmail).toLowerCase()
      ) || state.accounts[0]
    )
  }, [state.accounts, state.activeEmail])

  const currentUser = state.isSignedIn && activeAccount ? activeAccount.profile : null

  const toggleSampleUser = () => {
    setState((prev) => ({
      ...prev,
      isSignedIn: !prev.isSignedIn,
      activeEmail: prev.activeEmail || DEFAULT_SAMPLE_USER.email,
    }))
  }

  const signInAsDemo = () => {
    setState((prev) => ({
      ...prev,
      isSignedIn: true,
      activeEmail: prev.activeEmail || DEFAULT_SAMPLE_USER.email,
    }))
  }

  const logout = () => {
    setState((prev) => ({
      ...prev,
      isSignedIn: false,
    }))
  }

  const login = (email, password) => {
    const normalizedEmail = String(email || '').trim().toLowerCase()
    const match = state.accounts.find(
      (acc) => acc.email.toLowerCase() === normalizedEmail && acc.password === password
    )

    if (!match) {
      return {
        ok: false,
        error:
          'Invalid sample credentials. Use aarav@skillswap.edu / demo1234 or register a new demo account.',
      }
    }

    setState((prev) => ({
      ...prev,
      isSignedIn: true,
      activeEmail: match.email,
    }))

    return { ok: true, user: match.profile }
  }

  const register = ({ name, email, password }) => {
    const cleanName = String(name || '').trim()
    const cleanEmail = String(email || '').trim().toLowerCase()

    const alreadyExists = state.accounts.some(
      (acc) => acc.email.toLowerCase() === cleanEmail
    )

    if (alreadyExists) {
      return {
        ok: false,
        field: 'email',
        error: 'This email is already used by a sample profile. Please sign in instead.',
      }
    }

    const newProfile = {
      id: `student-${Date.now()}`,
      name: cleanName,
      email: cleanEmail,
      role: 'Student & Hobbyist',
      bio: 'Excited to share knowledge, discover learning partners, and collaborate in study groups.',
      teachSkill: 'React',
      learnSkill: 'Spanish',
      avatar: createAvatarSvg(getInitials(cleanName), '#4F46E5', '#8B5CF6'),
    }

    setState((prev) => ({
      ...prev,
      isSignedIn: true,
      activeEmail: cleanEmail,
      accounts: [
        ...prev.accounts,
        {
          email: cleanEmail,
          password,
          profile: newProfile,
        },
      ],
    }))

    return { ok: true, user: newProfile }
  }

  const updateSkills = ({ teachSkill, learnSkill }) => {
    if (!currentUser) return { ok: false, error: 'Please sign in first.' }

    const cleanTeach = String(teachSkill || '').trim()
    const cleanLearn = String(learnSkill || '').trim()

    setState((prev) => ({
      ...prev,
      accounts: prev.accounts.map((acc) => {
        if (acc.profile.id !== currentUser.id) return acc
        return {
          ...acc,
          profile: {
            ...acc.profile,
            teachSkill: cleanTeach,
            learnSkill: cleanLearn,
          },
        }
      }),
    }))

    return { ok: true }
  }

  const createGroup = ({ title, skill, description, maxMembers, schedule }) => {
    if (!currentUser) return { ok: false, error: 'Please sign in to create a group.' }

    const newGroup = {
      id: `grp-${Date.now()}`,
      title: String(title || '').trim(),
      skill: String(skill || '').trim(),
      hostId: currentUser.id,
      hostName: currentUser.name,
      description: String(description || '').trim(),
      schedule: String(schedule || '').trim(),
      maxMembers: Number(maxMembers),
      currentMembers: 1,
      memberIds: [currentUser.id],
    }

    setState((prev) => ({
      ...prev,
      groups: [newGroup, ...prev.groups],
    }))

    return { ok: true, group: newGroup }
  }

  const joinGroup = (groupId) => {
    if (!currentUser) return { ok: false, error: 'Please sign in to join a group.' }

    let result = { ok: false, error: 'Group not found.' }

    setState((prev) => {
      const target = prev.groups.find((g) => g.id === groupId)
      if (!target) return prev

      if (target.memberIds.includes(currentUser.id) || target.hostId === currentUser.id) {
        result = { ok: false, error: 'You are already a member of this group.' }
        return prev
      }

      if (target.currentMembers >= target.maxMembers) {
        result = { ok: false, error: 'This group is already full.' }
        return prev
      }

      result = { ok: true, groupTitle: target.title }

      return {
        ...prev,
        groups: prev.groups.map((g) => {
          if (g.id !== groupId) return g
          const nextMemberIds = [...g.memberIds, currentUser.id]
          return {
            ...g,
            memberIds: nextMemberIds,
            currentMembers: nextMemberIds.length,
          }
        }),
      }
    })

    return result
  }

  const leaveGroup = (groupId) => {
    if (!currentUser) return { ok: false, error: 'Please sign in first.' }

    let result = { ok: false, error: 'Unable to leave group.' }

    setState((prev) => {
      const target = prev.groups.find((g) => g.id === groupId)
      if (!target) return prev

      if (target.hostId === currentUser.id) {
        result = { ok: false, error: 'As the host, use Delete to remove your group.' }
        return prev
      }

      if (!target.memberIds.includes(currentUser.id)) {
        result = { ok: false, error: 'You are not a member of this group.' }
        return prev
      }

      result = { ok: true, groupTitle: target.title }

      return {
        ...prev,
        groups: prev.groups.map((g) => {
          if (g.id !== groupId) return g
          const nextMemberIds = g.memberIds.filter((id) => id !== currentUser.id)
          return {
            ...g,
            memberIds: nextMemberIds,
            currentMembers: nextMemberIds.length,
          }
        }),
      }
    })

    return result
  }

  const deleteGroup = (groupId) => {
    if (!currentUser) return { ok: false, error: 'Please sign in first.' }

    let result = { ok: false, error: 'Only the host can delete this group.' }

    setState((prev) => {
      const target = prev.groups.find((g) => g.id === groupId)
      if (!target || target.hostId !== currentUser.id) return prev

      result = { ok: true, groupTitle: target.title }
      return {
        ...prev,
        groups: prev.groups.filter((g) => g.id !== groupId),
      }
    })

    return result
  }

  const value = {
    isSignedIn: state.isSignedIn,
    currentUser,
    sampleStudents: SAMPLE_STUDENTS,
    groups: state.groups,
    toggleSampleUser,
    signInAsDemo,
    logout,
    login,
    register,
    updateSkills,
    createGroup,
    joinGroup,
    leaveGroup,
    deleteGroup,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return ctx
}
