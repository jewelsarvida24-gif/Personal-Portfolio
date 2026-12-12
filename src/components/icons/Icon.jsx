// Draws one pixel icon from the sprite in IconSprite.jsx.
// size: 's16' | 's24' | 's32' | 's48' | 's56' | 's64' | 's72' (see layout.css)
export default function Icon({ name, size, className = '' }) {
  return (
    <svg className={`ic ${size || ''} ${className}`.trim()} aria-hidden="true" focusable="false">
      <use href={`#${name}`} />
    </svg>
  )
}
