import { useMemo, useState } from 'react'
import ModuleView from './ModuleView.jsx'

export default function ProgramOverview({ modules, onFinish }) {
  const [activeIndex, setActiveIndex] = useState(null)
  const [completed, setCompleted] = useState({})

  const completedCount = Object.keys(completed).length

  const openModule = (i) => setActiveIndex(i)

  const handleComplete = (i, data) => {
    setCompleted((c) => ({ ...c, [i]: data }))
    setActiveIndex(null)
  }

  return (
    <main className="page-shell program-screen">
      <section className="program-header">
        <div>
          <p className="eyebrow">Programa HPI ARRANCA™ (demo)</p>
          <h1>Tu programa personalizado</h1>
          <p className="intro-copy">Sigue los 4 módulos para reforzar tus dimensiones con mayor oportunidad.</p>
        </div>
        <div className="summary-card">
          <p className="summary-label">Progreso</p>
          <p>{completedCount} / {modules.length} módulos completados</p>
        </div>
      </section>

      <section className="modules-list">
        {modules.map((m, idx) => (
          <article key={m.id} className="module-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3>{m.title}</h3>
                <p className="muted">Relacionado a: {m.dimension}</p>
              </div>
              <div>
                <button className="primary-button" onClick={() => openModule(idx)}>{completed[idx] ? 'Revisar' : 'Abrir'}</button>
              </div>
            </div>
            <div style={{ marginTop: 8 }} className="muted">Estado: {completed[idx] ? 'Completo' : 'Pendiente'}</div>
          </article>
        ))}
      </section>

      {activeIndex !== null && (
        <ModuleView moduleInfo={modules[activeIndex]} onComplete={(data) => handleComplete(activeIndex, data)} />
      )}

      {completedCount === modules.length && (
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
          <button className="primary-button" onClick={() => onFinish(Object.values(completed))}>Finalizar programa y evaluar</button>
        </div>
      )}
    </main>
  )
}
