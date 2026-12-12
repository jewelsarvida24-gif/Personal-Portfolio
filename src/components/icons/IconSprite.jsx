// All icons, drawn once in a Windows XP style. Render <IconSprite /> one time at the top of the app,
// then use <Icon name="i-folder" /> anywhere. To add an icon, add a <symbol> here.
export default function IconSprite() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="g-folder" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff3b0" />
          <stop offset="1" stopColor="#efc236" />
        </linearGradient>
        <linearGradient id="g-folder-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e4b02c" />
          <stop offset="1" stopColor="#c98f12" />
        </linearGradient>
        <linearGradient id="g-page" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#dfe6f2" />
        </linearGradient>
        <linearGradient id="g-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3f86e8" />
          <stop offset="1" stopColor="#a9d4f8" />
        </linearGradient>
        <linearGradient id="g-green" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8be08b" />
          <stop offset="0.5" stopColor="#3fb23f" />
          <stop offset="1" stopColor="#1f8a1f" />
        </linearGradient>
        <linearGradient id="g-blue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6aa3f5" />
          <stop offset="1" stopColor="#1f5fd1" />
        </linearGradient>
        <linearGradient id="g-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff08a" />
          <stop offset="1" stopColor="#f0a500" />
        </linearGradient>
        <linearGradient id="g-metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2f2f2" />
          <stop offset="1" stopColor="#a9a9a9" />
        </linearGradient>
        <linearGradient id="g-brown" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c98a4b" />
          <stop offset="1" stopColor="#8a5522" />
        </linearGradient>
      </defs>

      <symbol id="i-folder" viewBox="0 0 32 32">
        <path d="M2 7.5Q2 5.5 4 5.5h7.5l2.5 3H28q2 0 2 2V25q0 2-2 2H4q-2 0-2-2z" fill="url(#g-folder-back)" stroke="#b07d10" strokeWidth="0.8" />
        <path d="M2 13.5Q2 11.5 4 11.5h24q2 0 2 2V25q0 2-2 2H4q-2 0-2-2z" fill="url(#g-folder)" stroke="#c9961a" strokeWidth="0.8" />
        <path d="M3.5 13h25" stroke="#fffbe0" strokeWidth="1" />
      </symbol>

      <symbol id="i-file" viewBox="0 0 32 32">
        <path d="M7 3h13l6 6v19a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" fill="url(#g-page)" stroke="#7a8aa8" strokeWidth="0.9" />
        <path d="M20 3v6h6" fill="#cfd9ec" stroke="#7a8aa8" strokeWidth="0.9" />
        <path d="M9.5 14h13M9.5 18h13M9.5 22h8" stroke="#6f8fc7" strokeWidth="1.2" />
      </symbol>

      <symbol id="i-image" viewBox="0 0 32 32">
        <path d="M7 3h13l6 6v19a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" fill="url(#g-page)" stroke="#7a8aa8" strokeWidth="0.9" />
        <path d="M20 3v6h6" fill="#cfd9ec" stroke="#7a8aa8" strokeWidth="0.9" />
        <rect x="9" y="12" width="14" height="11" fill="url(#g-sky)" stroke="#4c6fa8" strokeWidth="0.8" />
        <path d="M9.5 22.5l4-5 3 3 2.5-2.5 3.5 4.5z" fill="#3fa63f" />
        <circle cx="19.5" cy="15.5" r="1.8" fill="#ffd54a" />
      </symbol>

      <symbol id="i-cert" viewBox="0 0 32 32">
        <rect x="3" y="5" width="26" height="19" rx="1" fill="url(#g-page)" stroke="#7a8aa8" strokeWidth="0.9" />
        <path d="M7 10h18M7 14h18M7 18h9" stroke="#6f8fc7" strokeWidth="1.2" />
        <circle cx="23.5" cy="22" r="5" fill="url(#g-gold)" stroke="#b87a00" strokeWidth="0.8" />
        <path d="M20.5 26l-1.5 4.5 4.5-2 4.5 2-1.5-4.5" fill="#d8352a" stroke="#8c1b13" strokeWidth="0.6" />
      </symbol>

      <symbol id="i-link" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="12" fill="url(#g-blue)" stroke="#164a9e" strokeWidth="0.9" />
        <path d="M9 12q3-4 6-1t-1 5-5 1zM18 18q3-1 5 2t-2 5-4-3z" fill="#4cb84c" />
        <ellipse cx="12" cy="9" rx="5" ry="2.5" fill="#fff" opacity="0.35" />
      </symbol>

      <symbol id="i-person" viewBox="0 0 32 32">
        <rect x="2.5" y="2.5" width="27" height="27" rx="3" fill="url(#g-sky)" stroke="#2a63b8" strokeWidth="1" />
        <circle cx="16" cy="12.5" r="5.5" fill="#f4c9a0" stroke="#a46a3a" strokeWidth="0.8" />
        <path d="M5.5 29c0-7 4.5-10 10.5-10s10.5 3 10.5 10z" fill="url(#g-blue)" stroke="#164a9e" strokeWidth="0.8" />
      </symbol>

      <symbol id="i-project" viewBox="0 0 32 32">
        <rect x="2.5" y="4" width="27" height="19" rx="2" fill="url(#g-metal)" stroke="#6b6b6b" strokeWidth="0.9" />
        <rect x="5" y="6.5" width="22" height="14" fill="url(#g-sky)" stroke="#2f4f86" strokeWidth="0.8" />
        <path d="M5 20.5q7-8 11-3t11 3z" fill="#4fae2c" />
        <path d="M11 26h10l1.5 3h-13z" fill="url(#g-metal)" stroke="#6b6b6b" strokeWidth="0.8" />
      </symbol>

      <symbol id="i-work" viewBox="0 0 32 32">
        <path d="M11 9V6.5q0-1.5 1.5-1.5h7q1.5 0 1.5 1.5V9" fill="none" stroke="#5a3515" strokeWidth="1.4" />
        <rect x="3" y="9" width="26" height="18" rx="2.5" fill="url(#g-brown)" stroke="#5a3515" strokeWidth="0.9" />
        <path d="M3 17h26" stroke="#5a3515" strokeWidth="0.9" />
        <rect x="14" y="15" width="4" height="4" rx="0.8" fill="url(#g-gold)" stroke="#8a5d00" strokeWidth="0.6" />
      </symbol>

      <symbol id="i-chip" viewBox="0 0 32 32">
        <path d="M10 3v5M16 3v5M22 3v5M10 24v5M16 24v5M22 24v5M3 10h5M3 16h5M3 22h5M24 10h5M24 16h5M24 22h5" stroke="#8a8a8a" strokeWidth="1.4" />
        <rect x="7" y="7" width="18" height="18" rx="2" fill="#3a3f4a" stroke="#1d2027" strokeWidth="0.9" />
        <rect x="11.5" y="11.5" width="9" height="9" rx="1" fill="url(#g-green)" />
      </symbol>

      <symbol id="i-mail" viewBox="0 0 32 32">
        <rect x="2.5" y="7" width="27" height="18" rx="1.5" fill="url(#g-page)" stroke="#7a8aa8" strokeWidth="0.9" />
        <path d="M3 8l13 10L29 8" fill="none" stroke="#6f8fc7" strokeWidth="1.2" />
      </symbol>

      <symbol id="i-linkedin" viewBox="0 0 32 32">
        <rect x="2.5" y="2.5" width="27" height="27" rx="4" fill="#0a66c2" stroke="#07498a" strokeWidth="0.9" />
        <text x="16" y="23.5" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="19" fill="#fff">in</text>
      </symbol>

      <symbol id="i-github" viewBox="0 0 32 32">
        <rect x="2.5" y="2.5" width="27" height="27" rx="4" fill="#1b1f24" stroke="#000" strokeWidth="0.9" />
        <text x="16" y="21" textAnchor="middle" fontFamily="Courier New, monospace" fontWeight="700" fontSize="14" fill="#7CFC9A">{'</>'}</text>
      </symbol>

      <symbol id="i-star" viewBox="0 0 32 32">
        <path d="M16 3l3.8 8.4 9.2 1-6.9 6.1 2 9L16 22.8 7.9 27.5l2-9L3 12.4l9.2-1z" fill="url(#g-gold)" stroke="#b87a00" strokeWidth="0.9" strokeLinejoin="round" />
      </symbol>

      <symbol id="i-back" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="13" fill="url(#g-green)" stroke="#fff" strokeWidth="1.6" />
        <circle cx="16" cy="16" r="13.8" fill="none" stroke="#1f7a1f" strokeWidth="0.8" />
        <path d="M14 8l-8 8 8 8v-5h10v-6H14z" fill="#fff" />
      </symbol>
      <symbol id="i-fwd" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="13" fill="url(#g-green)" stroke="#fff" strokeWidth="1.6" />
        <circle cx="16" cy="16" r="13.8" fill="none" stroke="#1f7a1f" strokeWidth="0.8" />
        <path d="M18 8l8 8-8 8v-5H8v-6h10z" fill="#fff" />
      </symbol>
      <symbol id="i-up" viewBox="0 0 32 32">
        <path d="M2 11.5Q2 10 3.5 10h7l2 2.5H26q2 0 2 2V25q0 2-2 2H4q-2 0-2-2z" fill="url(#g-folder)" stroke="#c9961a" strokeWidth="0.8" />
        <circle cx="21" cy="10" r="8" fill="url(#g-green)" stroke="#fff" strokeWidth="1.2" />
        <path d="M21 4.5l-5 5h3.2V15h3.6V9.5H26z" fill="#fff" />
      </symbol>
      <symbol id="i-copy" viewBox="0 0 32 32">
        <path d="M5 3h11l4 4v14H5z" fill="url(#g-page)" stroke="#7a8aa8" strokeWidth="0.9" />
        <path d="M13 11h11l4 4v14H13z" fill="url(#g-page)" stroke="#7a8aa8" strokeWidth="0.9" />
        <path d="M16 19h9M16 23h9" stroke="#6f8fc7" strokeWidth="1.2" />
      </symbol>
      <symbol id="i-paste" viewBox="0 0 32 32">
        <rect x="4" y="5" width="18" height="23" rx="2" fill="url(#g-brown)" stroke="#5a3515" strokeWidth="0.9" />
        <rect x="9" y="3" width="8" height="5" rx="1" fill="url(#g-metal)" stroke="#6b6b6b" strokeWidth="0.8" />
        <path d="M14 12h9l5 5v12H14z" fill="url(#g-page)" stroke="#7a8aa8" strokeWidth="0.9" />
      </symbol>

      <symbol id="i-start" viewBox="0 0 32 32">
        <path d="M4 7q5-3 11 0v9q-6-3-11 0z" fill="#e8472b" />
        <path d="M17 7q5 3 11 0v9q-6 3-11 0z" fill="#5cb85c" />
        <path d="M4 18q5-3 11 0v9q-6-3-11 0z" fill="#2d7be5" />
        <path d="M17 18q5 3 11 0v9q-6 3-11 0z" fill="#ffc20e" />
      </symbol>
    </svg>
  )
}
