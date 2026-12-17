/**
 * Generates clean, self-contained SVG data-URI avatars so profile images
 * render crisply without relying on external image hosts.
 */
export function createAvatarSvg(initials, bgColor = '#4F46E5', accentColor = '#8B5CF6') {
  const safeInitials = String(initials || 'SS').slice(0, 2).toUpperCase()
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${bgColor}" />
          <stop offset="100%" stop-color="${accentColor}" />
        </linearGradient>
      </defs>
      <rect width="96" height="96" rx="48" fill="url(#g)" />
      <circle cx="76" cy="20" r="14" fill="#FFFFFF" fill-opacity="0.14" />
      <circle cx="22" cy="78" r="18" fill="#FFFFFF" fill-opacity="0.10" />
      <text
        x="50%"
        y="53%"
        dominant-baseline="middle"
        text-anchor="middle"
        fill="#FFFFFF"
        font-family="Inter, Arial, sans-serif"
        font-size="34"
        font-weight="700"
        letter-spacing="1"
      >${safeInitials}</text>
    </svg>
  `.trim()

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}
