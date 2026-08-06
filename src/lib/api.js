const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export async function postContact({ name, email, message }) {
  const res = await fetch(`${API_URL}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, message }),
  })
  const data = await res.json()

  if (!res.ok || !data.success) {
    throw new Error(data.error || 'Something went wrong. Please try again.')
  }
  return data
}
