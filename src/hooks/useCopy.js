import { useCallback, useEffect, useRef, useState } from 'react'

// Returns [label, copy]. The label briefly says "Copied" after a successful copy.
export function useCopy(idleLabel = 'Copy') {
  const [label, setLabel] = useState(idleLabel)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = useCallback(
    async (text) => {
      try {
        await navigator.clipboard.writeText(text)
        setLabel('Copied')
      } catch {
        setLabel('Select it')
      }
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setLabel(idleLabel), 1600)
    },
    [idleLabel]
  )

  return [label, copy]
}
