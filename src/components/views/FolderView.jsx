import { iconOf } from '../../data/tree'
import ViewHeader from './ViewHeader'
import FileIcon from './FileIcon'

export default function FolderView({ node, onOpen }) {
  return (
    <>
      <ViewHeader icon={iconOf(node)} title={node.name} />
      {node.intro && <p className="desc">{node.intro}</p>}
      <div className="grid">
        {node.children.map((child) => (
          <FileIcon key={child.id} node={child} onOpen={onOpen} />
        ))}
      </div>
    </>
  )
}
