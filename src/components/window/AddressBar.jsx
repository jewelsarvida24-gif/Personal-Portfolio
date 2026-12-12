import Icon from '../icons/Icon'

export default function AddressBar({ icon, path }) {
  return (
    <div className="addr">
      <label>Address</label>
      <div className="path">
        <Icon name={icon} size="s16" />
        <span>{path}</span>
      </div>
    </div>
  )
}
