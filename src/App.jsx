import { useMemo, useState } from 'react'
import Welcome from './Welcome.jsx'
import Questionnaire from './Questionnaire.jsx'
import ResultsRadar from './ResultsRadar.jsx'
import DimensionCard from './DimensionCard.jsx'
import ProgramOverview from './ProgramOverview.jsx'
import FinalEvaluation from './FinalEvaluation.jsx'
import ComparisonResults from './ComparisonResults.jsx'
import { computeScores } from './utils/scoring.js'
import './App.css'

const dimensions = [
  {
    key: 'd1',
    code: 'D1',
    name: 'Criterio',
    weight: 0.15,
    description: 'Capacidad de cuestionar, validar y enriquecer outputs de IA con juicio propio',
    items: [
      {
        id: 'd1-1',
        text: 'Cuando la IA me entrega una recomendación, la comparo con otra fuente antes de avanzar.',
      },
      {
        id: 'd1-2',
        text: 'Reviso y ajusto las sugerencias de la IA con mi propio criterio antes de convertirlas en acción.',
      },
      {
        id: 'd1-3',
        text: 'Pido a la IA alternativas distintas y elijo la que mejor se alinea con mis estándares profesionales.',
      },
    ],
  },
  {
    key: 'd2',
    code: 'D2',
    name: 'Confianza con IA',
    weight: 0.15,
    description: 'Comodidad, seguridad y autonomía operando con sistemas de IA',
    items: [
      {
        id: 'd2-1',
        text: 'Me siento seguro usando la IA para apoyar decisiones complejas en mi área de trabajo.',
      },
      {
        id: 'd2-2',
        text: 'Confío en mis habilidades para controlar la herramienta de IA sin depender de otra persona.',
      },
      {
        id: 'd2-3',
        text: 'Puedo responder con claridad por qué elegí un resultado generado por IA.',
      },
    ],
  },
  {
    key: 'd3',
    code: 'D3',
    name: 'Velocidad de adopción',
    weight: 0.12,
    description: 'Rapidez con la que integra nuevas herramientas en flujos reales',
    items: [
      {
        id: 'd3-1',
        text: 'Identifico nuevas funciones de IA y las pruebo pronto en mi trabajo diario.',
      },
      {
        id: 'd3-2',
        text: 'Integré recientemente un flujo de IA en una tarea recurrente sin recibir instrucciones detalladas.',
      },
      {
        id: 'd3-3',
        text: 'Cuando surge una nueva herramienta de IA, la evalúo rápidamente para ver si aporta valor real.',
      },
    ],
  },
  {
    key: 'd4',
    code: 'D4',
    name: 'Capacidad de delegación',
    weight: 0.14,
    description: 'Habilidad para identificar qué delegar a la IA y qué no',
    items: [
      {
        id: 'd4-1',
        text: 'Tengo claro qué tareas dejo en manos de la IA y cuáles exijo mantener bajo mi supervisión.',
      },
      {
        id: 'd4-2',
        text: 'Delego a la IA actividades repetitivas y mantengo el control en decisiones críticas.',
      },
      {
        id: 'd4-3',
        text: 'Defino criterios concretos para aceptar o rechazar resultados que la IA propone.',
      },
    ],
  },
  {
    key: 'd5',
    code: 'D5',
    name: 'Autonomía cognitiva',
    weight: 0.18,
    description: 'Preservación del pensamiento propio y el razonamiento independiente',
    items: [
      {
        id: 'd5-1',
        text: 'Antes de pedirle a la IA que estructure un problema importante, escribo primero mi propia versión.',
      },
      {
        id: 'd5-2',
        text: 'Reviso los resultados de la IA desde mi perspectiva antes de aceptarlos como válidos.',
      },
      {
        id: 'd5-3',
        text: 'Conservo espacios de reflexión personal sin pedir siempre ayuda inmediata a la IA.',
      },
    ],
  },
  {
    key: 'd6',
    code: 'D6',
    name: 'Identidad profesional',
    weight: 0.14,
    description: 'Claridad sobre el valor diferencial humano que la IA no replica',
    items: [
      {
        id: 'd6-1',
        text: 'Puedo describir cuál es mi aporte único cuando colaboro con IA en un proyecto.',
      },
      {
        id: 'd6-2',
        text: 'Elijo tareas donde mi experiencia humana marca la diferencia sobre lo que la IA genera.',
      },
      {
        id: 'd6-3',
        text: 'Uso la IA para potenciar mi trabajo, no para sustituir la dirección que doy.',
      },
    ],
  },
  {
    key: 'd7',
    code: 'D7',
    name: 'Aplicación práctica',
    weight: 0.12,
    description: 'Uso real y sostenido de IA para producir resultados en el trabajo',
    items: [
      {
        id: 'd7-1',
        text: 'Aplico la IA en al menos una tarea clave de mi semana laboral.',
      },
      {
        id: 'd7-2',
        text: 'Documenté una ocasión reciente en la que la IA ayudó a resolver un problema concreto.',
      },
      {
        id: 'd7-3',
        text: 'Mantengo un flujo estable de trabajo donde la IA aporta resultados útiles, no experimentos aislados.',
      },
    ],
  },
]

const maturityStages = [
  { max: 39, label: 'Explorador' },
  { max: 59, label: 'Practicante' },
  { max: 79, label: 'Arquitecto' },
  { max: 100, label: 'Maestro' },
]

const interpretations = {
  Criterio: 'Fortalece tu evaluación independiente de salidas de IA para reducir sesgos y errores.',
  'Confianza con IA': 'Tu relación con la tecnología es sólida cuando la usas con autonomía y responsabilidad.',
  'Velocidad de adopción': 'La rapidez de integración aumenta tu ventaja estratégica en el trabajo diario.',
  'Capacidad de delegación': 'Una buena frontera entre humano e IA te permite escalar con control y confianza.',
  'Autonomía cognitiva': 'Mantener pensamiento propio es clave para tomar decisiones más acertadas.',
  'Identidad profesional': 'Tu valor único brilla cuando defines claramente qué aportas tú y no la IA.',
  'Aplicación práctica': 'La adopción sostenida transforma la IA de una promesa en resultados reales.',
}

const goalDeltas = {
  Criterio: 15,
  'Confianza con IA': 25,
  'Velocidad de adopción': 20,
  'Capacidad de delegación': 25,
  'Autonomía cognitiva': 10,
  'Identidad profesional': 10,
  'Aplicación práctica': 40,
}

const getMaturityStage = (score) => {
  return maturityStages.find((stage) => score <= stage.max).label
}

export default function App() {
  const [screen, setScreen] = useState('welcome')
  const [answers, setAnswers] = useState(null)
  const [t0Results, setT0Results] = useState(null)
  const [t1Results, setT1Results] = useState(null)
  const [simulation, setSimulation] = useState(null)
  const [programModules, setProgramModules] = useState(null)
  const [programExercises, setProgramExercises] = useState([])

  const results = t0Results

  const radarData = useMemo(() => {
    if (!results) return []
    return results.dimensionScores.map((item) => ({ name: item.name, score: item.score, fullMark: 100 }))
  }, [results])

  const radarDataT1 = useMemo(() => {
    if (!simulation) return null
    return simulation.dimensionScores.map((item) => ({
      name: item.name,
      score: item.score,
      scoreT1: item.scoreT1,
      fullMark: 100,
    }))
  }, [simulation])

  const topAndBottom = useMemo(() => {
    if (!results) return null
    const sorted = [...results.dimensionScores].sort((a, b) => b.score - a.score)
    return {
      top: sorted.slice(0, 2),
      bottom: sorted.slice(-2).reverse(),
    }
  }, [results])

  const handleStart = () => {
    setScreen('questionnaire')
  }

  const handleBack = () => {
    setScreen('welcome')
    setAnswers(null)
    setT0Results(null)
    setT1Results(null)
    setSimulation(null)
    setProgramModules(null)
    setProgramExercises([])
  }

  const handleSubmit = (completedAnswers) => {
    setAnswers(completedAnswers)
    const computed = computeScores(dimensions, completedAnswers)
    setT0Results({ ...computed, maturity: getMaturityStage(computed.total) })
    setScreen('results')
  }

  const simulateAfter = () => {
    if (!results) return
    const dimensionScores = results.dimensionScores.map((item) => {
      const baseDelta = goalDeltas[item.name] ?? 15
      const variance = baseDelta * 0.2
      const randomDelta = Math.round(baseDelta + (Math.random() * 2 - 1) * variance)
      const scoreT1 = Math.min(100, item.score + randomDelta)
      return { ...item, scoreT1, delta: scoreT1 - item.score }
    })

    const totalT1 = Math.round(dimensionScores.reduce((acc, item) => acc + item.scoreT1 * item.weight, 0))
    setSimulation({ dimensionScores, totalT1, deltaTotal: totalT1 - results.total })
  }

  const buildProgramModules = () => {
    if (!results) return
    const sorted = [...results.dimensionScores].sort((a, b) => a.score - b.score)
    const weak = sorted.slice(0, 3).map((d) => d.name)
    const frameworks = ['DIAGNOSTICAR', 'REENCUADRAR', 'APLICAR', 'MEDIR']
    const chosen = []
    for (let i = 0; i < 4; i++) {
      const dim = weak[i] ?? weak[weak.length - 1] ?? 'Aplicación práctica'
      const title = `${frameworks[i]}: ${dim}`
      const minutes = 4 + (i % 6)
      const displayDuration = `${String(minutes).padStart(2, '0')}:00`
      chosen.push({ id: `m-${i + 1}`, dimension: dim, title, displayDuration, docName: `Recurso_${i + 1}.pdf`, docContent: `Documento de apoyo para ${dim}.\n\nContenido de ejemplo: pasos, plantillas y consejos prácticos.`, transcript: `Resumen breve de ${dim}: recomendaciones para aplicar ideas concretas en tu trabajo.`, exercisePrompt: `Escribe una acción concreta relacionada con ${dim} que ejecutarás esta semana.` })
    }
    setProgramModules(chosen)
    setScreen('program')
  }

  const handleProgramFinish = (exercises) => {
    setProgramExercises(exercises)
    setScreen('finalEval')
  }

  const handleT1Submit = (answersT1) => {
    const computed = computeScores(dimensions, answersT1)
    setT1Results({ ...computed, maturity: getMaturityStage(computed.total) })
    setScreen('comparison')
  }

  const handleRestart = () => {
    setAnswers(null)
    setT0Results(null)
    setT1Results(null)
    setSimulation(null)
    setProgramModules(null)
    setProgramExercises([])
    setScreen('welcome')
  }

  return (
    <div className="app-shell">
      {screen === 'welcome' && <Welcome onStart={handleStart} />}
      {screen === 'questionnaire' && <Questionnaire dimensions={dimensions} onSubmit={handleSubmit} onBack={handleBack} />}
      {screen === 'results' && results && (
        <main className="page-shell results-screen">
          <section className="results-header">
            <div>
              <p className="eyebrow">Resultado HPI™</p>
              <h1>Tu índice total: {results.total}</h1>
              <p className="intro-copy">
                Etapa de madurez: <strong>{results.maturity}</strong>
              </p>
            </div>
            <div className="summary-card results-summary">
              <p className="summary-label">Interpretación rápida</p>
              <p>
                Este puntaje refleja tu equilibrio entre criterio humano, adopción, autonomía y uso práctico de la IA.
              </p>
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="button" className="primary-button" onClick={buildProgramModules}>
                  Comenzar programa
                </button>
                <button type="button" className="secondary-button" onClick={simulateAfter}>
                  Simular después del programa
                </button>
              </div>
            </div>
          </section>

          <div className="radar-section">
            <ResultsRadar data={radarData} dataT1={radarDataT1} />
          </div>

          {simulation && (
            <section className="simulation-panel">
              <div className="simulation-summary">
                <p className="stat-label">Delta total</p>
                <p className="stat-value">{simulation.deltaTotal >= 0 ? '+' : ''}{simulation.deltaTotal}</p>
                <p className="stat-note">Comparación T0 vs T1 después del programa</p>
              </div>
            </section>
          )}

          <section className="insights-grid">
            <div className="insight-group">
              <h2>Fortalezas</h2>
              {topAndBottom.top.map((item) => (
                <article key={item.name} className="insight-card">
                  <h3>{item.name}</h3>
                  <p>{interpretations[item.name]}</p>
                  <span className="score-pill">{item.score}/100</span>
                </article>
              ))}
            </div>
            <div className="insight-group">
              <h2>Oportunidades</h2>
              {topAndBottom.bottom.map((item) => (
                <article key={item.name} className="insight-card">
                  <h3>{item.name}</h3>
                  <p>{interpretations[item.name]}</p>
                  <span className="score-pill">{item.score}/100</span>
                </article>
              ))}
            </div>
          </section>

          <section className="dimension-grid">
            {results.dimensionScores.map((item) => (
              <DimensionCard key={item.name} dimension={{ code: item.code, name: item.name, description: item.description }} value={item.score} />
            ))}
          </section>

          <div className="form-actions bottom-actions">
            <button type="button" className="secondary-button" onClick={handleBack}>
              Reiniciar evaluación
            </button>
          </div>
        </main>
      )}
      {screen === 'program' && programModules && (
        <ProgramOverview modules={programModules} onFinish={handleProgramFinish} />
      )}
      {screen === 'finalEval' && (
        <FinalEvaluation dimensions={dimensions} onSubmit={handleT1Submit} onBack={() => setScreen('program')} />
      )}
      {screen === 'comparison' && t0Results && t1Results && (
        <ComparisonResults t0={t0Results} t1={t1Results} exercises={programExercises} onRestart={handleRestart} />
      )}
    </div>
  )
}
