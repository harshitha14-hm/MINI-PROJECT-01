const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateEmail(email) {
  const trimmed = String(email || '').trim()
  if (!trimmed) return 'Email address is required.'
  if (!EMAIL_REGEX.test(trimmed)) return 'Please enter a valid email address.'
  return ''
}

export function validatePassword(password, { minLength = 6, checkLength = true } = {}) {
  const value = String(password || '')
  if (!value.trim()) return 'Password is required.'
  if (checkLength && value.length < minLength) {
    return `Password must be at least ${minLength} characters.`
  }
  return ''
}

export function validateRegistrationForm({ name, email, password }) {
  const errors = {}

  if (!String(name || '').trim()) {
    errors.name = 'Full name is required.'
  } else if (String(name).trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  const emailError = validateEmail(email)
  if (emailError) errors.email = emailError

  const passwordError = validatePassword(password, { minLength: 6, checkLength: true })
  if (passwordError) errors.password = passwordError

  return errors
}

export function validateLoginForm({ email, password }) {
  const errors = {}

  const emailError = validateEmail(email)
  if (emailError) errors.email = emailError

  const passwordError = validatePassword(password, { checkLength: false })
  if (passwordError) errors.password = passwordError

  return errors
}

export function validateSkillsForm({ teachSkill, learnSkill }) {
  const errors = {}
  const cleanTeach = String(teachSkill || '').trim()
  const cleanLearn = String(learnSkill || '').trim()

  if (!cleanTeach) {
    errors.teachSkill = 'Please enter a skill you can teach.'
  }

  if (!cleanLearn) {
    errors.learnSkill = 'Please enter a skill you want to learn.'
  }

  if (cleanTeach && cleanLearn && cleanTeach.toLowerCase() === cleanLearn.toLowerCase()) {
    errors.learnSkill = 'Teaching and learning skills should be different.'
  }

  return errors
}

export function validateCreateGroupForm({ title, skill, description, maxMembers, schedule }) {
  const errors = {}

  if (!String(title || '').trim()) {
    errors.title = 'Group title is required.'
  }

  if (!String(skill || '').trim()) {
    errors.skill = 'Skill or subject is required.'
  }

  if (!String(description || '').trim()) {
    errors.description = 'Description is required.'
  }

  const parsedMax = Number(maxMembers)
  if (!String(maxMembers || '').trim()) {
    errors.maxMembers = 'Maximum members is required.'
  } else if (!Number.isInteger(parsedMax) || parsedMax < 2 || parsedMax > 100) {
    errors.maxMembers = 'Enter a whole number between 2 and 100.'
  }

  if (!String(schedule || '').trim()) {
    errors.schedule = 'Schedule is required.'
  }

  return errors
}
