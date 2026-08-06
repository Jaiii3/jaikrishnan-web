import { ENV } from '../config/env'

export async function postContact({ name, email, message }) {
  const res = await fetch(`${ENV.API_BASE_URL}/api/contact`, {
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
