import Icon from '../icons/Icon'
import { iconOf } from '../../data/tree'

// One item in a folder. Photos show a small preview of the whole picture.
export default function FileIcon({ node, onOpen }) {
  const picture =
    node.type === 'image' ? <img className="thumb" src={node.src} alt="" loading="lazy" /> : <Icon name={iconOf(node)} size="s48" />

  if (node.type === 'link') {
    return (
      <a className="plain file" href={node.href} target="_blank" rel="noopener noreferrer">
        {picture}
        <span>{node.name}</span>
      </a>
    )
  }
  return (
    <button className="plain file" type="button" onClick={() => onOpen(node)}>
      {picture}
      <span>{node.name}</span>
    </button>
  )
}
