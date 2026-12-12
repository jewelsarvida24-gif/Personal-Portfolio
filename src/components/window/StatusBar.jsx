export default function StatusBar({ node }) {
  let text = 'Document'
  if (node.type === 'folder') text = `${node.children.length} object${node.children.length === 1 ? '' : 's'}`
  if (node.type === 'image') text = 'JPEG Image'
  return (
    <div className="status">
      <span>{text}</span>
    </div>
  )
}
