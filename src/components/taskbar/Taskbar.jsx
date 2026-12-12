import { useEffect, useRef } from 'react'
import Icon from '../icons/Icon'
import Clock from './Clock'
import StartMenu from './StartMenu'
import { byId, iconOf } from '../../data/tree'

// Start opens the menu. Each open window gets a button; click to show, focus or minimize it.
export default function Taskbar({ wins, activeId, dispatch, startOpen, setStartOpen, onOpen, onLogOff }) {
  const barRef = useRef(null)

  // Clicking anywhere outside the Start button and menu closes the menu.
  useEffect(() => {
    if (!startOpen) return undefined
    const close = (e) => {
      if (!e.target.closest('.startmenu, .start-btn')) setStartOpen(false)
    }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [startOpen, setStartOpen])

  return (
    <footer className="taskbar" ref={barRef}>
      {startOpen && (
        <StartMenu
          onOpen={(id) => {
            setStartOpen(false)
            onOpen(id)
          }}
          onLogOff={onLogOff}
        />
      )}
      <button className="plain start-btn" type="button" aria-expanded={startOpen} onClick={() => setStartOpen(!startOpen)}>
        <Icon name="i-start" size="s24" />
        <span>start</span>
      </button>
      <div className="tasks">
        {wins.map((win) => {
          const node = byId[win.stack[win.idx]]
          return (
            <button
              key={win.id}
              className="plain task"
              type="button"
              aria-pressed={win.id === activeId}
              onClick={() => dispatch({ type: 'toggleTask', id: win.id })}
            >
              <Icon name={iconOf(node)} size="s16" />
              <span>{node.name}</span>
            </button>
          )
        })}
      </div>
      <Clock />
    </footer>
  )
}
