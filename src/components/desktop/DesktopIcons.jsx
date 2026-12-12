import Icon from '../icons/Icon'
import { DESKTOP_ICONS } from '../../data/desktopIcons'

export default function DesktopIcons({ onOpen }) {
  return (
    <nav className="icons" aria-label="Desktop">
      {DESKTOP_ICONS.map((item) =>
        item.kind === 'link' ? (
          <a key={item.label} className="plain icon" href={item.href} target="_blank" rel="noopener noreferrer">
            <Icon name={item.icon} size="s48" />
            <span>{item.label}</span>
          </a>
        ) : (
          <button key={item.label} className="plain icon" type="button" onClick={() => onOpen(item.id)}>
            <Icon name={item.icon} size="s48" />
            <span>{item.label}</span>
          </button>
        )
      )}
    </nav>
  )
}
