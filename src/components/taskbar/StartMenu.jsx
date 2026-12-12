import Icon from '../icons/Icon'
import { img } from '../../utils/asset'
import { START_PLACES, START_LINKS } from '../../data/startMenu'

// The two-column menu that opens above the Start button.
export default function StartMenu({ onOpen, onLogOff }) {
  return (
    <div className="startmenu" role="menu">
      <div className="sm-head">
        <img src={img('avatar.jpg')} alt="" />
        <span>Jewel</span>
      </div>
      <div className="sm-body">
        <ul className="sm-left">
          {START_PLACES.map((item) => (
            <li key={item.id}>
              <button className="plain sm-item" type="button" role="menuitem" onClick={() => onOpen(item.id)}>
                <Icon name={item.icon} size="s32" />
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
        <ul className="sm-right">
          {START_LINKS.map((item) => (
            <li key={item.label}>
              <a className="plain sm-item" href={item.href} target="_blank" rel="noopener noreferrer" role="menuitem">
                <Icon name={item.icon} size="s24" />
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="sm-foot">
        <button className="plain sm-logoff" type="button" onClick={onLogOff}>
          Log Off
        </button>
      </div>
    </div>
  )
}
