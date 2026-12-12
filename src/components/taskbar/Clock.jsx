import { useEffect, useState } from 'react'

const format = () => new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })

// The tray at the right end of the taskbar.
export default function Clock() {
  const [time, setTime] = useState(format)
  useEffect(() => {
    const timer = setInterval(() => setTime(format()), 15000)
    return () => clearInterval(timer)
  }, [])
  return (
    <div className="tray" aria-label="Time">
      {time}
    </div>
  )
}
