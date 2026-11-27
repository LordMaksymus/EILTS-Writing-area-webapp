import { useEffect, useState } from 'react'
import { ATTEMPTS_KEY, loadAttempts, saveAttempt } from './attempts.js'

function readArchive() {
  try {
    return { attempts: loadAttempts(window.localStorage), available: true }
  } catch {
    return { attempts: [], available: false }
  }
}

export default function useAttemptArchive() {
  const [archive, setArchive] = useState(readArchive)

  useEffect(() => {
    function refresh(event) {
      if (event.key === ATTEMPTS_KEY || event.key === null) setArchive(readArchive())
    }
    window.addEventListener('storage', refresh)
    return () => window.removeEventListener('storage', refresh)
  }, [])

  function archiveAttempt(fields) {
    try {
      const attempts = saveAttempt(window.localStorage, fields)
      setArchive({ attempts, available: true })
      return true
    } catch {
      return false
    }
  }

  return { ...archive, archiveAttempt }
}
