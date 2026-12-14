import { useState } from 'react'

const statuses = ['Applied', 'Assessment', 'Interview', 'Selected', 'Rejected']

function ApplicationForm({ onSubmit, onCancel, submitting }) {
  const [form, setForm] = useState({
    companyName: '',
    jobRole: '',
    status: 'Applied',
    jobLink: '',
  })

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    onSubmit(form)
  }

  return (
    <div className="dialog-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget && !submitting) onCancel()
    }}>
      <section
        className="application-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="application-form-title"
      >
        <div className="dialog-heading">
          <div>
            <p className="eyebrow">NEW OPPORTUNITY</p>
            <h2 id="application-form-title">Add an application</h2>
            <p>Save the details so you can keep your search moving.</p>
          </div>
          <button
            className="dialog-close"
            type="button"
            aria-label="Close form"
            onClick={onCancel}
            disabled={submitting}
          >
            ×
          </button>
        </div>
        <form className="application-form" onSubmit={handleSubmit}>
          <label>
            Company name <span aria-hidden="true">*</span>
            <input
              autoFocus
              name="companyName"
              value={form.companyName}
              onChange={updateField}
              placeholder="e.g. Acme Inc."
              required
              maxLength={120}
            />
          </label>
          <label>
            Job title <span aria-hidden="true">*</span>
            <input
              name="jobRole"
              value={form.jobRole}
              onChange={updateField}
              placeholder="e.g. Product Designer"
              required
              maxLength={120}
            />
          </label>
          <div className="form-row">
            <label>
              Status
              <select name="status" value={form.status} onChange={updateField}>
                {statuses.map((status) => <option key={status}>{status}</option>)}
              </select>
            </label>
            <label>
              Job link
              <input
                name="jobLink"
                type="url"
                value={form.jobLink}
                onChange={updateField}
                placeholder="https://..."
              />
            </label>
          </div>
          <div className="form-actions">
            <button className="button button-secondary" type="button" onClick={onCancel} disabled={submitting}>
              Cancel
            </button>
            <button className="button button-primary" type="submit" disabled={submitting}>
              {submitting ? 'Saving...' : 'Save application'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default ApplicationForm
