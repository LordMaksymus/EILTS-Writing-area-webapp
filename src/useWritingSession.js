import { useEffect, useState } from 'react'
import { prompts, tasks } from './prompts.js'
import { createDraft, emptySession, loadSession, remainingTime, STORAGE_KEY } from './session.js'

function initialiseSession() {
  try {
    return { session: loadSession(window.localStorage), storageStatus: 'ready' }
  } catch (error) {
    return {
      session: emptySession(),
      storageStatus: error instanceof SyntaxError ? 'unreadable' : 'unavailable',
    }
  }
}

export default function useWritingSession() {
  const [{ session, storageStatus }, setState] = useState(initialiseSession)
  const [now, setNow] = useState(Date.now)
  const prompt = prompts.find(({ id }) => id === session.promptId)
  const task = tasks[prompt.task]
  const draft = session.drafts[prompt.id] ?? createDraft()
  const duration = task.minutes * 60_000
  const remaining = remainingTime(draft.timer, duration, now)
  const running = Boolean(draft.timer?.deadline && remaining > 0)

  useEffect(() => {
    if (!running) return
    const tick = () => setNow(Date.now())
    const interval = window.setInterval(tick, 200)
    document.addEventListener('visibilitychange', tick)
    return () => {
      window.clearInterval(interval)
      document.removeEventListener('visibilitychange', tick)
    }
  }, [running])

  function save(nextSession) {
    let nextStatus = storageStatus
    if (storageStatus !== 'unreadable') {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextSession))
        nextStatus = 'ready'
      } catch {
        nextStatus = 'unavailable'
      }
    }
    setState({ session: nextSession, storageStatus: nextStatus })
  }

  function updateDraft(changes) {
    save({ ...session, drafts: { ...session.drafts, [prompt.id]: { ...draft, ...changes } } })
  }

  function selectPrompt(nextPrompt) {
    if (nextPrompt.id === prompt.id) return
    const timestamp = Date.now()
    const drafts = { ...session.drafts }
    if (draft.timer?.deadline) {
      drafts[prompt.id] = {
        ...draft,
        timer: { deadline: null, remaining: remainingTime(draft.timer, duration, timestamp) },
      }
    }
    setNow(timestamp)
    save({
      promptId: nextPrompt.id,
      lastPromptByTask: { ...session.lastPromptByTask, [nextPrompt.task]: nextPrompt.id },
      drafts,
    })
  }

  function toggleTimer() {
    const timestamp = Date.now()
    const timeLeft = remainingTime(draft.timer, duration, timestamp)
    setNow(timestamp)
    const timer = draft.timer?.deadline && timeLeft > 0
      ? { deadline: null, remaining: timeLeft }
      : { deadline: timestamp + (timeLeft || duration) }
    updateDraft({ timer })
  }

  function selectTask(number) {
    const nextPrompt = prompts.find(({ id }) => id === session.lastPromptByTask[number])
    selectPrompt(nextPrompt)
  }

  return {
    prompt, task, draft, remaining, running, storageStatus,
    selectPrompt, selectTask, toggleTimer, updateDraft,
  }
}
