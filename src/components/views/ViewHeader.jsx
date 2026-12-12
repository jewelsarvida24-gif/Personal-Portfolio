import Icon from '../icons/Icon'

// Icon and title at the top of every view.
export default function ViewHeader({ icon, title }) {
  return (
    <div className="hd">
      <Icon name={icon} size="s48" />
      <h1>{title}</h1>
    </div>
  )
}
