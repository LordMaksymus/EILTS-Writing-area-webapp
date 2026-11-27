import { ArrowLeft, ArrowRight, ChartNoAxesColumn, ExternalLink, FileText, Lightbulb, Workflow } from 'lucide-react'
import { prompts, tasks } from '../prompts.js'

function PromptChart({ chart }) {
  const maxValue = Math.max(...chart.rows.flatMap(([, ...values]) => values))
  const scale = Math.max(10, Math.ceil(maxValue / 10) * 10)

  return (
    <figure className="prompt-chart">
      <figcaption>{chart.caption}</figcaption>
      <div className="chart-legend">
        {chart.series.map((label, index) => (
          <span key={label}><i className={`chart-key chart-series-${index}`} />{label}</span>
        ))}
      </div>
      <ul className="chart-rows">
        {chart.rows.map(([label, ...values]) => (
          <li className="chart-row" key={label}>
            <span>{label}</span>
            <div className="chart-bars">
              {values.map((value, index) => (
                <div className="chart-bar-row" key={chart.series[index]}>
                  <span className={`chart-bar chart-series-${index}`} style={{ width: `${(value / scale) * 100}%` }} aria-hidden="true" />
                  <span><span className="sr-only">{chart.series[index]}: </span>{value}</span>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </figure>
  )
}

export default function PromptPanel({ prompt, selectPrompt, selectTask }) {
  const currentPrompts = prompts.filter((item) => item.task === prompt.task)
  const index = currentPrompts.indexOf(prompt)
  const PromptIcon = prompt.chart ? ChartNoAxesColumn : prompt.steps ? Workflow : FileText

  return (
    <aside className="prompt-column" aria-label="Practice prompts">
      <div className="task-picker" role="group" aria-label="Writing task">
        {Object.entries(tasks).map(([number, task]) => (
          <button className="task-option" key={number} type="button" aria-pressed={Number(number) === prompt.task} onClick={() => selectTask(Number(number))}>
            <span>Task {number}</span>
            <small>{task.name}</small>
          </button>
        ))}
      </div>
      <section className="card prompt-card" aria-labelledby="prompt-heading">
        <div className="card-heading prompt-card-heading">
          <h2 id="prompt-heading"><PromptIcon size={18} aria-hidden="true" /> Practice prompt</h2>
          <span>{index + 1} of {currentPrompts.length}</span>
        </div>
        <div className="prompt-content">
          <label className="select-label">
            Choose a prompt
            <select className="field-select" value={prompt.id} onChange={(event) => selectPrompt(currentPrompts.find(({ id }) => id === event.target.value))}>
              {currentPrompts.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
            </select>
          </label>
          <div className="prompt-details" aria-live="polite">
            <span className="prompt-type">{prompt.type}</span>
            <h3>{prompt.title}</h3>
            <p>{prompt.question}</p>
            {prompt.chart && <PromptChart chart={prompt.chart} />}
            {prompt.steps && <ol className="process-steps">{prompt.steps.map((step) => <li key={step}>{step}</li>)}</ol>}
            <p className="prompt-instruction">{prompt.instruction}</p>
            {prompt.source && (
              <a className="resource-link" href={prompt.source.url} target="_blank" rel="noreferrer">
                Adapted from {prompt.source.label} <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
        <div className="prompt-navigation">
          <button className="button button-outline icon-button" type="button" aria-label="Previous prompt" disabled={index === 0} onClick={() => selectPrompt(currentPrompts[index - 1])}>
            <ArrowLeft size={17} aria-hidden="true" />
          </button>
          <button className="button button-outline" type="button" disabled={index + 1 === currentPrompts.length} onClick={() => selectPrompt(currentPrompts[index + 1])}>
            Next prompt <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </section>
      <div className="tip">
        <Lightbulb size={18} aria-hidden="true" />
        <div><h2>Writing tip</h2><p>{prompt.tip}</p></div>
      </div>
    </aside>
  )
}
