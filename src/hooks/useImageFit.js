import { useEffect } from 'react'

// Sets --imgmax on the scrolling view so opened photos always fit inside the window.
export function useImageFit(viewRef) {
  useEffect(() => {
    const el = viewRef.current
    if (!el) return undefined
    const update = () => {
      if (el.clientHeight) el.style.setProperty('--imgmax', Math.max(160, el.clientHeight - 175) + 'px')
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [viewRef])
}
