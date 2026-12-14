import StatusBadge from './StatusBadge.jsx'

function formatDate(value) {
  if (!value) return '—'
  const date = new Date(value)
  return Number.isNaN(date.getTime())
    ? '—'
    : new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' }).format(date)
}

function ApplicationsTable({ applications, loading }) {
  return (
    <section className="panel applications-panel" id="applications">
      <div className="table-heading">
        <div>
          <h2>Recent applications</h2>
          <p>Your latest opportunities and their progress.</p>
        </div>
        <span className="application-count">{applications.length} shown</span>
      </div>
      <div className="table-scroll">
        <table className="applications-table">
          <thead>
            <tr>
              <th scope="col">COMPANY</th>
              <th scope="col">ROLE</th>
              <th scope="col">DATE APPLIED</th>
              <th scope="col">STATUS</th>
              <th scope="col"><span className="visually-hidden">Job listing</span></th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td className="table-message" colSpan="5">Loading your applications...</td></tr>
            ) : applications.length === 0 ? (
              <tr><td className="table-message" colSpan="5">No applications match this search. Try another filter or add an application.</td></tr>
            ) : applications.map((application) => (
              <tr key={application._id}>
                <td>
                  <div className="company-cell">
                    <span className="company-avatar" aria-hidden="true">
                      {application.companyName?.trim().charAt(0).toUpperCase() || '?'}
                    </span>
                    <span className="company-name">{application.companyName}</span>
                  </div>
                </td>
                <td className="role-cell">{application.jobRole}</td>
                <td className="date-cell">{formatDate(application.applicationDate || application.createdAt)}</td>
                <td><StatusBadge status={application.status} /></td>
                <td className="link-cell">
                  {application.jobLink && (
                    <a href={application.jobLink} target="_blank" rel="noreferrer" aria-label={`View ${application.jobRole} listing at ${application.companyName}`}>
                      ↗
                    </a>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default ApplicationsTable
