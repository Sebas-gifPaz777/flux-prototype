import ResultsRadar from './ResultsRadar.jsx'

export default function ComparisonResults({ t0, t1, exercises, onRestart }) {
  const combined = t0.dimensionScores.map((d) => {
    const match = t1.dimensionScores.find((x) => x.name === d.name)
    return { name: d.name, score0: d.score, score1: match?.score ?? 0, delta: (match?.score ?? 0) - d.score }
  })

  const totalDelta = t1.total - t0.total

  const radarData = combined.map((c) => ({ name: c.name, score: c.score0, scoreT1: c.score1 }))

  const improvedCount = combined.filter((c) => c.delta > 0).length

  const hypothesisSatisfied = improvedCount >= 2

  return (
    <main className="page-shell comparison-screen">
      <section className="results-header">
        <div>
          <p className="eyebrow">Resultados comparativos</p>
          <h1>Resultados T0 → T1</h1>
          <p className="intro-copy">Total T0: <strong>{t0.total}</strong> — Total T1: <strong>{t1.total}</strong> — Delta: <strong>{totalDelta >= 0 ? '+' : ''}{totalDelta}</strong></p>
        </div>
        <div className="summary-card results-summary">
          <p className="summary-label">Hipótesis verificada</p>
          <p>La hipótesis central: mejora en al menos 2 dimensiones (autonomía cognitiva y aplicación práctica prioritarias).</p>
          <p style={{ marginTop: 8 }}><strong>{hypothesisSatisfied ? '✅ Cumplida' : '⚠️ Parcial'}</strong></p>
        </div>
      </section>

      <section className="radar-section">
        <ResultsRadar data={radarData.map((d) => ({ name: d.name, score: d.score }))} dataT1={radarData.map((d) => ({ name: d.name, score: d.scoreT1 }))} />
      </section>

      <section className="comparison-table">
        <h2>Detalle por dimensión</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', padding: 8 }}>Dimensión</th>
              <th style={{ padding: 8 }}>T0</th>
              <th style={{ padding: 8 }}>T1</th>
              <th style={{ padding: 8 }}>Delta</th>
            </tr>
          </thead>
          <tbody>
            {combined.map((c) => (
              <tr key={c.name}>
                <td style={{ padding: 8 }}>{c.name}</td>
                <td style={{ padding: 8 }}>{c.score0}</td>
                <td style={{ padding: 8 }}>{c.score1}</td>
                <td style={{ padding: 8 }}>{c.delta > 0 ? <span style={{ color: 'green' }}>{'+'+c.delta}</span> : (c.delta === 0 ? <span style={{ color: 'gray' }}>0</span> : <span style={{ color: 'red' }}>{c.delta}</span>)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="deliverables">
        <h2>Entregables del programa</h2>
        {exercises.map((e, i) => (
          <article key={i} className="insight-card">
            <h3>Módulo {i + 1}</h3>
            <pre style={{ whiteSpace: 'pre-wrap' }}>{e.exercise}</pre>
          </article>
        ))}
      </section>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
        <button className="secondary-button" onClick={onRestart}>Reiniciar demo</button>
      </div>
    </main>
  )
}
