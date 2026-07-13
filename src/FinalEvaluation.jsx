import Questionnaire from './Questionnaire.jsx'

export default function FinalEvaluation({ dimensions, onSubmit, onBack }) {
  return (
    <main className="page-shell final-eval-screen">
      <section>
        <p className="eyebrow">Evaluación final</p>
        <h1>Repite el instrumento (T1)</h1>
        <p className="intro-copy">Responde según cómo te sientes HOY. Esta es la evaluación final tras completar el programa.</p>
      </section>
      <Questionnaire dimensions={dimensions} onSubmit={onSubmit} onBack={onBack} isT1 />
    </main>
  )
}
