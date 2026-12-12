import { useCallback } from 'react'

const clamp = (n, min, max) => Math.max(min, Math.min(n, max))
const isPhone = () => window.matchMedia('(max-width: 719px)').matches

// Lets a window be dragged by its title bar on desktop. Phones keep windows full screen.
export function useDrag(windowRef, win, dispatch) {
  return useCallback(
    (e) => {
      if (win.max || isPhone() || e.target.closest('button')) return
      const el = windowRef.current
      const bounds = el.offsetParent.getBoundingClientRect()
      const box = el.getBoundingClientRect()
      const offsetX = e.clientX - box.left
      const offsetY = e.clientY - box.top
      const bar = e.currentTarget
      let x = win.x
      let y = win.y
      try {
        bar.setPointerCapture(e.pointerId)
      } catch {
        /* pointer capture is optional */
      }
      const move = (ev) => {
        x = clamp(ev.clientX - bounds.left - offsetX, 0, bounds.width - el.offsetWidth)
        y = clamp(ev.clientY - bounds.top - offsetY, 0, bounds.height - 40)
        el.style.left = x + 'px'
        el.style.top = y + 'px'
      }
      const up = () => {
        bar.removeEventListener('pointermove', move)
        bar.removeEventListener('pointerup', up)
        dispatch({ type: 'move', id: win.id, x, y })
      }
      bar.addEventListener('pointermove', move)
      bar.addEventListener('pointerup', up)
    },
    [windowRef, win.id, win.x, win.y, win.max, dispatch]
  )
}
