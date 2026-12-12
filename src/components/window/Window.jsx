import { useEffect, useRef } from 'react'
import { byId, iconOf, pathOf } from '../../data/tree'
import { useDrag } from '../../hooks/useDrag'
import { useImageFit } from '../../hooks/useImageFit'
import TitleBar from './TitleBar'
import MenuBar from './MenuBar'
import Toolbar from './Toolbar'
import AddressBar from './AddressBar'
import Sidebar from './Sidebar'
import StatusBar from './StatusBar'
import View from '../views/View'

// One explorer window: title bar, menu, toolbar, address bar, task pane, the current folder or page, status bar.
export default function Window({ win, dispatch }) {
  const node = byId[win.stack[win.idx]]
  const windowRef = useRef(null)
  const viewRef = useRef(null)
  const startDrag = useDrag(windowRef, win, dispatch)
  useImageFit(viewRef)

  // Each time the window opens something new, start at the top.
  useEffect(() => {
    if (viewRef.current) viewRef.current.scrollTop = 0
  }, [node.id])

  const path = pathOf(node)

  return (
    <section
      ref={windowRef}
      className={`window win${win.max ? ' max' : ''}`}
      role="dialog"
      aria-label={node.name}
      hidden={win.min}
      style={{ left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z }}
      onPointerDown={() => dispatch({ type: 'front', id: win.id })}
    >
      <TitleBar
        icon={iconOf(node)}
        title={node.name}
        maximized={win.max}
        onPointerDown={startDrag}
        onMinimize={() => dispatch({ type: 'minimize', id: win.id })}
        onMaximize={() => dispatch({ type: 'maximize', id: win.id })}
        onClose={() => dispatch({ type: 'close', id: win.id })}
      />
      <div className="win-main">
        <MenuBar />
        <Toolbar
          id={win.id}
          dispatch={dispatch}
          path={path}
          canBack={win.idx > 0}
          canForward={win.idx < win.stack.length - 1}
          canUp={Boolean(node.parent)}
        />
        <AddressBar icon={iconOf(node)} path={path} />
        <div className="split">
          <Sidebar id={win.id} node={node} path={path} dispatch={dispatch} />
          <div className="view" ref={viewRef} tabIndex={-1}>
            <View node={node} onOpen={(child) => dispatch({ type: 'navigate', id: win.id, nodeId: child.id })} />
          </div>
        </div>
        <StatusBar node={node} />
      </div>
    </section>
  )
}
