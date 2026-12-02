# CB West Mathematics Pathways — 2027–2028

A static, multi-page planning website for Central Bucks High School West mathematics course selection. The complete site uses a unified pathways-style dark editorial system with near-black page backgrounds, coal surfaces, restrained gold accents, and accessible dark controls.

## Pages

- `index.html` — focused landing page
- `pathways.html` — animated Academic, Accelerated, and Honors/AP pathway diagrams
- `find-my-path.html` — five-step guided planner with prerequisite-based routes, eligibility checkpoints, optional courses, sharing, and direct builder integration
- `build-pathway.html` — drag-and-drop Build My Plan workspace with validation and sharing
- `courses.html` — searchable 29-course catalog and comparison drawer
- `planning.html` — graduation, placement, and counselor guidance plus district sources
- `advanced.html` — advanced-course directory
- `ap-calculus-ab.html`, `ap-calculus-bc.html`, `ap-statistics.html` — AP course scope from current College Board AP Central/CED guidance, with CB West placement requirements clearly separated
- `calculus-3.html` — district-defined Calculus III page
- `computer-science.html` — all six 9-week and AP computer science offerings

## Interaction and accessibility

### MP3 drag-and-drop regression repair

Build My Plan now resolves a drag from the pointer's actual grade and marking-period cell, including when the course card or grid surface is the event target. The requested MP is normalized once and carried unchanged through the pathway-impact preview, confirmation, placement, collision check, and validation. A drop in MP3 therefore proposes and places a 9-week course in MP3 or an 18-week course in MP3–MP4; it no longer falls back to MP1. Invalid targets remain invalid rather than being silently auto-placed.

The semester-aware block-schedule simulator supports:

- One chronological lane per grade divided into MP1, MP2, MP3, and MP4
- Visual 9-, 18-, and 27-week course durations: 9-week courses in any MP; 18-week courses only in Semester 1 or Semester 2; AP Calculus only in MP2–MP4
- Standard Pace, Accelerated Pace, and Explore All Possibilities views
- Mouse/touch-style drag and drop
- Keyboard-accessible grade selection and **Add** buttons
- Move-earlier and move-later controls within each grade
- Course removal

- Flow-based course editors that expand the grade row and page, with complete Expected Grade, Recommendation, timing, and removal controls accessible by keyboard
- Per-course grade and teacher-recommendation controls
- Transition-by-transition prerequisite validation based on the supplied 2027–2028 district documents
- Chronological same-lane double-up validation, collision handling, AP Calculus pairing restrictions, the MP1 CS → MP2–MP4 Calculus pattern, and valid four-marking-period utilization in every grade
- Compact, URL-based shareable plans with legacy v3 restoration compatibility and clipboard fallback

The primary planning sequence is **Explore Pathways → Find My Path → Build My Plan**.

The Find My Path guided planner requires a response at every step. Continue stays disabled until the active step is complete; Back preserves prior answers; and the final action appears only after the last required selection. Current placement, grade, recommendation status, goals, pace, and interests shape the route, but preferences never override a district prerequisite. Results use a clear hierarchy: Recommended Sequence, Other Courses You’re Eligible For, Options That Require Doubling, Why These Courses Are Available, and Open in Builder. “Why is this available?” disclosures explain prerequisite and equivalency reasoning. Results can be shared by URL or opened directly in the builder.

Build My Plan organizes the Course Library into Recommended Next, Eligible, Eligible Through Doubling, and a collapsed Not Yet Eligible section. Validation guidance names the affected course, missing prerequisite or timing rule, and a practical correction. A pathway-impact review appears before additions, and an MP1 Opportunity highlights eligible 9-week Computer Science options when AP Calculus occupies MP2–MP4. Mathematics progress applies up to one Computer Science credit toward the 4.0-credit graduation minimum, distinguishes total scheduled credit from mathematics-eligible credit, and continues accurately above the four-credit minimum.

**Download PDF** creates a polished two-page four-year plan with the starting profile, Grade 9-12 courses, exact MP placement, credits, validation status, optional courses, and a clickable link that reopens the shared builder plan. A rendered sample is included under `examples/`.

Find My Path now presents a connected interactive Grade 9-12 timeline. Each expandable grade displays course timing, prerequisite evidence, newly unlocked options, and sequential double-up opportunities. Adding an eligible option updates both the timeline and the builder link.

The website supports keyboard navigation, visible focus, polite live regions, native controls, responsive layouts, and reduced motion. Purposeful 150–250 ms transitions reinforce state changes without adding decorative animation.

## Local preview

The pages may be opened directly in Microsoft Edge. For a production-like preview, run:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Regression tests

With Node.js 24+ and Microsoft Edge installed, run:

```bash
node --test tests/comprehensive-scheduling-audit.test.cjs tests/simulator-regression.test.cjs tests/package-smoke.test.cjs tests/pdf-generation.test.cjs
node tests/browser-drag-drop-regression.mjs
node tests/browser-comprehensive-regression.mjs
```

The browser tests exercise exact MP3 drops, Add and verification flows, 9-/18-/27-week timing, all-grade sequential double-ups, AP Calculus restrictions, compact sharing/restoration, in-browser PDF generation, Find My Path timeline updates, keyboard-accessible controls, and every page at responsive widths from 1440 to 320 pixels.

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

Course prerequisites, grade thresholds, lengths, and credits come from the supplied district documents. The one-lane marking-period model, Semester 1/Semester 2 placement for 18-week courses, MP2–MP4 placement for AP Calculus, AP Calculus pairing exceptions, and MP1 CS-before-Calculus pattern are user-supplied local scheduling assumptions for this simulator unless separately confirmed by the district. Upward equivalency—such as Honors Geometry satisfying an Algebra 1 prerequisite, Honors Precalculus satisfying standard Precalculus, and AP Calculus AB satisfying Calculus I—is also a user-supplied local assumption. Four mathematics credits is a graduation minimum, not a ceiling; valid plans may exceed four credits. Build My Plan treats the selected completed starting course as the minimum attained sequence level: earlier or equivalent-subsumed mathematics courses are hidden from the Course Library, blocked from Add/drag actions, and rejected during verification or shared-plan restoration. Equivalency is used only to unlock later prerequisites; the separate no-backtracking filter prevents earlier courses from returning as personalized options.
