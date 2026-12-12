import Icon from '../icons/Icon'

// XP.css draws the blue bar and the three round-cornered buttons from these class names.
export default function TitleBar({ icon, title, maximized, onPointerDown, onMinimize, onMaximize, onClose }) {
  return (
    <div className="title-bar" onPointerDown={onPointerDown}>
      <div className="title-bar-text">
        <Icon name={icon} size="s16" />
        <span>{title}</span>
      </div>
      <div className="title-bar-controls">
        <button type="button" aria-label="Minimize" onClick={onMinimize} />
        <button type="button" className="mx" aria-label={maximized ? 'Restore' : 'Maximize'} onClick={onMaximize} />
        <button type="button" aria-label="Close" onClick={onClose} />
      </div>
    </div>
  )
}
