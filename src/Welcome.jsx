export default function Welcome({ onStart }) {
  return (
    <main className="page-shell welcome-screen">
      <section className="hero-panel">
        <div>
          <p className="eyebrow">Instrumento de Diagnóstico HPI™</p>
          <h1>Evalúa tu madurez humano-IA con el Índice HPI™</h1>
          <p className="intro-copy">
            Responde 21 preguntas en formato Likert y descubre tu puntuación global,
            tu etapa de madurez y qué dimensiones tienen mayor potencial.
          </p>
        </div>
        <div className="summary-card">
          <p className="summary-label">Lo que verás</p>
          <ul>
            <li>Diagnóstico estructurado en 7 dimensiones</li>
            <li>Puntaje total normalizado 0-100</li>
            <li>Gráfico radar comparativo T0 vs T1</li>
          </ul>
          <p className="duration">Dura ~20 min en la versión real. Demo acelerado.</p>
          <button type="button" className="primary-button" onClick={onStart}>
            Comenzar diagnóstico
          </button>
        </div>
      </section>
    </main>
  )
}
