import { AlertCircle, UserPlus } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { validateRegistrationForm } from '../utils/validation'

export default function RegisterPage() {
  const { register } = useApp()
  const navigate = useNavigate()

  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [fieldErrors, setFieldErrors] = useState({})
  const [authError, setAuthError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setFieldErrors((prev) => ({ ...prev, [name]: '' }))
    setAuthError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errors = validateRegistrationForm(form)
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors)
      return
    }

    setIsSubmitting(true)
    setAuthError('')
    try {
      const result = await register(form)
      if (!result.ok) {
        if (result.field) {
          setFieldErrors({ [result.field]: result.error })
        } else {
          setAuthError(result.error)
        }
        return
      }

      navigate('/dashboard')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-14rem)] max-w-6xl items-center justify-center px-4 py-12 sm:px-6">
      <div className="card-surface w-full max-w-md p-6 sm:p-8">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF2FF] text-[#4F46E5]">
            <UserPlus className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-[#1E1B4B]">Create Your Account</h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Join Skill Swap to share what you know and learn with peers.
          </p>
        </div>

        {authError ? (
          <div
            role="alert"
            className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-medium text-rose-700"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{authError}</span>
          </div>
        ) : null}

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div>
            <label htmlFor="reg-name" className="mb-1.5 block text-sm font-semibold text-[#1E1B4B]">
              Full Name
            </label>
            <input
              id="reg-name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Jordan Lee"
              className={`input-field ${fieldErrors.name ? 'input-field-error' : ''}`}
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby="reg-name-error"
            />
            <p id="reg-name-error" className="mt-1 min-h-[1rem] text-xs font-medium text-rose-600">
              {fieldErrors.name || ''}
            </p>
          </div>

          <div>
            <label htmlFor="reg-email" className="mb-1.5 block text-sm font-semibold text-[#1E1B4B]">
              Email
            </label>
            <input
              id="reg-email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="jordan@university.edu"
              className={`input-field ${fieldErrors.email ? 'input-field-error' : ''}`}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby="reg-email-error"
            />
            <p id="reg-email-error" className="mt-1 min-h-[1rem] text-xs font-medium text-rose-600">
              {fieldErrors.email || ''}
            </p>
          </div>

          <div>
            <label
              htmlFor="reg-password"
              className="mb-1.5 block text-sm font-semibold text-[#1E1B4B]"
            >
              Password
            </label>
            <input
              id="reg-password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="At least 6 characters"
              className={`input-field ${fieldErrors.password ? 'input-field-error' : ''}`}
              aria-invalid={Boolean(fieldErrors.password)}
              aria-describedby="reg-password-error"
            />
            <p
              id="reg-password-error"
              className="mt-1 min-h-[1rem] text-xs font-medium text-rose-600"
            >
              {fieldErrors.password || ''}
            </p>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary w-full py-2.5 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'Creating account...' : 'Register'}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-[#4F46E5] hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}
