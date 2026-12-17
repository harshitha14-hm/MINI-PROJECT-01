import { useState } from 'react'
import { LayoutDashboard, LogOut, Menu, UserCheck, UserX, X } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Logo from './Logo'

export default function Navbar() {
  const { isSignedIn, currentUser, toggleSampleUser, logout } = useApp()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    setMobileMenuOpen(false)
    navigate('/')
  }

  const handleToggleDemo = () => {
    const willSignIn = !isSignedIn
    toggleSampleUser()
    setMobileMenuOpen(false)
    if (!willSignIn && location.pathname === '/dashboard') {
      navigate('/')
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#E0E7FF] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Logo to="/" />

        {/* Desktop controls */}
        <div className="hidden items-center gap-3 md:flex">
          {/* Sample-user toggle for demonstration */}
          <button
            type="button"
            onClick={handleToggleDemo}
            aria-pressed={isSignedIn}
            title="Prototype toggle: switch between visitor and signed-in sample student states"
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
              isSignedIn
                ? 'border-[#C7D2FE] bg-[#EEF2FF] text-[#4338CA] hover:bg-[#E0E7FF]'
                : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
            }`}
          >
            {isSignedIn ? (
              <>
                <UserCheck className="h-3.5 w-3.5 text-[#4F46E5]" aria-hidden="true" />
                <span>Sample User: Signed In</span>
              </>
            ) : (
              <>
                <UserX className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span>Sample User: Visitor</span>
              </>
            )}
          </button>

          {isSignedIn && currentUser ? (
            <>
              <Link
                to="/dashboard"
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${
                  location.pathname === '/dashboard'
                    ? 'bg-[#EEF2FF] text-[#4F46E5]'
                    : 'text-[#1E1B4B] hover:bg-slate-100'
                }`}
              >
                <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                Dashboard
              </Link>

              <div className="flex items-center gap-2.5 rounded-full border border-[#E0E7FF] bg-[#F8FAFC] py-1 pl-1.5 pr-3">
                <div className="relative">
                  <img
                    src={currentUser.avatar}
                    alt={`${currentUser.name} avatar`}
                    className="h-7 w-7 rounded-full object-cover"
                  />
                  <span
                    className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500"
                    title="Signed-in sample profile indicator"
                  />
                </div>
                <span className="text-sm font-semibold text-[#1E1B4B]">
                  {currentUser.name}
                </span>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-[#1E1B4B] transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-secondary px-4 py-2">
                Login
              </Link>
              <Link to="/register" className="btn-primary px-4 py-2">
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-[#E0E7FF] p-2 text-[#1E1B4B] hover:bg-[#EEF2FF] md:hidden"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen ? (
        <div className="border-t border-[#E0E7FF] bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={handleToggleDemo}
              aria-pressed={isSignedIn}
              className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-semibold ${
                isSignedIn
                  ? 'border-[#C7D2FE] bg-[#EEF2FF] text-[#4338CA]'
                  : 'border-slate-200 bg-slate-50 text-slate-700'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                {isSignedIn ? (
                  <UserCheck className="h-4 w-4 text-[#4F46E5]" />
                ) : (
                  <UserX className="h-4 w-4 text-slate-500" />
                )}
                {isSignedIn ? 'Sample User: Signed In' : 'Sample User: Visitor'}
              </span>
              <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-medium shadow-sm">
                Switch
              </span>
            </button>

            {isSignedIn && currentUser ? (
              <>
                <div className="flex items-center gap-3 rounded-xl border border-[#E0E7FF] bg-[#F8FAFC] p-3">
                  <div className="relative">
                    <img
                      src={currentUser.avatar}
                      alt={`${currentUser.name} avatar`}
                      className="h-9 w-9 rounded-full"
                    />
                    <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1E1B4B]">{currentUser.name}</p>
                    <p className="text-xs text-slate-500">Sample Student Profile</p>
                  </div>
                </div>

                <Link
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-secondary w-full justify-center"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-semibold text-rose-700"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-secondary justify-center"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-primary justify-center"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </header>
  )
}
