import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { createAvatarSvg } from '../assets/avatars'
import { SAMPLE_GROUPS, SAMPLE_STUDENTS } from '../data/sampleData'
import { auth } from '../firebase/config'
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

function buildStudentProfile({ id, name, email }) {
  const cleanName = String(name || '').trim() || 'SkillSwap Student'
  return {
    id,
    name: cleanName,
    email,
    role: 'Student & Hobbyist',
    bio: 'Excited to share knowledge, discover learning partners, and collaborate in study groups.',
    teachSkill: 'React',
    learnSkill: 'Spanish',
    avatar: createAvatarSvg(getInitials(cleanName), '#4F46E5', '#8B5CF6'),
  }
}

function upsertFirebaseAccount(prev, firebaseUser, overrideName) {
  const email = String(firebaseUser.email || '').trim().toLowerCase()
  const existing = prev.accounts.find(
    (acc) => acc.email.toLowerCase() === email || acc.profile?.id === firebaseUser.uid
  )

  const preferredName = String(overrideName || firebaseUser.displayName || '').trim()
  const fallbackName = existing?.profile?.name || email.split('@')[0] || 'SkillSwap Student'
  const resolvedName = preferredName || fallbackName

  const profile = existing
    ? {
        ...existing.profile,
        id: existing.profile.id || firebaseUser.uid,
        email,
        name: resolvedName,
        avatar:
          preferredName && preferredName !== existing.profile.name
            ? createAvatarSvg(getInitials(resolvedName), '#4F46E5', '#8B5CF6')
            : existing.profile.avatar,
      }
    : buildStudentProfile({ id: firebaseUser.uid, name: resolvedName, email })

  const nextAccounts = existing
    ? prev.accounts.map((acc) =>
        acc.email.toLowerCase() === existing.email.toLowerCase() ? { email, profile } : acc
      )
    : [...prev.accounts, { email, profile }]

  return {
    ...prev,
    accounts: nextAccounts,
  }
}

function getFirebaseAuthError(error) {
  const code = error?.code || ''
  switch (code) {
    case 'auth/email-already-in-use':
      return {
        field: 'email',
        message: 'An account with this email already exists. Please sign in instead.',
      }
    case 'auth/invalid-email':
      return {
        field: 'email',
        message: 'Please enter a valid email address.',
      }
    case 'auth/weak-password':
      return {
        field: 'password',
        message: 'Password is too weak. Please use at least 6 characters.',
      }
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return {
        message: 'Invalid email or password. Please check your credentials and try again.',
      }
    case 'auth/user-disabled':
      return {
        message: 'This account has been disabled. Please contact support.',
      }
    case 'auth/too-many-requests':
      return {
        message: 'Too many attempts. Please wait a moment and try again.',
      }
    case 'auth/network-request-failed':
      return {
        message: 'Network error. Please check your internet connection and try again.',
      }
    case 'auth/operation-not-allowed':
      return {
        message: 'Email/Password authentication is not enabled in your Firebase project.',
      }
    default:
      return {
        message: error?.message || 'Authentication failed. Please try again.',
      }
  }
}

function buildInitialState() {
  const saved = loadAppState()
  if (saved && Array.isArray(saved.accounts) && Array.isArray(saved.groups)) {
    return {
      accounts: saved.accounts.map(({ email, profile }) => ({ email, profile })),
      groups: saved.groups,
    }
  }

  return {
    accounts: [],
    groups: SAMPLE_GROUPS.map((group) => ({
      ...group,
      memberIds: [...group.memberIds],
    })),
  }
}

export function AppProvider({ children }) {
  const [state, setState] = useState(buildInitialState)
  const [authUser, setAuthUser] = useState(() => auth.currentUser)
  const [authLoading, setAuthLoading] = useState(true)

  useEffect(() => {
    saveAppState(state)
  }, [state])

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setAuthUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          displayName: firebaseUser.displayName,
        })
        setState((prev) => upsertFirebaseAccount(prev, firebaseUser))
      } else {
        setAuthUser(null)
      }
      setAuthLoading(false)
    })

    return () => unsubscribe()
  }, [])

  const isSignedIn = Boolean(authUser)

  const currentUser = useMemo(() => {
    if (!authUser) return null
    const email = String(authUser.email || '').trim().toLowerCase()
    const existing = state.accounts.find(
      (acc) => acc.email?.toLowerCase() === email || acc.profile?.id === authUser.uid
    )
    if (existing?.profile) return existing.profile

    return buildStudentProfile({
      id: authUser.uid,
      name: authUser.displayName || email.split('@')[0] || 'SkillSwap Student',
      email,
    })
  }, [authUser, state.accounts])

  const logout = async () => {
    await signOut(auth)
    setAuthUser(null)
  }

  const login = async (email, password) => {
    const normalizedEmail = String(email || '').trim().toLowerCase()

    try {
      const credential = await signInWithEmailAndPassword(auth, normalizedEmail, password)
      setAuthUser({
        uid: credential.user.uid,
        email: credential.user.email,
        displayName: credential.user.displayName,
      })
      setState((prev) => upsertFirebaseAccount(prev, credential.user))
      return { ok: true }
    } catch (error) {
      const { message } = getFirebaseAuthError(error)
      return { ok: false, error: message }
    }
  }

  const register = async ({ name, email, password }) => {
    const cleanName = String(name || '').trim()
    const cleanEmail = String(email || '').trim().toLowerCase()

    try {
      const credential = await createUserWithEmailAndPassword(auth, cleanEmail, password)
      await updateProfile(credential.user, { displayName: cleanName })
      setAuthUser({
        uid: credential.user.uid,
        email: credential.user.email,
        displayName: cleanName,
      })
      setState((prev) => upsertFirebaseAccount(prev, credential.user, cleanName))
      return { ok: true }
    } catch (error) {
      const { field, message } = getFirebaseAuthError(error)
      return { ok: false, field, error: message }
    }
  }

  const updateSkills = ({ teachSkill, learnSkill }) => {
    if (!currentUser) return { ok: false, error: 'Please sign in first.' }

    const cleanTeach = String(teachSkill || '').trim()
    const cleanLearn = String(learnSkill || '').trim()

    setState((prev) => {
      const exists = prev.accounts.some((acc) => acc.profile.id === currentUser.id)
      const nextAccounts = exists
        ? prev.accounts.map((acc) => {
            if (acc.profile.id !== currentUser.id) return acc
            return {
              ...acc,
              profile: {
                ...acc.profile,
                teachSkill: cleanTeach,
                learnSkill: cleanLearn,
              },
            }
          })
        : [
            ...prev.accounts,
            {
              email: currentUser.email,
              profile: {
                ...currentUser,
                teachSkill: cleanTeach,
                learnSkill: cleanLearn,
              },
            },
          ]

      return {
        ...prev,
        accounts: nextAccounts,
      }
    })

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
    isSignedIn,
    authLoading,
    currentUser,
    sampleStudents: SAMPLE_STUDENTS,
    groups: state.groups,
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
