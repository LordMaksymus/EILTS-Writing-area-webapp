import { useEffect, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import StudioHeader from './components/StudioHeader.jsx'
import PromptPanel from './components/PromptPanel.jsx'
import PracticeTimer from './components/PracticeTimer.jsx'
import WritingEditor from './components/WritingEditor.jsx'
import AttemptsPage from './pages/AttemptsPage.jsx'
import GuidePage from './pages/GuidePage.jsx'
import { ieltsFormat } from './ieltsResources.js'
import { remainingTime } from './session.js'
import useAttemptArchive from './useAttemptArchive.js'
import useWritingSession from './useWritingSession.js'

function currentPage() {
  if (window.location.hash === '#/attempts') return 'attempts'
  if (window.location.hash === '#/guide') return 'guide'
  return 'practice'
}

export default function App() {
  const main = useRef(null)
  const clearDialog = useRef(null)
  const saveDialog = useRef(null)
  const saveForm = useRef(null)
  const [page, setPage] = useState(currentPage)
  const [saveError, setSaveError] = useState(false)
  const [savedPrompt, setSavedPrompt] = useState(null)
  const { attempts, available, archiveAttempt } = useAttemptArchive()
  const {
    prompt, task, draft, remaining, running, storageStatus,
    selectPrompt, selectTask, toggleTimer, updateDraft,
  } = useWritingSession()

  useEffect(() => {
    function updatePage() {
      setPage(currentPage())
      window.scrollTo(0, 0)
      main.current.focus({ preventScroll: true })
    }
    window.addEventListener('hashchange', updatePage)
    return () => window.removeEventListener('hashchange', updatePage)
  }, [])

  function openSave() {
    saveForm.current.reset()
    setSaveError(false)
    setSavedPrompt(null)
    saveDialog.current.showModal()
  }

  function saveResponse(event) {
    event.preventDefault()
    if (!draft.text.trim()) return
    const duration = task.minutes * 60_000
    const saved = archiveAttempt({
      promptId: prompt.id,
      text: draft.text,
      note: new FormData(event.currentTarget).get('note').trim(),
      elapsed: draft.timer ? duration - remainingTime(draft.timer, duration, Date.now()) : null,
    })
    if (saved) {
      saveDialog.current.close()
      setSavedPrompt(prompt.id)
    } else {
      setSaveError(true)
    }
  }

  return (
    <>
      <a className="skip-link" href="#workspace" onClick={(event) => {
        event.preventDefault()
        main.current.focus()
      }}>Skip to main content</a>
      <StudioHeader page={page} />
      <main ref={main} className="page" id="workspace" tabIndex={-1}>
        {page === 'practice' && (
          <>
            <div className="intro page-heading">
              <div>
                <p className="eyebrow">IELTS Academic Writing</p>
                <h1>Writing practice<span>.</span></h1>
                <p className="intro-description">Choose a prompt and practise at your own pace or with the timer.</p>
              </div>
              <PracticeTimer
                running={running}
                remaining={remaining}
                hasTimer={Boolean(draft.timer)}
                minutes={task.minutes}
                toggleTimer={toggleTimer}
                resetTimer={() => updateDraft({ timer: null })}
              />
            </div>

            <div className="workspace">
              <PromptPanel prompt={prompt} selectPrompt={selectPrompt} selectTask={selectTask} />
              <div className="editor-column">
                <WritingEditor
                  draft={draft}
                  prompt={prompt}
                  task={task}
                  storageStatus={storageStatus}
                  updateDraft={updateDraft}
                  openClear={() => clearDialog.current.showModal()}
                  openSave={openSave}
                />
                {savedPrompt === prompt.id && (
                  <p className="archive-notice" role="status">
                    <Check size={16} aria-hidden="true" /> Attempt saved. <a href="#/attempts">View attempts</a>
                  </p>
                )}
              </div>
            </div>
          </>
        )}
        {page === 'attempts' && <AttemptsPage attempts={attempts} available={available} />}
        {page === 'guide' && <GuidePage />}

        <footer className="site-footer">
          <span>Writing Studio · Independent IELTS practice</span>
          <a href={ieltsFormat} target="_blank" rel="noreferrer">Official test format ↗</a>
        </footer>
      </main>

      <dialog ref={clearDialog} aria-labelledby="clear-title" aria-describedby="clear-description">
        <h2 id="clear-title">Clear this draft?</h2>
        <p id="clear-description">This will remove the current response for “{prompt.title}”. Use Save attempt to keep a copy in your history.</p>
        <form method="dialog" className="dialog-actions">
          <button className="button button-outline" autoFocus>Cancel</button>
          <button className="button button-danger" onClick={() => updateDraft({ text: '' })}>Clear draft</button>
        </form>
      </dialog>

      <dialog ref={saveDialog} aria-labelledby="save-title" aria-describedby="save-description">
        <h2 id="save-title">Save attempt</h2>
        <p id="save-description">Keep a copy of your response to “{prompt.title}” in your history.</p>
        <form ref={saveForm} onSubmit={saveResponse}>
          <label className="select-label">
            Practice note (optional)
            <textarea className="note-input" name="note" rows="3" maxLength="1000" placeholder="What would you improve next time?" />
          </label>
          {saveError && <p className="save-error" role="alert">This browser could not save your attempt. You can still export your response.</p>}
          <div className="dialog-actions">
            <button className="button button-outline" type="button" onClick={() => saveDialog.current.close()}>Cancel</button>
            <button className="button button-primary" type="submit">Save attempt</button>
          </div>
        </form>
      </dialog>
    </>
  )
}
