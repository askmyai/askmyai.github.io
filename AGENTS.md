# Repository guidance

## Project

- This is a static GitHub Pages site built with vanilla HTML, CSS, and JavaScript.
- Keep it dependency-free; there is no build system, package manager, or backend.
- `index.html` is the page entry point. `styles.css` contains presentation styles, `app.js` contains quiz behavior, and `quiz-data.js` contains questions, feedback, recommendations, and scoring configuration.

## Quiz data

- Keep question content and scoring in `quiz-data.js`, not in presentation logic.
- Each question's `answers` and `wrong` arrays must have the same number of entries. `correct` is a zero-based index into `answers`.
- Every question `topic` must have a corresponding entry in `recommendations`.
- Optional question fields such as `feedbackAside`, `resource`, and `proofImage` render in the feedback panel. Keep asset paths relative to the site root.
- Keep scoring weights in `quiz-data.js` synchronized with the dimensions actually represented by active questions; weights should total 100%.
- Keep grade thresholds in `gradeThresholds` transparent and ensure every scored dimension has questions.
- When the question count or scoring dimensions change, update the manually rendered counts, progress defaults, and rubric copy in `index.html`, plus shared-report and scorecard rendering in `app.js`; runtime quiz progress is derived from the data.

## UI and accessibility

- Preserve responsive layouts, keyboard operation, visible focus states, and reduced-motion support.
- Use semantic HTML and accessible names/alt text for interactive controls and media.
- Keep external links explicit and secure (`target="_blank"` links should use `rel="noopener noreferrer"`).
- Avoid adding remote assets or analytics; quiz answers should remain local to the browser.

## Validation

- Check JavaScript syntax with `node --check app.js` and `node --check quiz-data.js`.
- Run `git diff --check`.
- For quiz changes, verify answer indices, question counts, topic recommendations, and the affected question/feedback flow in a browser.
