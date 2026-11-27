import { prompts } from './prompts.js'

export const ATTEMPTS_KEY = 'ielts-writing-studio:attempts:v1'

export function loadAttempts(storage) {
  const raw = storage.getItem(ATTEMPTS_KEY)
  if (!raw) return []

  const attempts = JSON.parse(raw)
  if (!Array.isArray(attempts)) throw new TypeError('Invalid attempts archive')
  return attempts.filter((attempt) =>
    typeof attempt?.id === 'string'
    && prompts.some((prompt) => prompt.id === attempt.promptId)
    && typeof attempt.text === 'string'
    && typeof attempt.note === 'string'
    && Number.isFinite(attempt.savedAt)
    && Number.isFinite(new Date(attempt.savedAt).getTime())
    && (attempt.elapsed === null || (Number.isFinite(attempt.elapsed) && attempt.elapsed >= 0)),
  )
}

export function saveAttempt(storage, fields) {
  const id = Array.from(crypto.getRandomValues(new Uint32Array(4)), (value) => value.toString(16).padStart(8, '0')).join('')
  const latest = loadAttempts(storage)
  const attempts = [{ ...fields, id, savedAt: Date.now() }, ...latest]
  storage.setItem(ATTEMPTS_KEY, JSON.stringify(attempts))
  return attempts
}
