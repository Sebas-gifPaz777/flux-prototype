import { useState } from 'react'
import FakeVideoPlayer from './FakeVideoPlayer.jsx'
import DocumentModal from './DocumentModal.jsx'

export default function ModuleView({ moduleInfo, onComplete }) {
  const [videoDone, setVideoDone] = useState(false)
  const [docOpen, setDocOpen] = useState(false)
  const [exercise, setExercise] = useState('')
  const minChars = 30

  const canComplete = exercise.trim().length >= minChars

  return (
    <div className="module-view">
      <h2>{moduleInfo.title}</h2>
      <p className="muted">Módulo relacionado: {moduleInfo.dimension}</p>

      <section className="module-row">
        <div className="module-left">
          <FakeVideoPlayer displayDuration={moduleInfo.displayDuration} demoSeconds={12} onComplete={() => setVideoDone(true)} />
          <div className="doc-card">
            <div className="doc-meta">
              <div className="pdf-icon">PDF</div>
              <div>
                <div className="doc-name">{moduleInfo.docName}</div>
                <div className="muted">Recurso del módulo</div>
              </div>
            </div>
            <div style={{ marginTop: 12 }}>
              <button className="secondary-button" onClick={() => setDocOpen(true)}>Ver documento</button>
            </div>
          </div>
        </div>

        <div className="module-right">
          <div className="transcript">
            <h3>Resumen</h3>
            <p>{moduleInfo.transcript}</p>
          </div>

          <div className="exercise">
            <h3>Ejercicio práctico</h3>
            <p className="muted">{moduleInfo.exercisePrompt}</p>
            <textarea value={exercise} onChange={(e) => setExercise(e.target.value)} rows={6} placeholder="Escribe aquí tu respuesta..." />
            <div style={{ marginTop: 10, display: 'flex', gap: 8 }}>
              <button className="secondary-button" onClick={() => { if (canComplete) { onComplete && onComplete({ exercise }) } }} disabled={!canComplete}>
                Marcar módulo como completo
              </button>
              {!canComplete && <div className="muted">Escribe al menos {minChars} caracteres en el ejercicio para completar el módulo.</div>}
            </div>
          </div>
        </div>
      </section>

      <DocumentModal open={docOpen} title={moduleInfo.docName} content={moduleInfo.docContent} onClose={() => setDocOpen(false)} />
    </div>
  )
}
