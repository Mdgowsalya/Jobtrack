const APPLICATIONS_URL = '/api/applications'

async function readResponse(response) {
  const result = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(result.message || `Request failed (${response.status})`)
  }

  return result
}

export async function getApplications() {
  const response = await fetch(APPLICATIONS_URL)
  const result = await readResponse(response)
  return result.data
}

export async function createApplication(application) {
  const response = await fetch(APPLICATIONS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(application),
  })
  const result = await readResponse(response)
  return result.data
}
