/**
 * Normalizes a skill string for case-insensitive matching.
 */
export function normalizeSkill(skill) {
  return String(skill || '').trim().toLowerCase()
}

/**
 * Computes compatibility between the current user and candidate students.
 * - "Perfect Match": candidate teaches what user wants to learn AND wants to learn what user teaches.
 * - "Potential Match": at least one side aligns (they teach what user wants OR want what user teaches).
 * Perfect matches are always sorted first.
 */
export function getSuggestedMatches(currentUser, students) {
  if (!currentUser) return []

  const userTeach = normalizeSkill(currentUser.teachSkill)
  const userLearn = normalizeSkill(currentUser.learnSkill)

  if (!userTeach && !userLearn) return []

  const matches = []

  for (const student of students) {
    if (student.id === currentUser.id) continue

    const studentTeach = normalizeSkill(student.teachSkill)
    const studentLearn = normalizeSkill(student.learnSkill)

    const teachesWhatUserWants = Boolean(userLearn && studentTeach === userLearn)
    const wantsWhatUserTeaches = Boolean(userTeach && studentLearn === userTeach)

    if (teachesWhatUserWants && wantsWhatUserTeaches) {
      matches.push({
        ...student,
        matchType: 'Perfect Match',
        matchRank: 0,
        matchReason: `Teaches ${student.teachSkill} and wants to learn ${student.learnSkill}`,
      })
    } else if (teachesWhatUserWants || wantsWhatUserTeaches) {
      const reason = teachesWhatUserWants
        ? `Can teach you ${student.teachSkill}`
        : `Wants to learn ${student.learnSkill} from you`

      matches.push({
        ...student,
        matchType: 'Potential Match',
        matchRank: 1,
        matchReason: reason,
      })
    }
  }

  return matches.sort((a, b) => a.matchRank - b.matchRank || a.name.localeCompare(b.name))
}
