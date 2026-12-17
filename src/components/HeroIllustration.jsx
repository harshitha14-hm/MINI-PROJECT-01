export default function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-lg">
      <div className="rounded-3xl border border-[#C7D2FE] bg-[#EEF2FF] p-5 shadow-card sm:p-7">
        {/* Top floating skill-exchange preview */}
        <div className="mb-4 flex items-center justify-between rounded-2xl border border-[#E0E7FF] bg-white px-4 py-3 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#4F46E5] text-xs font-bold text-white">
              AS
            </div>
            <div>
              <p className="text-xs font-semibold text-[#1E1B4B]">Aarav Sharma</p>
              <p className="text-[11px] text-slate-500">Teaches React &bull; Learns Spanish</p>
            </div>
          </div>
          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
            Perfect Match
          </span>
        </div>

        {/* Custom vector illustration of two students collaborating */}
        <div className="overflow-hidden rounded-2xl bg-white p-4 shadow-sm">
          <svg
            viewBox="0 0 420 240"
            className="h-auto w-full"
            role="img"
            aria-label="Illustration of two students sharing skills and studying together"
          >
            {/* Soft lavender backdrop */}
            <rect width="420" height="240" rx="16" fill="#F8FAFC" />
            <circle cx="95" cy="70" r="54" fill="#EEF2FF" />
            <circle cx="325" cy="78" r="58" fill="#F5F3FF" />

            {/* Exchange arrows */}
            <path
              d="M175 62 C195 45, 225 45, 245 62"
              fill="none"
              stroke="#4F46E5"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <polygon points="246,64 238,54 235,64" fill="#4F46E5" />
            <path
              d="M245 86 C225 103, 195 103, 175 86"
              fill="none"
              stroke="#8B5CF6"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <polygon points="174,84 182,94 185,84" fill="#8B5CF6" />

            {/* Center desk */}
            <rect x="65" y="182" width="290" height="14" rx="7" fill="#C7D2FE" />
            <rect x="92" y="196" width="12" height="32" rx="4" fill="#A5B4FC" />
            <rect x="316" y="196" width="12" height="32" rx="4" fill="#A5B4FC" />

            {/* Left Student */}
            <circle cx="115" cy="96" r="24" fill="#4F46E5" />
            <circle cx="115" cy="96" r="17" fill="#FDE68A" />
            <path d="M98 92 C100 76, 130 76, 132 92 Z" fill="#1E1B4B" />
            <path d="M84 182 C84 146, 146 146, 146 182 Z" fill="#4F46E5" />
            {/* Laptop left */}
            <polygon points="135,182 175,182 183,152 145,152" fill="#1E1B4B" />
            <rect x="128" y="178" width="52" height="5" rx="2.5" fill="#6366F1" />

            {/* Right Student */}
            <circle cx="305" cy="96" r="24" fill="#8B5CF6" />
            <circle cx="305" cy="96" r="17" fill="#FED7AA" />
            <path d="M287 95 C289 74, 322 74, 323 95 Z" fill="#312E81" />
            <path d="M274 182 C274 146, 336 146, 336 182 Z" fill="#8B5CF6" />
            {/* Notebook right */}
            <rect x="238" y="166" width="44" height="16" rx="3" fill="#DDD6FE" />
            <rect x="242" y="162" width="38" height="6" rx="2" fill="#4F46E5" />

            {/* Floating skill pills inside SVG */}
            <rect x="164" y="114" width="92" height="24" rx="12" fill="#EEF2FF" stroke="#C7D2FE" />
            <text
              x="210"
              y="130"
              textAnchor="middle"
              fontFamily="Inter, Arial, sans-serif"
              fontSize="11"
              fontWeight="700"
              fill="#4F46E5"
            >
              Peer Study Group
            </text>
          </svg>
        </div>

        {/* Bottom mini-stats */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-white px-3.5 py-2.5 shadow-sm">
            <p className="text-xs font-medium text-slate-500">Teaching Skill</p>
            <p className="mt-0.5 text-sm font-bold text-[#4F46E5]">React &amp; Tailwind</p>
          </div>
          <div className="rounded-xl bg-white px-3.5 py-2.5 shadow-sm">
            <p className="text-xs font-medium text-slate-500">Learning Goal</p>
            <p className="mt-0.5 text-sm font-bold text-[#8B5CF6]">Conversational Spanish</p>
          </div>
        </div>
      </div>
    </div>
  )
}
