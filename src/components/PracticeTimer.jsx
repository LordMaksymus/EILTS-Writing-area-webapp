import { Pause, Play, RotateCcw, Timer } from 'lucide-react'
import { formatTime } from '../session.js'

export default function PracticeTimer({ running, remaining, toggleTimer, resetTimer, minutes, hasTimer }) {
  const expired = remaining === 0
  const action = running ? 'Pause' : hasTimer && !expired ? 'Resume' : expired ? 'Restart' : 'Start'
  const label = running ? 'Running' : expired ? 'Time up' : hasTimer ? 'Paused' : 'Ready'

  return (
    <section className="practice-timer" aria-label="Practice timer" data-state={expired ? 'expired' : running ? 'running' : 'idle'}>
      <div className="timer-ring" aria-hidden="true" style={{ '--remaining': `${remaining / (minutes * 60_000) * 100}%` }}>
        <Timer size={21} />
      </div>
      <div className="timer-readout">
        <span>Practice timer</span>
        <strong role="timer">{formatTime(remaining)}</strong>
      </div>
      <span className="timer-state">{label}</span>
      <div className="timer-actions">
        <button className="button button-primary" type="button" onClick={toggleTimer}>
          {running ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
          {action}
        </button>
        <button className="button button-outline icon-button" type="button" disabled={!hasTimer} aria-label={`Reset timer to ${minutes} minutes`} onClick={resetTimer}>
          <RotateCcw size={16} aria-hidden="true" />
        </button>
      </div>
      {expired && <p className="timer-message" role="status">Time is up. You can keep editing.</p>}
    </section>
  )
}
