import { defaultPrompt, prompts, tasks } from './prompts.js'

export const STORAGE_KEY = 'ielts-writing-studio:v1'
export const LEGACY_KEY = 'written_text'
export const createDraft = () => ({ text: '', timer: null })

export function loadSession(storage) {
  const raw = storage.getItem(STORAGE_KEY)
  if (!raw) {
    const legacy = storage.getItem(LEGACY_KEY)
    return {
      ...emptySession(),
      drafts: legacy ? { [defaultPrompt.id]: { text: legacy, timer: null } } : {},
    }
  }

  const session = JSON.parse(raw)
  if (!session || typeof session !== 'object') return emptySession()

  const { drafts, lastPromptByTask } = emptySession()
  for (const prompt of prompts) {
    if (session.lastPromptByTask?.[prompt.task] === prompt.id) {
      lastPromptByTask[prompt.task] = prompt.id
    }

    const draft = session.drafts?.[prompt.id]
    if (typeof draft?.text !== 'string') continue

    const timer = draft.timer
    const validPaused = timer?.deadline === null
      && Number.isFinite(timer.remaining)
      && timer.remaining >= 0
      && timer.remaining <= tasks[prompt.task].minutes * 60_000
    const validRunning = Number.isFinite(timer?.deadline) && timer.deadline >= 0
    drafts[prompt.id] = { text: draft.text, timer: validPaused || validRunning ? timer : null }
  }

  return {
    promptId: prompts.some((prompt) => prompt.id === session.promptId) ? session.promptId : defaultPrompt.id,
    lastPromptByTask,
    drafts,
  }
}

export function emptySession() {
  return {
    promptId: defaultPrompt.id,
    lastPromptByTask: { 1: prompts.find(({ task }) => task === 1).id, 2: defaultPrompt.id },
    drafts: {},
  }
}

export function remainingTime(timer, duration, now) {
  if (!timer) return duration
  if (timer.deadline === null) return timer.remaining
  return Math.max(0, Math.min(duration, timer.deadline - now))
}

export function formatTime(milliseconds) {
  const seconds = Math.ceil(milliseconds / 1000)
  const minutes = Math.floor(seconds / 60)
  return `${String(minutes).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`
}

export function countWords(text) {
  return text.match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+|[.,](?=\p{N})\p{N}+)*/gu)?.length ?? 0
}

export function downloadDraft(prompt, value, attemptId) {
  const url = URL.createObjectURL(new Blob([value], { type: 'text/plain;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = `ielts-task-${prompt.task}-${prompt.id}${attemptId ? '-' + attemptId.slice(0, 8) : ''}.txt`
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
