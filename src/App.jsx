import { useCallback, useEffect, useRef, useState } from 'react'
import { useWindows } from './hooks/useWindows'
import IconSprite from './components/icons/IconSprite'
import Desktop from './components/desktop/Desktop'
import Window from './components/window/Window'
import Taskbar from './components/taskbar/Taskbar'
import BootScreen from './components/boot/BootScreen'

export default function App() {
  const stageRef = useRef(null)
  const { wins, activeId, dispatch } = useWindows()
  const [bootKey, setBootKey] = useState(0)
  const [startOpen, setStartOpen] = useState(false)

  const open = useCallback(
    (id) => {
      const stage = stageRef.current
      dispatch({ type: 'open', id, size: { w: stage.clientWidth, h: stage.clientHeight } })
    },
    [dispatch]
  )

  const logOff = useCallback(() => {
    setStartOpen(false)
    dispatch({ type: 'closeAll' })
    setBootKey((k) => k + 1)
  }, [dispatch])

  // Escape closes the Start menu first, then the window in front.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      if (startOpen) setStartOpen(false)
      else dispatch({ type: 'closeActive' })
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [dispatch, startOpen])

  return (
    <div className="screen">
      <IconSprite />
      <Desktop stageRef={stageRef} onOpen={open}>
        {wins.map((win) => (
          <Window key={win.id} win={win} dispatch={dispatch} />
        ))}
      </Desktop>
      <BootScreen key={bootKey} onDone={() => open('root')} />
      <Taskbar
        wins={wins}
        activeId={activeId}
        dispatch={dispatch}
        startOpen={startOpen}
        setStartOpen={setStartOpen}
        onOpen={open}
        onLogOff={logOff}
      />
    </div>
  )
}
