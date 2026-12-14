import { useEffect, useMemo, useState } from 'react'
import { createApplication, getApplications } from './api/applications.js'
import ApplicationForm from './components/ApplicationForm.jsx'
import ApplicationsTable from './components/ApplicationsTable.jsx'
import Sidebar from './components/Sidebar.jsx'
import Topbar from './components/Topbar.jsx'
import SummaryCards from './components/SummaryCards.jsx'
import './App.css'

function App() {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [reloadKey, setReloadKey] = useState(0)
  const [loadError, setLoadError] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [formOpen, setFormOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All statuses')

  useEffect(() => {
    let active = true

    getApplications()
      .then((items) => {
        if (active) setApplications(items)
      })
      .catch((error) => {
        if (active) setLoadError(error.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [reloadKey])

  const filteredApplications = useMemo(() => {
    const query = search.trim().toLowerCase()
    return applications.filter((application) => {
      const matchesStatus = statusFilter === 'All statuses' || application.status === statusFilter
      const matchesSearch = !query || [application.companyName, application.jobRole, application.status]
        .some((value) => value?.toLowerCase().includes(query))
      return matchesStatus && matchesSearch
    })
  }, [applications, search, statusFilter])

  async function handleCreateApplication(application) {
    setSubmitting(true)
    setSubmitError('')
    try {
      const created = await createApplication(application)
      setApplications((current) => [created, ...current])
      setFormOpen(false)
    } catch (error) {
      setSubmitError(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  function retryLoadingApplications() {
    setLoading(true)
    setLoadError('')
    setReloadKey((key) => key + 1)
  }

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content">
        <Topbar />
        <section className="dashboard-content" id="overview">
          <div className="page-heading">
            <div>
              <p className="eyebrow">OVERVIEW</p>
              <h1>Your job search, at a glance.</h1>
              <p className="page-description">Keep every opportunity moving forward.</p>
            </div>
            <button className="button button-primary" type="button" onClick={() => {
              setSubmitError('')
              setFormOpen(true)
            }}>
              <span aria-hidden="true">+</span> Add application
            </button>
          </div>
          <SummaryCards applications={applications} />
          {loadError && (
            <div className="feedback-message feedback-error" role="alert">
              <span>Couldn&apos;t load applications: {loadError}</span>
              <button type="button" onClick={retryLoadingApplications}>Retry</button>
            </div>
          )}
          {submitError && <p className="feedback-message feedback-error" role="alert">Couldn&apos;t save application: {submitError}</p>}
          <section className="panel search-panel" aria-label="Search and filter applications">
            <label className="search-field">
              <span className="search-icon" aria-hidden="true">⌕</span>
              <span className="visually-hidden">Search applications</span>
              <input
                type="search"
                placeholder="Search company, role, or status..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
            <label className="filter-field">
              <span className="visually-hidden">Filter by application status</span>
              <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
                <option>All statuses</option>
                <option>Applied</option>
                <option>Assessment</option>
                <option>Interview</option>
                <option>Selected</option>
                <option>Rejected</option>
              </select>
            </label>
          </section>
          <ApplicationsTable applications={filteredApplications} loading={loading} />
        </section>
      </main>
      {formOpen && (
        <ApplicationForm
          onSubmit={handleCreateApplication}
          onCancel={() => setFormOpen(false)}
          submitting={submitting}
        />
      )}
    </div>
  )
}

export default App
