import { useState } from 'react'

export default function Questionnaire({ dimensions, onSubmit, onBack, isT1 }) {
  const initialAnswers = dimensions.reduce((acc, dimension) => {
    dimension.items.forEach((item) => {
      acc[item.id] = 0
    })
    return acc
  }, {})

  const [answers, setAnswers] = useState(initialAnswers)
  const [error, setError] = useState('')

  const handleChange = (questionId, value) => {
    setAnswers((current) => ({ ...current, [questionId]: Number(value) }))
    if (error) setError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const unanswered = Object.values(answers).some((value) => value === 0)
    if (unanswered) {
      setError('Por favor responde todas las preguntas antes de continuar.')
      return
    }
    onSubmit(answers)
  }

  return (
    <main className="page-shell questionnaire-screen">
      <section className="questionnaire-header">
        <div>
          <p className="eyebrow">{isT1 ? 'Evaluación final (T1)' : 'Diagnóstico HPI™'}</p>
          <h1>{isT1 ? 'Repite el instrumento final' : 'Completa el instrumento reducido'}</h1>
          <p className="intro-copy">
            {isT1 ? 'Responde según cómo te sientes HOY. Contesta sinceramente para medir el cambio.' : 'Responde cada enunciado con qué tan seguido aplicas ese comportamiento.'}
          </p>
        </div>
        <div className="note-panel">
          <p className="note-title">Demo</p>
          <p>
            Este prototipo usa 21 preguntas, agrupadas en las 7 dimensiones del Índice HPI™.
          </p>
        </div>
      </section>

      <form className="questionnaire-form" onSubmit={handleSubmit}>
        {dimensions.map((dimension) => (
          <div key={dimension.key} className="dimension-section">
            <div className="dimension-subtitle">
              <div>
                <span className="dimension-badge">{dimension.code}</span>
                <h2>{dimension.name}</h2>
              </div>
              <p>{dimension.description}</p>
            </div>
            <fieldset className="dimension-group">
              <div className="items-grid">
                {dimension.items.map((item) => (
                  <label key={item.id} className="question-card">
                    <div className="question-text">{item.text}</div>
                    <div className="likert-row">
                      {[1, 2, 3, 4, 5].map((option) => (
                        <label key={option} className="likert-option">
                          <input
                            type="radio"
                            name={item.id}
                            value={option}
                            checked={answers[item.id] === option}
                            onChange={(event) => handleChange(item.id, event.target.value)}
                          />
                          <span>{option}</span>
                        </label>
                      ))}
                    </div>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        ))}

        {error && <p className="form-error">{error}</p>}

        <div className="form-actions">
          <button type="button" className="secondary-button" onClick={onBack}>
            Volver
          </button>
          <button type="submit" className="primary-button">
            Ver resultados
          </button>
        </div>
      </form>
    </main>
  )
}
