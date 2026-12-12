import { useCallback, useEffect, useRef, useState } from 'react'
import Icon from '../icons/Icon'
import { PROFILE } from '../../data/profile'
import { img } from '../../utils/asset'

// What the intro says. Edit these lines to change the introduction.
const INTRO = [
  { text: `Hi, I'm ${PROFILE.name}.`, big: true },
  { text: 'BS Information Systems student at TUP Manila.' },
  { text: 'Im an aspiring Data Analyst.' },
  { text: 'Graduating August 2027. Welcome to my portfolio!' },
]

// Status line under the loading bar. It introduces me while the bar slides.
const STATUS = [
  `Starting ${PROFILE.name}...`,
  'Loading BS Information Systems, TUP Manila...',
  'Mounting RentSpotPH capstone project...',
  'Reading certificates and student orgs...',
  'Almost there, say hi...',
]
const STATUS_MS = 1000
const BOOT_MS = STATUS.length * STATUS_MS + 400 // black logo screen
const STEP_MS = 800 // time between intro lines
const HOLD_MS = 1400 // pause after the last line

export default function BootScreen({ onDone }) {
  const [phase, setPhase] = useState('boot') // boot -> welcome
  const [shown, setShown] = useState(0)
  const [status, setStatus] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const [gone, setGone] = useState(false)
  const finished = useRef(false)
  const doneRef = useRef(onDone)
  doneRef.current = onDone

  const finish = useCallback(() => {
    if (finished.current) return
    finished.current = true
    setLeaving(true)
    doneRef.current()
    setTimeout(() => setGone(true), 500)
  }, [])

  // boot logo, then the welcome screen
  useEffect(() => {
    const t = setTimeout(() => setPhase('welcome'), BOOT_MS)
    return () => clearTimeout(t)
  }, [])

  // cycle the status line while the bar slides
  useEffect(() => {
    if (phase !== 'boot') return
    const t = setInterval(() => setStatus((n) => Math.min(n + 1, STATUS.length - 1)), STATUS_MS)
    return () => clearInterval(t)
  }, [phase])

  // reveal the intro lines one by one, then finish
  useEffect(() => {
    if (phase !== 'welcome') return
    if (shown < INTRO.length) {
      const t = setTimeout(() => setShown((n) => n + 1), shown === 0 ? 400 : STEP_MS)
      return () => clearTimeout(t)
    }
    const t = setTimeout(finish, HOLD_MS)
    return () => clearTimeout(t)
  }, [phase, shown, finish])

  // click or any key skips
  useEffect(() => {
    const skip = () => finish()
    window.addEventListener('keydown', skip)
    return () => window.removeEventListener('keydown', skip)
  }, [finish])

  if (gone) return null

  return (
    <div className={`boot ${leaving ? 'leaving' : ''}`} onPointerDown={finish} role="status" aria-label="Loading">
      {phase === 'boot' ? (
        <div className="boot-center">
          <div className="boot-logo">
            <Icon name="i-start" size="s72" />
            <div>
              <span className="boot-kicker">BSIS · TUP MANILA</span>
              <b className="boot-name">Jewel Sarvida</b>
              <i className="boot-edition">Portfolio</i>
            </div>
          </div>
          <div className="boot-bar" aria-hidden="true">
            <span />
          </div>
          <p className="boot-status" key={status}>{STATUS[status]}</p>
          <p className="boot-copy">© 2026 {PROFILE.name}</p>
          <p className="boot-brand">Student Edition</p>
        </div>
      ) : (
        <div className="welcome">
          <div className="w-top">
            <Icon name="i-start" size="s48" />
            <span>Jewel Sarvida</span>
          </div>
          <div className="w-mid">
            <div className="w-card">
              <img className="w-photo" src={img('jewel.jpg')} alt="Portrait of Jewel Sarvida" />
              <div className="w-text">
                {INTRO.map((line, i) => (
                  <p key={i} className={`${line.big ? 'big' : ''} ${i < shown ? 'on' : ''}`}>
                    {line.text}
                  </p>
                ))}
              </div>
            </div>
          </div>
          <div className="w-bot">
            <span>Click anywhere to skip</span>
            <span>Loading your personal settings...</span>
          </div>
        </div>
      )}
    </div>
  )
}
