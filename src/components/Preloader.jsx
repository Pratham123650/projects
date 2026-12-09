import { useEffect, useRef, useState } from 'react'
import { BOOT_LINES, PROFILE } from '../data/content.js'

/*
 * Cinematic boot: system messages type in while the signature packet
 * travels a minimal network pathway, activating nodes as it passes.
 * Plays once per browser session; SKIP is always available.
 */

/* The packet's route — nodes sit on this path. */
const PATH = 'M 20 62 L 150 62 L 210 26 L 330 26 L 396 96 L 508 96 L 580 62'
const NODES = [
  [20, 62], [150, 62], [210, 26], [330, 26], [396, 96], [508, 96], [580, 62],
]
/* Node activation times, matched to constant packet speed along the path. */
const TRAVEL = 0.85
const DELAYS = [0, 0.16, 0.27, 0.4, 0.55, 0.7, 0.82]

export default function Preloader({ onDone }) {
  const [skipBoot] = useState(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    try { return reduce || sessionStorage.getItem('pp-booted') === '1' } catch { return reduce }
  })
  const [visible, setVisible] = useState(!skipBoot)
  const [lines, setLines] = useState(0)
  const [connected, setConnected] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const doneRef = useRef(false)

  const finish = () => {
    if (doneRef.current) return
    doneRef.current = true
    try { sessionStorage.setItem('pp-booted', '1') } catch { /* private mode */ }
    setLeaving(true)
    onDone()
    setTimeout(() => setVisible(false), 350)
  }

  useEffect(() => {
    if (skipBoot) {
      if (!doneRef.current) {
        doneRef.current = true
        try { sessionStorage.setItem('pp-booted', '1') } catch { /* private mode */ }
        onDone()
      }
      return undefined
    }

    const timers = []
    BOOT_LINES.forEach((_, i) => {
      timers.push(setTimeout(() => setLines(i + 1), 100 + i * 130))
    })
    timers.push(setTimeout(() => setConnected(true), 900))
    timers.push(setTimeout(finish, 1150))
    return () => timers.forEach(clearTimeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (!visible) return null

  return (
    <div className={`boot${leaving ? ' boot-out' : ''}`} role="status" aria-label="Loading">
      <div className="boot-inner">
        <div className="boot-lines mono" aria-hidden="true">
          {BOOT_LINES.slice(0, lines).map((l, i) => (
            <span key={l} className="boot-line" style={{ '--d': `${i * 0.04}s` }}>
              <i>▸</i> {l}
            </span>
          ))}
        </div>

        <svg className="boot-net" viewBox="0 0 600 122" fill="none" aria-hidden="true">
          <path className="boot-path" d={PATH} />
          <path className={`boot-path-lit${connected ? ' is-done' : ''}`} d={PATH} />
          {NODES.map(([x, y], i) => (
            <circle
              key={i}
              className="boot-node"
              cx={x} cy={y} r="4"
              style={{ animationDelay: `${DELAYS[i]}s` }}
            />
          ))}
          {/* Destination node pulse — this pulse hands off into the hero. */}
          {connected && <circle className="boot-pulse" cx="580" cy="62" r="6" />}
          <circle className="boot-packet" r="4" style={{ '--travel': `${TRAVEL}s`, offsetPath: `path('${PATH}')` }} />
        </svg>

        <div className={`boot-connected mono${connected ? ' is-on' : ''}`}>
          CONNECTED: {PROFILE.domain}
        </div>
      </div>

      <button className="boot-skip mono" onClick={finish}>
        SKIP ↵
      </button>
    </div>
  )
}
