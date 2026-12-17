import { ArrowRight, BookOpenCheck, Compass, Sparkles, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import HeroIllustration from '../components/HeroIllustration'
import { useApp } from '../context/AppContext'

const STEPS = [
  {
    step: '01',
    title: 'List Your Skills.',
    description:
      'Add one skill you feel confident teaching and one skill you want to learn in under a minute.',
    icon: BookOpenCheck,
  },
  {
    step: '02',
    title: 'Get Matched.',
    description:
      'Discover peers with complementary goals, with mutual Perfect Matches highlighted right at the top.',
    icon: Compass,
  },
  {
    step: '03',
    title: 'Learn Together.',
    description:
      'Connect with study partners or join collaborative learning groups that fit your weekly schedule.',
    icon: Users,
  },
]

export default function HomePage() {
  const { isSignedIn, signInAsDemo } = useApp()

  return (
    <div className="bg-[#F8FAFC]">
      {/* Hero Section */}
      <section className="border-b border-[#E0E7FF] bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-2 lg:gap-12">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C7D2FE] bg-[#EEF2FF] px-3.5 py-1 text-xs font-semibold text-[#4F46E5]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Peer-to-Peer Student Learning Platform
            </span>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#1E1B4B] sm:text-5xl">
              Share Skills. <span className="text-[#4F46E5]">Learn Together.</span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Skill Swap connects students and hobbyists to trade what they know for what they want
              to master. Teach one skill, pick up a new one, and grow alongside supportive study
              groups.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {isSignedIn ? (
                <>
                  <Link to="/dashboard" className="btn-primary px-6 py-3 text-base">
                    Open Dashboard
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link to="/dashboard?tab=groups" className="btn-secondary px-6 py-3 text-base">
                    Explore Study Groups
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/register" className="btn-primary px-6 py-3 text-base">
                    Register
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link to="/login" className="btn-secondary px-6 py-3 text-base">
                    Login
                  </Link>
                  <Link
                    to="/dashboard"
                    onClick={signInAsDemo}
                    className="text-sm font-semibold text-[#4F46E5] underline decoration-[#C7D2FE] underline-offset-4 hover:text-[#4338CA]"
                  >
                    Try Demo Dashboard
                  </Link>
                </>
              )}
            </div>

            <div className="mt-8 grid max-w-md grid-cols-3 gap-4 border-t border-slate-100 pt-6">
              <div>
                <p className="text-xl font-bold text-[#1E1B4B]">1-to-1</p>
                <p className="text-xs text-slate-500">Skill matching</p>
              </div>
              <div>
                <p className="text-xl font-bold text-[#1E1B4B]">Peer</p>
                <p className="text-xs text-slate-500">Study circles</p>
              </div>
              <div>
                <p className="text-xl font-bold text-[#1E1B4B]">100%</p>
                <p className="text-xs text-slate-500">Student-friendly</p>
              </div>
            </div>
          </div>

          <HeroIllustration />
        </div>
      </section>

      {/* How It Works Section */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-[#4F46E5]">
            Simple &amp; Collaborative
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1E1B4B] sm:text-4xl">
            How It Works
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Start exchanging knowledge in three clear steps—no complicated setup required.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.step}
                className="card-surface flex flex-col p-6 hover:-translate-y-0.5 hover:shadow-cardHover"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF2FF] text-[#4F46E5]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="text-sm font-bold text-[#8B5CF6]">Step {item.step}</span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#1E1B4B]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Call To Action Section */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 md:pb-20">
        <div className="rounded-3xl border border-[#C7D2FE] bg-[#EEF2FF] px-6 py-10 text-center shadow-card sm:px-12 sm:py-14">
          <h2 className="text-2xl font-bold tracking-tight text-[#1E1B4B] sm:text-3xl">
            Ready to swap your first skill?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Create a sample student profile, find a Perfect Match, or join a weekly study group in
            seconds.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            {isSignedIn ? (
              <Link to="/dashboard" className="btn-primary px-6 py-3">
                Go to Your Dashboard
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            ) : (
              <>
                <Link to="/register" className="btn-primary px-6 py-3">
                  Get Started Free
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link to="/login" className="btn-secondary px-6 py-3">
                  Sign In to Demo
                </Link>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
