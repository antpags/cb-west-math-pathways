# CB West Mathematics Pathways — 2027–2028

A static, multi-page planning website for Central Bucks High School West mathematics course selection.

## Pages

- `index.html` — focused landing page
- `pathways.html` — animated Academic, Accelerated, and Honors/AP pathway diagrams
- `find-my-path.html` — five-step recommendation engine with source-grounded routes, eligibility checkpoints, optional courses, sharing, and direct builder integration
- `build-pathway.html` — drag-and-drop Build My Plan workspace with validation and sharing
- `courses.html` — searchable 29-course catalog and comparison drawer
- `planning.html` — graduation, placement, and counselor guidance plus district sources
- `advanced.html` — advanced-course directory
- `ap-calculus-ab.html`, `ap-calculus-bc.html`, `ap-statistics.html` — AP course scope from current College Board AP Central/CED guidance, with CB West placement requirements clearly separated
- `calculus-3.html` — district-defined Calculus III page
- `computer-science.html` — all six 9-week and AP computer science offerings

## Interaction and accessibility

The pathway builder supports:

- Mouse/touch-style drag and drop
- Keyboard-accessible grade selection and **Add** buttons
- Move earlier/later and previous/next grade buttons
- Course removal
- Per-course grade and teacher-recommendation controls
- Transition-by-transition prerequisite validation based on the supplied 2027–2028 district documents
- URL-based shareable plans

The primary planning sequence is **Explore Pathways → Find My Path → Build My Plan**.

The Find My Path engine requires a response at every step. Continue stays disabled until the active step is complete; Back preserves prior answers; and the final action appears only after the last required selection. The engine uses current placement, grade, recommendation status, goals, pace, and interests to select among documented entry routes. Preference inputs shape recommendations but never override a district prerequisite. Results can be shared by URL or opened directly in the builder.

The website also supports keyboard navigation, reduced motion, responsive layouts, and native HTML controls.

## Local preview

The pages may be opened directly in Microsoft Edge. For a production-like preview, run:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## GitHub Pages

The included `.github/workflows/pages.yml` deploys the repository root to GitHub Pages whenever `main` is updated. In repository settings, set **Pages → Source** to **GitHub Actions**.

## Vercel

The included `vercel.json` supports a zero-build static deployment. Import the repository into Vercel and leave the framework preset as **Other** with no build command. The output directory is the repository root.

## Source boundaries

- **Local CB West prerequisites, grade thresholds, credits, and placement** come from the supplied district Program of Studies and Secondary Course Prerequisite Reference Guide.
- **AP Calculus AB, AP Calculus BC, and AP Statistics definitions, frameworks, and exam-eligible content** come from official College Board AP Central pages and current Course and Exam Descriptions.
- AP Statistics reflects the College Board revisions effective in 2026–27. Calculus pages identify the 2026–27 clarifications and May 2027 exam-format changes while noting that calculus course content did not change.

This site remains a planning aid; final placement must be confirmed through the school course-selection process.
