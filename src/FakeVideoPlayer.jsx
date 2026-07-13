import { useEffect, useRef, useState } from 'react'

export default function FakeVideoPlayer({ displayDuration = '05:00', demoSeconds = 12, onComplete }) {
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (playing) {
      const start = Date.now()
      intervalRef.current = setInterval(() => {
        const elapsed = (Date.now() - start) / 1000
        const pct = Math.min(100, (elapsed / demoSeconds) * 100)
        setProgress(pct)
        if (pct >= 100) {
          clearInterval(intervalRef.current)
          setPlaying(false)
          onComplete && onComplete()
        }
      }, 200)
    }
    return () => clearInterval(intervalRef.current)
  }, [playing, demoSeconds, onComplete])

  return (
    <div className="fake-video">
      <div className="thumbnail">
        <div className="thumb-inner">
          <div className="label">Video simulado</div>
          <div className="duration">{displayDuration}</div>
        </div>
      </div>
      <div className="video-controls">
        <button type="button" className="secondary-button" onClick={() => setPlaying((p) => !p)}>
          {playing ? 'Pausar' : 'Reproducir'}
        </button>
        <div className="progress-bar" aria-hidden>
          <div className="progress" style={{ width: `${progress}%` }} />
        </div>
      </div>
      <small className="muted">Video simulado para fines de prototipo</small>
    </div>
  )
}
