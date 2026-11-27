import { useState } from 'react'
import { Archive, Download } from 'lucide-react'
import { prompts } from '../prompts.js'
import { countWords, downloadDraft, formatTime } from '../session.js'

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' })

export default function AttemptsPage({ attempts, available }) {
  const [filter, setFilter] = useState('all')
  const results = attempts.filter((attempt) =>
    filter === 'all' || prompts.find(({ id }) => id === attempt.promptId).task === Number(filter),
  )

  return (
    <>
      <div className="page-heading archive-heading">
        <div><h1>Saved attempts</h1><p>Review responses and notes from practice sessions on this device.</p></div>
        {attempts.length > 0 && (
          <label className="select-label">
            Filter by task
            <select className="field-select" value={filter} onChange={(event) => setFilter(event.target.value)}>
              <option value="all">All tasks</option>
              <option value="1">Task 1</option>
              <option value="2">Task 2</option>
            </select>
          </label>
        )}
      </div>
      {!available && <p role="alert" className="card empty-state">The attempt archive could not be opened in this browser.</p>}
      {available && attempts.length === 0 && (
        <div className="card empty-state">
          <Archive size={24} aria-hidden="true" />
          <h2>No saved attempts yet</h2>
          <p>Write a response and choose Save attempt to keep a copy here.</p>
          <a href="#/practice" className="button button-primary">Go to practice</a>
        </div>
      )}
      {available && attempts.length > 0 && results.length === 0 && <p className="card empty-state">You have no saved attempts for this task.</p>}
      <div className="attempts-list">
        {results.map((attempt) => {
          const prompt = prompts.find(({ id }) => id === attempt.promptId)
          return (
            <details className="card attempt-card" key={attempt.id}>
              <summary>
                <span><strong>{prompt.title}</strong><small>Task {prompt.task} · {countWords(attempt.text)} words{attempt.elapsed !== null && ` · ${formatTime(attempt.elapsed)} on timer`}</small></span>
                <time dateTime={new Date(attempt.savedAt).toISOString()}>{dateFormat.format(attempt.savedAt)}</time>
              </summary>
              <div className="attempt-body">
                <p className="attempt-text">{attempt.text}</p>
                {attempt.note && <div className="attempt-note"><h3>Practice note</h3><p>{attempt.note}</p></div>}
                <button className="button button-outline" type="button" onClick={() => downloadDraft(prompt, attempt.text, attempt.id)}>
                  <Download size={16} aria-hidden="true" /> Export response
                </button>
              </div>
            </details>
          )
        })}
      </div>
    </>
  )
}
