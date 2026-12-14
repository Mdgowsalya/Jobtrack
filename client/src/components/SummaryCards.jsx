import SummaryCard from './SummaryCard.jsx'

const cards = [
  { key: 'total', label: 'Total applications', icon: '▤', tone: 'violet', note: 'all time' },
  { key: 'interview', label: 'Interviews', icon: '◷', tone: 'blue', note: 'in progress' },
  { key: 'selected', label: 'Selected', icon: '✓', tone: 'green', note: 'offers received' },
  { key: 'rejected', label: 'Rejected', icon: '↗', tone: 'rose', note: 'keep going' },
]

function SummaryCards({ applications }) {
  const counts = {
    total: applications.length,
    interview: applications.filter((application) => application.status === 'Interview').length,
    selected: applications.filter((application) => application.status === 'Selected').length,
    rejected: applications.filter((application) => application.status === 'Rejected').length,
  }

  return (
    <div className="summary-grid">
      {cards.map(({ key, ...card }) => (
        <SummaryCard key={key} {...card} value={counts[key]} />
      ))}
    </div>
  )
}

export default SummaryCards
