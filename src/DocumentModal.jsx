export default function DocumentModal({ open, title, content, onClose }) {
  if (!open) return null
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="secondary-button" onClick={onClose}>Cerrar</button>
        </div>
        <div className="modal-content">
          <pre style={{ whiteSpace: 'pre-wrap' }}>{content}</pre>
        </div>
      </div>
    </div>
  )
}
