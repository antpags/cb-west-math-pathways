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

The semester-aware block-schedule simulator supports:

- One chronological lane per grade divided into MP1, MP2, MP3, and MP4
- Visual 9-, 18-, and 27-week course durations: 9-week courses in any MP; 18-week courses only in Semester 1 or Semester 2; AP Calculus only in MP2–MP4
- Standard Pace, Accelerated Pace, and Explore All Possibilities views
- Mouse/touch-style drag and drop
- Keyboard-accessible grade selection and **Add** buttons
- Move earlier/later and previous/next grade buttons
- Course removal

- Flow-based course editors that expand the grade row and page, with complete Expected Grade, Recommendation, timing, and removal controls accessible by keyboard
- Per-course grade and teacher-recommendation controls
- Transition-by-transition prerequisite validation based on the supplied 2027–2028 district documents
- Chronological same-lane double-up validation, collision handling, AP Calculus pairing restrictions, and the MP1 CS → MP2–MP4 Calculus pattern
- URL-based shareable plans

The primary planning sequence is **Explore Pathways → Find My Path → Build My Plan**.

The Find My Path engine requires a response at every step. Continue stays disabled until the active step is complete; Back preserves prior answers; and the final action appears only after the last required selection. The engine uses current placement, grade, recommendation status, goals, pace, and interests to select among documented entry routes. Preference inputs shape recommendations but never override a district prerequisite. Results organize optional courses into Eligible Now, Eligible Later, and Possible Through Doubling, with earliest grade and prerequisite explanations. Results can be shared by URL or opened directly in the builder.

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


## Scheduling-assumption boundary

**Mandatory Academic Math 8 placement assumption:** A student entering Grade 9 from Academic Math 8 who does not satisfy the Accelerated Algebra 1 prerequisite must complete Academic Algebra 1A in Semester 1 followed by Academic Algebra 1B in Semester 2 of Grade 9. This rule cannot be bypassed by equivalency, optional-course recommendations, or manual planner actions.

Course prerequisites, grade thresholds, lengths, and credits come from the supplied district documents. The one-lane marking-period model, Semester 1/Semester 2 placement for 18-week courses, MP2–MP4 placement for AP Calculus, two-course-per-year limit, AP Calculus pairing exceptions, and MP1 CS-before-Calculus pattern are user-supplied local scheduling assumptions for this simulator unless separately confirmed by the district. Upward equivalency—such as Honors Geometry satisfying an Algebra 1 prerequisite, Honors Precalculus satisfying standard Precalculus, and AP Calculus AB satisfying Calculus I—is also a user-supplied local assumption. Equivalency is used only to unlock later prerequisites; the separate no-backtracking filter prevents earlier courses from returning as personalized options.
