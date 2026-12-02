# Regression Test Report

**Package:** CB West Mathematics Pathways - Complete Audit, PDF, and Visual Timeline Release  
**Test date:** December 2, 2026  
**Target:** Static GitHub/Vercel deployment; Microsoft Edge 158 / Chromium

## Release result

**PASS.** The final package passed the district-rule audit, scheduling-engine tests, interactive Microsoft Edge tests, PDF generation and render inspection, sharing/restoration checks, package-reference checks, keyboard-accessibility checks, and responsive overflow checks.

## Scheduling and source coverage

- All 29 mathematics-department courses in the supplied 2027-2028 Program of Studies
- Official course IDs, grade ranges, lengths, credits, and prerequisite thresholds
- Documented local-guide differences and advanced-course equivalencies
- 18 supported student starting profiles from Academic Math 8 through AP Calculus BC
- Mandatory Grade 9 Academic Algebra 1A in MP1-MP2 followed by Algebra 1B in MP3-MP4
- No-backtracking after completed or subsumed mathematics coursework
- Nine-week starts in MP1-MP4, 18-week starts in MP1 or MP3, and AP Calculus in MP2-MP4
- Same-year chronological prerequisite completion
- Sequential Semester 1 + Semester 2 double-ups in Grades 9, 10, 11, and 12
- AP Calculus pairing restrictions and the MP1 Computer Science + MP2-MP4 Calculus pattern
- Foundations of Algebra A/B placement boundary and SAT/ACT Math Prep's completed-prerequisite rule

## Credit coverage

- Four mathematics credits treated as a minimum, not a ceiling
- Plans at 4.0, 5.5, and 6.0+ mathematics-eligible credits
- Up to one Computer Science credit applied to the mathematics requirement
- Additional Computer Science credits retained in total scheduled credit but excluded from mathematics graduation progress
- SAT/ACT Math Prep retained as elective credit only
- Per-grade and plan-wide totals

## Planner interaction coverage

- Add buttons, direct Add API, drag/drop, exact MP3 drop targeting, and first-open-slot placement
- Collision rejection and invalid start rejection without silent fallback
- Expected-grade and recommendation/approval controls
- Verify Schedule success and instructional error paths
- Compact share links, clipboard/manual-copy fallback, new-link opening, exact restoration, refresh persistence, legacy v3 compatibility, malformed-data rejection, and bounded restore input
- Course Library expanded/collapsed geometry and Add-button reachability

## Downloadable planning PDF coverage

- Two-page letter-size PDF generated entirely in the static browser package
- Starting profile, Grade 9-12 courses, MP placement, credit summary, validation result, optional courses, source boundary, and embedded reopen-plan link
- Valid PDF structure, two pages, built-in fonts, metadata, and link annotation
- Text extraction and 160-DPI visual render inspection with no clipping, overlap, broken glyphs, or missing sections
- Included sample: `examples/SAMPLE-CB-West-Four-Year-Mathematics-Plan.pdf`

## Find My Path coverage

- All three Grade 8 entry profiles and their documented threshold branches
- Starting recommendation preserved on the first transition
- Connected four-year timeline with four grade nodes
- Expandable grade details, exact MP placement, prerequisite evidence, unlocked courses, and double-up opportunities
- Eligible option addition updates the timeline and builder payload
- Shared recommendation restoration and malformed-profile rejection
- Native Web Share is not invoked; compact clipboard/manual-copy sharing is used

## Browser, responsive, and accessibility coverage

- Microsoft Edge 158 headless interactive tests
- Viewport widths: 1440, 1024, 768, 390, and 320 CSS pixels
- All 12 page shells tested at every target width
- No page-level horizontal overflow
- Skip link, native buttons/inputs/selects/details, visible focus styles, labeled controls, dialogs, live regions, and reduced-motion rules
- No duplicate IDs or unnamed buttons in the tested planner state
- Mouse drag/drop and keyboard-accessible Add/edit/verify/download alternatives

## Deployment checks

- JavaScript syntax checks for all site scripts
- All local `href` and `src` references resolve inside the package
- No build step required
- `vercel.json` retained for zero-build Vercel deployment
- `.github/workflows/pages.yml` retained for GitHub Pages
- Root-relative static package structure preserved

## Included audit artifacts

- `COMPREHENSIVE_SCHEDULING_AUDIT.md`
- `COURSE_RULE_MATRIX.csv`
- `REGRESSION_TEST_REPORT.md`
- complete source and browser tests under `tests/`

## Boundary

The website remains an unofficial planning aid. Final placement, recommendations, transition-committee decisions, course availability, and course requests must be confirmed through the school process.
