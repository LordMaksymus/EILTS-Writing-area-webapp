import { Check, Download, FilePenLine, Save, TriangleAlert } from 'lucide-react'
import { countWords, downloadDraft } from '../session.js'

export default function WritingEditor({ draft, prompt, task, storageStatus, updateDraft, openClear, openSave }) {
  const wordCount = countWords(draft.text)
  const targetMet = wordCount >= task.targetWords
  const canExport = Boolean(draft.text.trim())
  const hasStorage = storageStatus === 'ready'
  const statusText = {
    ready: canExport ? 'Draft saved on this device' : 'Autosave on',
    unavailable: 'Autosave unavailable. Export to keep your work.',
    unreadable: 'Saved data could not be read. Export to keep your work.',
  }[storageStatus]

  return (
    <section className="card editor-card" aria-labelledby="editor-heading">
      <div className="card-heading editor-heading">
        <div>
          <h2 id="editor-heading"><FilePenLine size={19} aria-hidden="true" /> Your response</h2>
          <p>Task {prompt.task} · {task.targetWords} words minimum</p>
        </div>
        <button className="button button-outline export-button" type="button" disabled={!canExport} onClick={() => downloadDraft(prompt, draft.text)}>
          <Download size={17} aria-hidden="true" /> Export
        </button>
      </div>
      <textarea
        className="editor-input"
        aria-labelledby="editor-heading"
        value={draft.text}
        onChange={(event) => updateDraft({ text: event.target.value })}
        placeholder="Start writing your response here…"
        lang="en"
        spellCheck={false}
      />
      <div className="editor-footer">
        <div className="word-progress">
          <div className="word-label"><strong>{wordCount}</strong> / {task.targetWords} words</div>
          <progress aria-label="Minimum word count progress" value={Math.min(wordCount, task.targetWords)} max={task.targetWords} />
          {targetMet && <span className="target-met">Minimum reached</span>}
        </div>
        <div className="editor-actions">
          <button className="button clear-button" type="button" disabled={!draft.text} onClick={openClear}>Clear draft</button>
          <button className="button button-primary" type="button" disabled={!canExport} onClick={openSave}>
            <Save size={16} aria-hidden="true" /> Save attempt
          </button>
        </div>
      </div>
      <div className={`save-status${hasStorage ? '' : ' save-warning'}`} role="status">
        {hasStorage ? <Check size={15} aria-hidden="true" /> : <TriangleAlert size={16} aria-hidden="true" />}
        {statusText}
      </div>
    </section>
  )
}
