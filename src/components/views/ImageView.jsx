import { iconOf } from '../../data/tree'
import ViewHeader from './ViewHeader'

export default function ImageView({ node }) {
  return (
    <>
      <ViewHeader icon={iconOf(node)} title={node.name} />
      <figure className="shot">
        <img src={node.src} alt={node.alt || node.name} />
        {node.caption && <figcaption>{node.caption}</figcaption>}
      </figure>
    </>
  )
}
