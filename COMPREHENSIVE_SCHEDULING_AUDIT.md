# Comprehensive Scheduling Audit

**Product:** CB West Mathematics Pathways  
**Academic year:** 2027-2028  
**Audit date:** December 2, 2026  
**Primary sources:** District Program of Studies, pages 23-28 of the printed mathematics section (PDF pages 27-32), and the Secondary Course Prerequisite Reference Guide, slides 1-3 and 6-7.

## Result

**PASS after correction.** The planner now models all 29 mathematics-department offerings in the supplied Program of Studies, all supported student starting profiles, all documented prerequisite thresholds, the established local equivalencies and scheduling assumptions, four marking periods in every grade, sequential double-ups, AP Calculus timing/pairing, credit totals above four, the one-credit Computer Science contribution limit, and SAT/ACT Math Prep as elective credit only.

## Defects corrected during this audit

1. **Computer Science credit was excluded entirely from mathematics graduation progress.** District documents allow up to one Computer Science credit to fill the mathematics requirement. The planner now applies up to 1.0 CS credit, caps any additional CS credit, and reports total scheduled credit separately.
2. **Three district courses were absent from the scheduling engine.** Foundations of Algebra A, Foundations of Algebra B, and SAT/ACT Test Preparation - Math are now represented with correct lengths, grades, prerequisites, approval boundary, and credit treatment.
3. **Recommendation-based entry profiles could be hidden or restored as invalid.** A documented recommendation/placement approval attached to the starting profile now follows the immediate first transition. Later transitions still require their own documented recommendation.
4. **Find My Path did not carry the starting recommendation into the first generated course.** Generated builder plans now preserve that evidence on the first transition.
5. **Starting-profile coverage was too narrow.** Build My Plan now supports middle-school entry and realistic high-school continuation points through AP Calculus BC.
6. **Credit reporting was ambiguous above the minimum.** The interface now distinguishes mathematics-graduation credit, total scheduled credit, CS credit applied, and elective-only credit.

## Verified official rules

- Academic Algebra 1A: Academic Math 8 with D- or Math Transition Committee approval.
- Academic Algebra 1B: Academic Algebra 1A with D- or committee approval.
- Academic Geometry and Academic Algebra 2: D- in the preceding academic course or the listed recommendation route.
- Accelerated Geometry: C- in Accelerated Algebra 1, or A- in Academic Algebra 1B plus recommendation.
- Honors Geometry: A- in Accelerated Algebra 1 or recommendation.
- Accelerated Algebra 2: C- in Accelerated Geometry or recommendation.
- Honors Algebra 2: B- in Advanced/Honors Geometry, or A- in Accelerated Geometry plus recommendation.
- Algebra 3/Trig: C- in Accelerated Algebra 2 or recommendation.
- Standard and Honors Precalculus, Statistics and Data Analysis, Calculus 1/2/3, AP Calculus AB/BC, and AP Statistics thresholds match the supplied documents.
- Computer Science and Cybersecurity prerequisites match the supplied documents, including the compound AP Computer Science A route.
- SAT/ACT Math Prep requires completed Geometry and Algebra 2, cannot use concurrent prerequisites, and is elective credit only.

## Verified local rules and boundaries

- Academic Math 8 students who do not meet the documented Accelerated Algebra 1 entry complete Academic Algebra 1A in Grade 9 MP1-MP2, then Academic Algebra 1B in MP3-MP4.
- One chronological marking-period lane is used per grade.
- Nine-week courses may occupy any single MP; 18-week courses occupy MP1-MP2 or MP3-MP4; AP Calculus AB/BC occupy MP2-MP4.
- A valid MP1 Computer Science course may precede AP Calculus in MP2-MP4.
- AP Calculus may pair only with Computer Science or AP Statistics under the established local assumption, while collision rules still prevent overlapping use of the single lane.
- Stronger completed courses may satisfy lower prerequisites through the established upward-equivalency map; equivalency never reintroduces earlier courses.
- Four mathematics credits is a minimum, not a ceiling.

## Source reconciliation decisions

- The Program of Studies uses **2915** for Accelerated Algebra 1 while the prerequisite guide references **2812**. The site uses 2915 and documents the alias.
- The prerequisite materials vary between **2800/2801** for Advanced Geometry. The student-facing starting profile uses 2800, matching the supplied middle-school chart.
- The Program of Studies lists broad grade ranges for Accelerated Algebra 1 and Honors Geometry, while the prerequisite guide and descriptions identify ninth-grade placement. The planner retains the established ninth-grade-only local restriction for these two entries.
- AP Computer Science Principles officially lists Accelerated Algebra 2 or recommendation; the local prerequisite guide also recognizes Honors Algebra 2. The planner labels the Honors route as a local-guide equivalency.
- Applied Mathematics follows the official Academic Algebra 2 or recommendation rule. The guide's broader transition discussion is treated as counselor guidance, not an automatic bypass.

## Regression coverage

Automated source and browser checks cover:

- 29-course inventory, grade ranges, durations, credits, and course IDs
- 18 supported starting profiles and no-backtracking behavior
- mandatory Grade 9 Algebra 1A then 1B placement
- sequential Semester 1 + Semester 2 double-ups in Grades 9, 10, 11, and 12
- every legal 9-, 18-, and 27-week start pattern
- same-year chronological prerequisites
- advanced-course equivalencies and recommendation routes
- AP Calculus MP2-MP4 and MP1 Computer Science pairing
- collisions, invalid starts, invalid grades, and nonconcurrent prerequisites
- plans above 4.0 credits, the CS credit cap, and elective-only credit
- Add, drag/drop, exact MP3 targeting, verification, compact sharing, restoration, and persistence
- keyboard controls, responsive widths, and page-level overflow
- static-package references, JavaScript syntax, GitHub Pages, and Vercel configuration

## Planning boundary

This is an unofficial planning aid. It does not replace teacher recommendations, Math Transition Committee decisions, counselor review, course availability, or the district course-selection process.
