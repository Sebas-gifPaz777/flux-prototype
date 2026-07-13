export default function DimensionCard({ dimension, value }) {
  return (
    <article className="dimension-card">
      <div className="dimension-head">
        <span className="dimension-badge">{dimension.code}</span>
        <h3>{dimension.name}</h3>
      </div>
      <p>{dimension.description}</p>
      <div className="dimension-score">
        <span>{value.toFixed(0)}</span>
        <small>de 100</small>
      </div>
    </article>
  )
}
