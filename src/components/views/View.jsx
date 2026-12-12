import FolderView from './FolderView'
import PageView from './PageView'
import ImageView from './ImageView'

// Picks the right view for a node in the tree.
export default function View({ node, onOpen }) {
  if (node.type === 'folder') return <FolderView node={node} onOpen={onOpen} />
  if (node.type === 'image') return <ImageView node={node} />
  return <PageView node={node} />
}
