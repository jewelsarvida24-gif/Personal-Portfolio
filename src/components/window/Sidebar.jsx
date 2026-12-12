import { byId } from '../../data/tree'
import { useCopy } from '../../hooks/useCopy'

const PLACES = ['root', 'resume', 'projects', 'certs', 'orgs']
const KIND = { folder: 'File Folder', page: 'Text Document', image: 'JPEG Image', link: 'Internet Shortcut' }

function Panel({ title, children }) {
  return (
    <section className="panel">
      <h2>{title}</h2>
      <div className="panel-body">{children}</div>
    </section>
  )
}

// The blue task pane on the left of an XP explorer window. Hidden on narrow windows.
export default function Sidebar({ id, node, path, dispatch }) {
  const [copyLabel, copy] = useCopy('Copy this address')
  const go = (nodeId) => dispatch({ type: 'navigate', id, nodeId })

  return (
    <aside className="side">
      <Panel title="File and Folder Tasks">
        <ul>
          <li>
            <button className="plain tasklink" type="button" disabled={!node.parent} onClick={() => dispatch({ type: 'up', id })}>
              Go up one level
            </button>
          </li>
          <li>
            <button className="plain tasklink" type="button" onClick={() => copy(path)}>
              {copyLabel}
            </button>
          </li>
        </ul>
      </Panel>
      <Panel title="Other Places">
        <ul>
          {PLACES.map((placeId) => (
            <li key={placeId}>
              <button className="plain tasklink" type="button" onClick={() => go(placeId)}>
                {byId[placeId].name}
              </button>
            </li>
          ))}
        </ul>
      </Panel>
      <Panel title="Details">
        <p>
          <b>{node.name}</b>
          <br />
          {KIND[node.type]}
          {node.type === 'folder' && (
            <>
              <br />
              {node.children.length} items
            </>
          )}
        </p>
      </Panel>
    </aside>
  )
}
