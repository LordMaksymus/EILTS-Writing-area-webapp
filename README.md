# Writing Studio

**Version 1.0 beta** · Non-commercial portfolio project

Writing Studio is a browser-based practice workspace for IELTS Academic Writing. It builds on my original IELTS writing editor with a prompt library, a countdown, and a local archive for reviewing completed practice.

![Writing Studio with a Task 1 chart, practice timer, and draft editor](docs/writing-studio.png)

## Features

- **Academic Task 1.** Practise describing bars and processes with a 150-word goal and a 20-minute timer.
- **Academic Task 2.** Practise discussion, opinion, problem–solution and advantages–disadvantages essays with a 250-word goal and a 40-minute timer.
- **Prompt library.** Choose from nine tasks, including four adaptations of official IELTS samples. Each adaptation links directly to its source page.
- **Drafts and attempts.** Each prompt has an autosaved draft. Use **Save attempt** to keep a dated copy of your response with an optional practice note. View, filter, and export saved responses from **Attempts**.
- **Writing guide.** Use paragraph outlines, example sentence starters and a proofreading checklist.
- **Practice timer.** Start, pause, resume, or reset the countdown. Switching prompts pauses the previous timer. You can continue writing when time expires.

Writing Studio is an independent practice tool. Sample questions and charts credited to IELTS are adapted from the [official Academic Writing sample tasks](https://ielts.org/cdn/Sample-tests/ielts-academic-writing-sample-tasks-2023.pdf). See the [official format](https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-writing) and [assessment criteria](https://ielts.org/take-a-test/preparation-resources/writing-test-resources).

## Run locally

Use Node.js 20.19+ on the 20.x line or Node.js 22.12+.

```sh
git clone https://github.com/LordMaksymus/EILTS-Writing-area-webapp.git
cd EILTS-Writing-area-webapp
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The `npm start` command also starts the development server.

## Build and preview

```sh
npm run build
npm run preview
```

Vite writes the production build to `dist/`. The build can be served by a static web host, including from a subdirectory.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/App.jsx` | Workspace layout and dialogs |
| `src/components/` | Prompt panel, writing editor, timer, and header |
| `src/pages/` | Saved attempts and writing guide |
| `src/prompts.js` | Practice prompts, chart data, and task settings |
| `src/session.js` | Session loading, countdown calculations, word count, and export |
| `src/useWritingSession.js` | Draft, prompt, and timer state |
| `src/attempts.js` | Local attempt archive |
| `src/styles.css` | Responsive layout and visual styles |

Built with React, Vite, and CSS. Icons come from Lucide. The dark navy and teal palette and the Space Grotesk / Inter type pairing are shared with [Lord Of The Weathers](https://github.com/LordMaksymus/LordOfTheWeathers). Both fonts are bundled locally through Fontsource.

## Draft storage

Drafts, timers, saved attempts and practice notes are stored in the browser's local storage for the current site. Each saved attempt is a snapshot, so later edits to the draft do not change it. The workspace uses no account, server-side storage, or external requests for the writing workflow. Use **Export** to keep a copy or move a response to another device.

If the original editor was used in the same browser profile at `http://localhost:3000`, Writing Studio loads its `written_text` draft into the first Task 2 prompt on first use. Drafts are tied to the site's origin, including its port.

## License

Copyright © 2026 LordMaksymus. All rights reserved. See [LICENSE](LICENSE) for the terms covering the project's original code and materials. Third-party components and IELTS source material remain subject to their respective terms.
