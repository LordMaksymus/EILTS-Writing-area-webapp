import { BookOpen, ChartNoAxesColumn, ClipboardCheck, FilePenLine } from 'lucide-react'
import { ieltsWritingCriteria } from '../ieltsResources.js'

const templates = [
  {
    title: 'Task 1 · Charts and tables',
    steps: [
      ['Introduction', 'Identify what is measured, where and when.'],
      ['Overview', 'State the most important trend or difference in one or two sentences.'],
      ['Details', 'Group related figures into two paragraphs and compare the values that support your overview.'],
    ],
    example: 'Overall, [category] remained the largest, while [other category] showed the biggest change.',
  },
  {
    title: 'Task 1 · Processes',
    steps: [
      ['Introduction', 'Identify what the diagram shows.'],
      ['Overview', 'Describe where the process starts and ends. Mention major phases if they are visible.'],
      ['Details', 'Follow the order in the diagram. Explain how the material changes at each stage.'],
    ],
    example: 'The process begins with [input] and ends when [finished product] is [final step].',
  },
  {
    title: 'Task 2 · Opinion or discussion',
    steps: [
      ['Introduction', 'Set out the issue in your own words and state your position clearly.'],
      ['Body paragraphs', 'Develop one point per paragraph. For a discussion question, explain both views before weighing them.'],
      ['Conclusion', 'Summarise your judgment and connect it to the main reasons you developed.'],
    ],
    example: 'While [other view] has merit in [context], I favour [position] because [main reason].',
  },
  {
    title: 'Task 2 · Problems and solutions',
    steps: [
      ['Introduction', 'Identify the problem and the scope of your response.'],
      ['Body 1', 'Explain the causes or effects the question asks about, with a concrete example.'],
      ['Body 2 and conclusion', 'Match each solution to a problem and explain how it would work. End with your overall recommendation.'],
    ],
    example: 'One way to address [cause] is to [measure], which would [effect].',
  },
]

export default function GuidePage() {
  return (
    <>
      <div className="page-heading">
        <h1>Writing guide</h1>
        <p>Build an outline for your task, then use the checklist to review your response.</p>
      </div>
      <div className="guide-grid">
        {templates.map(({ title, steps, example }, index) => (
          <article className="card guide-card" key={title}>
            <h2>{index < 2 ? <ChartNoAxesColumn size={20} aria-hidden="true" /> : <FilePenLine size={20} aria-hidden="true" />}{title}</h2>
            <dl>{steps.map(([label, description]) => <div key={label}><dt>{label}</dt><dd>{description}</dd></div>)}</dl>
            <p className="template-example">{example}</p>
          </article>
        ))}
      </div>
      <section className="card guide-card review-card">
        <h2><ClipboardCheck size={20} aria-hidden="true" /> Review checklist</h2>
        <ul>
          <li>Check that you covered the main patterns in Task 1 or answered every part of the Task 2 question.</li>
          <li>Read the first sentence of each paragraph. Does the order of the ideas make sense?</li>
          <li>Check word choice, verb agreement, tense and punctuation.</li>
          <li>Write at least 150 words for Task 1 and 250 words for Task 2. Leave time to proofread.</li>
        </ul>
        <a className="resource-link" href={ieltsWritingCriteria} target="_blank" rel="noreferrer"><BookOpen size={16} aria-hidden="true" /> Official IELTS assessment criteria ↗</a>
      </section>
    </>
  )
}
