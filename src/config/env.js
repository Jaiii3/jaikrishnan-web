// Centralized environment config for the portfolio client.
// No .env file is required — API_BASE_URL falls back to the hardcoded
// default below. Set VITE_API_URL only if you need to override it
// (e.g. a local .env.local for pointing at a different backend).

// Update this once the backend is deployed (e.g. your Render URL).
const DEFAULT_API_BASE_URL = 'http://localhost:5000'

export const ENV = {
  API_BASE_URL: import.meta.env.VITE_API_URL || DEFAULT_API_BASE_URL,
}
