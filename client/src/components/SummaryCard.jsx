function SummaryCard({ label, value, icon, tone, note }) {
  return (
    <article className="summary-card">
      <div className={`summary-icon summary-icon-${tone}`} aria-hidden="true">{icon}</div>
      <p className="summary-label">{label}</p>
      <div className="summary-value-row">
        <strong className="summary-value">{value}</strong>
        <span className="summary-note">{note}</span>
      </div>
    </article>
  )
}

export default SummaryCard
