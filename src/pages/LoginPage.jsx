import { AlertCircle, Info, LogIn } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { SAMPLE_CREDENTIALS } from '../data/sampleData'
import { validateLoginForm } from '../utils/validation'

export default function LoginPage() {
  const { login } = useApp()
  const navigate = useNavigate()

  const [form, setForm] = useState({ email: '', password: '' })
  const [fieldErrors, setFieldErrors] = useState({})
  const [authError, setAuthError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setFieldErrors((prev) => ({ ...prev, [name]: '' }))
    setAuthError('')
  }

  const handleFillSample = () => {
    setForm({
      email: SAMPLE_CREDENTIALS[0].email,
      password: SAMPLE_CREDENTIALS[0].password,
    })
    setFieldErrors({})
    setAuthError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errors = validateLoginForm(form)
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors)
      return
    }

    const result = login(form.email, form.password)
    if (!result.ok) {
      setAuthError(result.error)
      return
    }

    navigate('/dashboard')
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-14rem)] max-w-6xl items-center justify-center px-4 py-12 sm:px-6">
      <div className="card-surface w-full max-w-md p-6 sm:p-8">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF2FF] text-[#4F46E5]">
            <LogIn className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-[#1E1B4B]">Welcome Back</h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Sign in with a sample student profile to explore Skill Swap.
          </p>
        </div>

        {/* Demo credentials banner */}
        <div className="mt-5 rounded-xl border border-[#C7D2FE] bg-[#EEF2FF]/70 p-3.5 text-xs text-[#1E1B4B]">
          <div className="flex items-start gap-2.5">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" aria-hidden="true" />
            <div className="flex-1">
              <p className="font-semibold">Prototype Sample Credentials</p>
              <p className="mt-0.5 text-slate-600">
                Email: <code className="font-semibold text-[#4338CA]">{SAMPLE_CREDENTIALS[0].email}</code>
                <br />
                Password: <code className="font-semibold text-[#4338CA]">{SAMPLE_CREDENTIALS[0].password}</code>
              </p>
              <button
                type="button"
                onClick={handleFillSample}
                className="mt-2 font-semibold text-[#4F46E5] underline underline-offset-2 hover:text-[#4338CA]"
              >
                Fill sample credentials
              </button>
            </div>
          </div>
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

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <div>
            <label htmlFor="login-email" className="mb-1.5 block text-sm font-semibold text-[#1E1B4B]">
              Email
            </label>
            <input
              id="login-email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="aarav@skillswap.edu"
              className={`input-field ${fieldErrors.email ? 'input-field-error' : ''}`}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby="login-email-error"
            />
            <p id="login-email-error" className="mt-1 min-h-[1rem] text-xs font-medium text-rose-600">
              {fieldErrors.email || ''}
            </p>
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="mb-1.5 block text-sm font-semibold text-[#1E1B4B]"
            >
              Password
            </label>
            <input
              id="login-password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter password"
              className={`input-field ${fieldErrors.password ? 'input-field-error' : ''}`}
              aria-invalid={Boolean(fieldErrors.password)}
              aria-describedby="login-password-error"
            />
            <p
              id="login-password-error"
              className="mt-1 min-h-[1rem] text-xs font-medium text-rose-600"
            >
              {fieldErrors.password || ''}
            </p>
          </div>

          <button type="submit" className="btn-primary w-full py-2.5">
            Login
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-600">
          Don&apos;t have a profile yet?{' '}
          <Link to="/register" className="font-semibold text-[#4F46E5] hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  )
}
