document.documentElement.classList.add("js");

const plans = {
  academic8: {
    title: "From Academic Math 8",
    badge: "Required paired Grade 9 sequence",
    years: [
      { grade: "Grade 9", course: "Academic Algebra 1A → Academic Algebra 1B", detail: "Required paired sequence: Algebra 1A in Semester 1, followed by Algebra 1B in Semester 2.", option: "Algebra 1B includes the Algebra 1 Keystone Exam." },
      { grade: "Grade 10", course: "Academic Geometry", detail: "Follows completion of Academic Algebra 1B.", option: "Accelerated Geometry may be considered only when its separate prerequisite is met." },
      { grade: "Grade 11", course: "Academic Algebra 2", detail: "Follows Academic Geometry with the documented grade or recommendation.", option: "Completes the core Algebra–Geometry–Algebra sequence." },
      { grade: "Grade 12", course: "Applied Mathematics or Statistics and Data Analysis", detail: "Applied Mathematics follows Academic Algebra 2 or recommendation. Statistics and Data Analysis is an alternative when its Accelerated Algebra 2 prerequisite has been met.", option: "Choose the eligible option that best fits the student’s goals." }
    ],
    note: "The paired Grade 9 Algebra 1A → Algebra 1B requirement is a local placement assumption for students entering from Academic Math 8 who do not meet the Accelerated Algebra 1 prerequisite."
  },
  alg1: {
    title: "From Accelerated Algebra 1",
    badge: "Accelerated or honors geometry entry",
    years: [
      { grade: "Grade 9", course: "Accelerated Geometry", detail: "Requires Accelerated Algebra 1 with C- (70%+).", option: "With A- (90%+) or recommendation: Honors Geometry may be considered." },
      { grade: "Grade 10", course: "Accelerated Algebra 2", detail: "Requires Accelerated Geometry with C- (70%+) or teacher recommendation.", option: "An honors move requires A- plus recommendation." },
      { grade: "Grade 11", course: "Algebra 3/Trig or Precalculus/Trig", detail: "Algebra 3/Trig requires C- in Accelerated Algebra 2; Precalculus requires B-.", option: "Honors Precalculus requires A- plus recommendation." },
      { grade: "Grade 12", course: "Calculus 1 or Statistics and Data Analysis", detail: "Calculus 1 follows eligible Precalculus; Statistics and Data Analysis follows Accelerated Algebra 2 with C-.", option: "AP Calculus AB or AP Statistics may fit if their higher prerequisites are met." }
    ],
    note: "This route has meaningful choice after Algebra 2. The right senior course depends on whether the student wants calculus preparation, applied statistics, or another advanced elective."
  },
  geometry: {
    title: "From Advanced Geometry",
    badge: "Honors / AP pathway",
    years: [
      { grade: "Grade 9", course: "Honors Algebra 2", detail: "Requires Advanced Geometry with B- (80%+) or teacher recommendation.", option: "Honors courses move faster and receive a 0.25 weight." },
      { grade: "Grade 10", course: "Honors Precalculus/Trig", detail: "Requires Honors Algebra 2 with B- (80%+) or teacher recommendation.", option: "Designed to prepare students for AP Calculus pace and rigor." },
      { grade: "Grade 11", course: "AP Calculus AB", detail: "Requires Honors Precalculus/Trig with B (83%+) or standard Precalculus with A- plus recommendation.", option: "AP courses receive a 1.0 weight and prepare for the May exam." },
      { grade: "Grade 12", course: "AP Calculus BC", detail: "Requires AP Calculus AB with B (83%+) or teacher recommendation.", option: "Calculus 3 becomes available after AP Calculus BC with B-." }
    ],
    note: "AP Statistics and eligible computer science courses can be added when prerequisites and schedule space allow. This example assumes the student continues to meet every grade threshold."
  }
};

const courses = [
  {
    n: "2915", title: "Accelerated Algebra 1", categories: ["core"], grades: "9-12", length: "18 weeks", credit: "1 math credit",
    summary: "A faster Algebra 1 course covering equations, inequalities, exponents, polynomials, functions, radicals, rational expressions, and data analysis. Includes the Algebra 1 Keystone Exam.",
    prereq: "Academic Math 8 with A- (90%+) and teacher recommendation.",
    note: "The prerequisite guide labels this ninth-grade course 2812; the Program of Studies uses 2915."
  },
  {
    n: "2540", title: "Academic Algebra 1A", categories: ["core"], grades: "9-12", length: "18 weeks", credit: "1 math credit",
    summary: "The first half of an in-depth Algebra 1 sequence: integers, rational numbers, expressions, linear equations, graphing, and exponents.",
    prereq: "Academic Math 8 with D- (60%+) or approval of the Math Transition Committee."
  },
  {
    n: "2640", title: "Academic Algebra 1B", categories: ["core"], grades: "9-12", length: "18 weeks", credit: "1 math credit",
    summary: "Completes the two-course Algebra 1 sequence with inequalities, systems, exponents, polynomials, factoring, probability, and quadratic functions. Includes the Algebra 1 Keystone Exam.",
    prereq: "Academic Algebra 1A with D- (60%+) or approval of the Math Transition Committee."
  },
  {
    n: "2661", title: "Foundations of Algebra A", categories: ["support"], grades: "9-12", length: "18 weeks", credit: "1 math credit",
    summary: "Builds number sense, mathematical vocabulary, and arithmetic foundations including fractions, decimals, integers, equations, ratios, proportions, and percent.",
    prereq: "For students enrolled in English Language Development, with Math Transition Committee approval; contact the counselor."
  },
  {
    n: "2662", title: "Foundations of Algebra B", categories: ["support"], grades: "9-12", length: "18 weeks", credit: "1 math credit",
    summary: "Extends Foundations A with rational and irrational numbers, linear equations, functions, equations in two variables, geometry, and applications.",
    prereq: "Foundations of Algebra A with D- (60%+)."
  },
  {
    n: "2645", title: "Academic Geometry", categories: ["core"], grades: "9-12", length: "18 weeks", credit: "1 math credit",
    summary: "A comprehensive study of plane geometry with congruence, similarity, parallelism, perpendicularity, introductory trigonometry, circles, area, and volume.",
    prereq: "Academic Algebra 1B with D- (60%+) or teacher recommendation."
  },
  {
    n: "2122", title: "Accelerated Geometry", categories: ["core"], grades: "9-12", length: "18 weeks", credit: "1 math credit",
    summary: "A faster geometry course emphasizing mathematical communication, logical arguments, triangles, polygons, circles, right-triangle trigonometry, area, and volume.",
    prereq: "Accelerated Algebra 1 with C- (70%+), or Academic Algebra 1B with A- (90%+) and teacher recommendation."
  },
  {
    n: "2415", title: "Honors Geometry", categories: ["advanced", "core"], grades: "9-12", length: "18 weeks", credit: "1 weighted math credit",
    summary: "A rigorous geometry course for advanced ninth-grade students, including proofs, parallel lines and planes, congruence, similarity, trigonometry, circles, volume, and coordinate geometry.",
    prereq: "Accelerated Algebra 1 with A- (90%+) or teacher recommendation."
  },
  {
    n: "2141", title: "Academic Algebra 2", categories: ["core"], grades: "9-12", length: "18 weeks", credit: "1 math credit",
    summary: "Reviews algebra and develops polynomials, factoring, exponents, radicals, rational expressions, linear and quadratic functions, probability, and statistics.",
    prereq: "Academic Geometry with D- (60%+) or teacher recommendation."
  },
  {
    n: "2541", title: "Applied Mathematics", categories: ["core", "support"], grades: "9-12", length: "18 weeks", credit: "1 math credit",
    summary: "Applies algebra and geometry to real-life situations such as design, stock tracking, financial decisions, and planning for the future.",
    prereq: "Academic Algebra 2 or teacher recommendation.",
    note: "The prerequisite guide describes this as a traditional post-Algebra 2 option and recommends it for many 12th graders."
  },
  {
    n: "2520", title: "Accelerated Algebra 2", categories: ["core"], grades: "9-12", length: "18 weeks", credit: "1 math credit",
    summary: "A faster Algebra 2 course with expressions, equations, polynomial and parent functions, inverses, graph analysis, and data analysis.",
    prereq: "Accelerated Geometry with C- (70%+) or teacher recommendation. An Academic Algebra 2 student may move to this course with A- and teacher recommendation."
  },
  {
    n: "2530", title: "Honors Algebra 2", categories: ["advanced", "core"], grades: "9-12", length: "18 weeks", credit: "1 weighted math credit",
    summary: "A rigorous Algebra 2 course that moves faster and prepares students for future AP mathematics through advanced functions, data analysis, and trigonometry.",
    prereq: "Advanced Geometry with B- (80%+); Honors Geometry with B- (80%+); or Accelerated Geometry with A- (90%+) and teacher recommendation."
  },
  {
    n: "2221", title: "Algebra 3/Trig", categories: ["core"], grades: "9-12", length: "18 weeks", credit: "1 math credit",
    summary: "Extends Algebra 2 with advanced equations and functions plus right-triangle and unit-circle trigonometry, laws of sines and cosines, and exact trig values.",
    prereq: "Accelerated Algebra 2 with C- (70%+) or teacher recommendation."
  },
  {
    n: "2110", title: "Precalculus/Trig", categories: ["core", "data"], grades: "9-12", length: "18 weeks", credit: "1 math credit",
    summary: "Prepares students for calculus through polynomial, exponential, logarithmic, conic, and trigonometric functions.",
    prereq: "Accelerated Algebra 2 with B- (80%+); Honors Algebra 2 with C- (70%+); or Algebra 3/Trig with B- (80%+), with teacher recommendation as listed."
  },
  {
    n: "2111", title: "Honors Precalculus/Trig", categories: ["advanced", "data"], grades: "9-12", length: "18 weeks", credit: "1 weighted math credit",
    summary: "A faster, deeper precalculus course designed to prepare students for AP Calculus, including advanced functions, matrices, conics, and polar and parametric equations.",
    prereq: "Honors Algebra 2 with B- (80%+) or teacher recommendation; or Accelerated Algebra 2 with A- (90%+) and teacher recommendation."
  },
  {
    n: "2625", title: "Statistics and Data Analysis", categories: ["data"], grades: "9-12", length: "18 weeks", credit: "1 math credit",
    summary: "A dual-enrollment-eligible introduction to descriptive and inferential statistics, regression, probability, distributions, confidence intervals, and significance testing.",
    prereq: "Accelerated Algebra 2 with C- (70%+).",
    note: "Dual enrollment eligible through Delaware Valley University; a graphing calculator with statistical menus is needed."
  },
  {
    n: "2101", title: "Calculus 1", categories: ["data"], grades: "11-12", length: "18 weeks", credit: "1 math credit",
    summary: "A dual-enrollment-eligible study of limits, derivatives, applications, and introductory integration, paralleling a first-semester college calculus course.",
    prereq: "Honors Precalculus/Trig with C- (70%+) or Precalculus/Trig with B- (80%+).",
    note: "Not AP-weighted; dual enrollment eligible through Delaware Valley University."
  },
  {
    n: "2103", title: "Calculus 2", categories: ["data"], grades: "11-12", length: "18 weeks", credit: "1 math credit",
    summary: "Continues Calculus 1 with integration techniques, limits, improper integrals, numerical approximations, infinite series, and polar coordinates.",
    prereq: "Calculus 1 with C- (70%+) or teacher recommendation.",
    note: "Not AP-weighted."
  },
  {
    n: "2102", title: "AP Calculus AB", categories: ["advanced", "data"], grades: "10-12", length: "27 weeks", credit: "1.5 weighted math credits",
    summary: "A complete, fast-paced study of differential and integral calculus designed for the AP Calculus AB examination.",
    prereq: "Honors Precalculus/Trig with B (83%+), or Precalculus/Trig with A- (90%+) and teacher recommendation."
  },
  {
    n: "2200", title: "AP Calculus BC", categories: ["advanced", "data"], grades: "11-12", length: "27 weeks", credit: "1.5 weighted math credits",
    summary: "Reviews and extends introductory calculus topics in differentiation and integration and prepares students for the AP Calculus BC examination.",
    prereq: "AP Calculus AB with B (83%+) or teacher recommendation."
  },
  {
    n: "2105", title: "Calculus 3", categories: ["advanced", "data"], grades: "12", length: "18 weeks", credit: "1 weighted math credit",
    summary: "Multivariable and vector calculus, including three-dimensional space, partial derivatives, multiple integrals, coordinate systems, vector theorems, and differential equations.",
    prereq: "AP Calculus BC with B- (80%+) or teacher recommendation.",
    note: "AP-weighted even though the course title is Calculus 3 rather than an AP course."
  },
  {
    n: "2601", title: "AP Statistics", categories: ["advanced", "data"], grades: "9-12", length: "18 weeks", credit: "1 weighted math credit",
    summary: "Explores data, study design, probability and simulation, and statistical inference using the College Board AP Statistics framework.",
    prereq: "Precalculus/Trig with B (83%+) or teacher recommendation, or Honors Precalculus/Trig with B- (80%+) or teacher recommendation."
  },
  {
    n: "2003", title: "Code and Create", categories: ["cs"], grades: "9-12", length: "9 weeks", credit: "0.5 math or elective credit",
    summary: "An accessible introduction to block-based, object-oriented programming through animations, interactive games, and simulations.",
    prereq: "None."
  },
  {
    n: "2004", title: "Introduction to Java", categories: ["cs"], grades: "9-12", length: "9 weeks", credit: "0.5 math or elective credit",
    summary: "Introduces Java syntax, program design, the software-development life cycle, ethics, control statements, strings, and object-oriented programming.",
    prereq: "Completion of Academic Algebra 1B or Accelerated Algebra 1."
  },
  {
    n: "2000", title: "Introduction to Python", categories: ["cs"], grades: "9-12", length: "9 weeks", credit: "0.5 math or elective credit",
    summary: "Develops programming, logic, and problem-solving through Python programs using functions, strings, data structures, file input/output, and objects as time permits.",
    prereq: "Completion of Academic Algebra 1B or Accelerated Algebra 1."
  },
  {
    n: "2007", title: "AP Computer Science Principles", categories: ["advanced", "cs"], grades: "9-12", length: "18 weeks", credit: "1 math or elective credit",
    summary: "A broad AP course in computational thinking, creative problem-solving, and the ways computing changes the world.",
    prereq: "Accelerated Algebra 2 with B- (80%+) or teacher recommendation."
  },
  {
    n: "2005", title: "AP Computer Science A", categories: ["advanced", "cs"], grades: "10-12", length: "18 weeks", credit: "1 math or elective credit",
    summary: "A college-level Java course focused on object-oriented programming, algorithms, classes and methods, and one- and two-dimensional arrays.",
    prereq: "Introduction to Java with A- (90%+), OR AP Computer Science Principles with B (83%+) AND Precalculus/Trig with B- (80%+), OR teacher recommendation."
  },
  {
    n: "2009", title: "AP Cybersecurity", categories: ["advanced", "cs"], grades: "10-12", length: "18 weeks", credit: "1 math or elective credit",
    summary: "Hands-on study of network security, cryptography, risk, vulnerabilities, ethical hacking, and the technical and human sides of cybersecurity.",
    prereq: "Advanced Geometry with C- (70%+), or Accelerated Geometry with B- (80%+) or teacher recommendation."
  },
  {
    n: "2623", title: "SAT/ACT Test Preparation - Math", categories: ["support"], grades: "10-12", length: "9 weeks", credit: "0.5 elective credit only",
    summary: "Reviews previously learned mathematics and test-taking strategies for the SAT and ACT math sections.",
    prereq: "Completed Algebra 2 and Geometry; prerequisites may not be taken concurrently.",
    note: "This course does not count for mathematics credit."
  }
];

const planTitle = document.querySelector("#plan-title");
const planBadge = document.querySelector("#plan-badge");
const planRoute = document.querySelector("#plan-route");
const planNotes = document.querySelector("#plan-notes");
let activePlanKey = "academic8";

function renderPlan(key) {
  const plan = plans[key];
  if (!plan || !planRoute) return;
  activePlanKey = key;
  planTitle.textContent = plan.title;
  planBadge.textContent = plan.badge;
  planRoute.innerHTML = plan.years.map(year => `
    <article class="grade-card">
      <span class="grade-label">${year.grade}</span>
      <h4>${year.course}</h4>
      <p>${year.detail}</p>
      <span class="option">${year.option}</span>
    </article>
  `).join("");
  planNotes.innerHTML = `<p><strong>Planning note:</strong> ${plan.note}</p>`;
  const url = new URL(window.location.href);
  url.searchParams.set("start", key);
  history.replaceState({}, "", url);
}

document.querySelectorAll(".choice-card").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".choice-card").forEach(item => {
      item.classList.remove("is-active");
      item.setAttribute("aria-pressed", "false");
    });
    button.classList.add("is-active");
    button.setAttribute("aria-pressed", "true");
    renderPlan(button.dataset.start);
  });
});

const grid = document.querySelector("#course-grid");
const count = document.querySelector("#results-count");
const search = document.querySelector("#course-search");
let activeFilter = new URLSearchParams(window.location.search).get("filter") || "all";
if (!["all","core","advanced","data","cs","support"].includes(activeFilter)) activeFilter = "all";

function safe(text) {
  return String(text).replace(/[&<>'"]/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[char]));
}

const categoryLabels = {
  core: "core sequence",
  advanced: "honors / AP",
  data: "stats / calculus",
  cs: "computer science",
  support: "support / prep"
};

const detailPages = {
  "2102": "ap-calculus-ab.html",
  "2200": "ap-calculus-bc.html",
  "2601": "ap-statistics.html",
  "2105": "calculus-3.html",
  "2003": "computer-science.html",
  "2004": "computer-science.html",
  "2000": "computer-science.html",
  "2007": "computer-science.html",
  "2005": "computer-science.html",
  "2009": "computer-science.html"
};

const comparedCourses = new Set();

function renderCourses() {
  if (!grid) return;
  const term = (search?.value || "").trim().toLowerCase();
  const filtered = courses.filter(course => {
    const matchesFilter = activeFilter === "all" || course.categories.includes(activeFilter);
    const haystack = [course.n, course.title, course.grades, course.length, course.credit, course.summary, course.prereq, course.note || ""].join(" ").toLowerCase();
    return matchesFilter && haystack.includes(term);
  });

  count.textContent = `${filtered.length} course${filtered.length === 1 ? "" : "s"} shown`;
  if (!filtered.length) {
    grid.innerHTML = `<div class="empty-state"><strong>No matching courses.</strong><br>Try another search term or choose “All.”</div>`;
    return;
  }

  grid.innerHTML = filtered.map(course => `
    <article class="course-card" data-course-id="${safe(course.n)}">
      <div class="course-top">
        <span class="course-number">#${safe(course.n)}</span>
        <div class="course-tags">${course.categories.map(cat => `<span>${safe(categoryLabels[cat] || cat)}</span>`).join("")}</div>
      </div>
      <h3>${safe(course.title)}</h3>
      <p class="course-meta">Grades ${safe(course.grades)} · ${safe(course.length)} · ${safe(course.credit)}</p>
      <p class="course-summary">${safe(course.summary)}</p>
      <div class="prereq"><strong>Prerequisite</strong><span>${safe(course.prereq)}</span></div>
      ${course.note ? `<p class="course-note">${safe(course.note)}</p>` : ""}
      <div class="course-actions"><button class="compare-button${comparedCourses.has(course.n) ? " is-selected" : ""}" type="button" data-compare="${safe(course.n)}" aria-pressed="${comparedCourses.has(course.n)}">${comparedCourses.has(course.n) ? "Selected" : "Compare"}</button>${detailPages[course.n] ? `<a href="${detailPages[course.n]}">Course spotlight →</a>` : ""}</div>
    </article>
  `).join("");
}

search?.addEventListener("input", renderCourses);
document.querySelectorAll(".filter-button").forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach(item => {
      item.classList.remove("is-active");
      item.setAttribute("aria-pressed", "false");
    });
    button.classList.add("is-active");
    button.setAttribute("aria-pressed", "true");
    renderCourses();
  });
});

const pathwayMaps = {
  academic: ["Academic Algebra 1A → Academic Algebra 1B", "Academic Geometry", "Academic Algebra 2", "Applied Mathematics or Statistics and Data Analysis"],
  accelerated: ["Accelerated Algebra 1", "Accelerated Geometry", "Accelerated Algebra 2", "Precalculus / Trig"],
  ap: ["Honors Algebra 2", "Honors Precalculus / Trig", "AP Calculus AB", "AP Calculus BC"]
};
const animatedMap = document.querySelector("#animated-map");
function renderPathwayMap(key = "academic") {
  if (!animatedMap) return;
  animatedMap.innerHTML = pathwayMaps[key].map((course, index) => {
    const note = key === "academic" && index === 0 ? '<small>Required: Semester 1 → Semester 2</small>' : key === "academic" && index === 3 ? '<small>Choose the eligible senior option</small>' : '';
    return `<div class="map-step" style="--step:${index}"><span>Grade ${index + 9}</span><strong>${safe(course)}</strong>${note}${index < 3 ? '<i aria-hidden="true"></i>' : ''}</div>`;
  }).join("");
}
document.querySelectorAll("[data-map]").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll("[data-map]").forEach(item => item.setAttribute("aria-selected", "false"));
  button.setAttribute("aria-selected", "true");
  renderPathwayMap(button.dataset.map);
}));

const toast = document.querySelector("#site-toast");
let toastTimer;
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2800);
}

document.querySelector("#share-plan")?.addEventListener("click", async () => {
  const plan = plans[activePlanKey];
  const url = new URL(window.location.href);
  url.searchParams.set("start", activePlanKey);
  const shareData = { title: `CB West Math Plan — ${plan.title}`, text: plan.years.map(year => `${year.grade}: ${year.course}`).join("\n"), url: url.toString() };
  try {
    if (navigator.share) await navigator.share(shareData);
    else { await navigator.clipboard.writeText(`${shareData.title}\n${shareData.text}\n${shareData.url}`); showToast("Shareable plan copied to the clipboard."); }
  } catch (error) {
    if (error.name !== "AbortError") showToast("The plan link is ready in the address bar.");
  }
});

const validatorRules = {
  "2540": { label:"Academic Algebra 1A", conditions:[{course:"2825", min:60}], plain:"A D- or better in Academic Math 8 meets the published threshold. The Math Transition Committee may also approve placement." },
  "2915": { label:"Accelerated Algebra 1", conditions:[{course:"2825", min:90, rec:true}], plain:"This ninth-grade acceleration requires an A- in Academic Math 8 and teacher support." },
  "2640": { label:"Academic Algebra 1B", conditions:[{course:"2540", min:60}], plain:"Students continue after earning at least a D- in Algebra 1A." },
  "2645": { label:"Academic Geometry", conditions:[{course:"2640", min:60, recAlt:true}], plain:"A D- in Academic Algebra 1B meets the threshold; teacher recommendation is an alternate route." },
  "2122": { label:"Accelerated Geometry", conditions:[{course:"2915", min:70},{course:"2640", min:90, rec:true}], plain:"The usual route is a C- in Accelerated Algebra 1. Moving from Academic Algebra 1B requires an A- and recommendation." },
  "2415": { label:"Honors Geometry", conditions:[{course:"2915", min:90, recAlt:true}], plain:"The published route is an A- in Accelerated Algebra 1 or teacher recommendation." },
  "2141": { label:"Academic Algebra 2", conditions:[{course:"2645", min:60, recAlt:true}], plain:"A D- in Academic Geometry meets the threshold; teacher recommendation is also listed." },
  "2520": { label:"Accelerated Algebra 2", conditions:[{course:"2122", min:70, recAlt:true},{course:"2141", min:90, rec:true}], plain:"The usual route is a C- in Accelerated Geometry. Moving up from Academic Algebra 2 requires an A- and recommendation." },
  "2530": { label:"Honors Algebra 2", conditions:[{course:"2800", min:80, recAlt:true},{course:"2415", min:80, recAlt:true},{course:"2122", min:90, rec:true}], plain:"Honors Algebra 2 expects strong geometry performance; the required threshold depends on the current geometry level." },
  "2221": { label:"Algebra 3/Trig", conditions:[{course:"2520", min:70, recAlt:true}], plain:"A C- in Accelerated Algebra 2 meets the published threshold." },
  "2110": { label:"Precalculus/Trig", conditions:[{course:"2520", min:80, recAlt:true},{course:"2530", min:70, recAlt:true},{course:"2221", min:80, recAlt:true}], plain:"The threshold varies by prior course because each route provides a different level of preparation." },
  "2111": { label:"Honors Precalculus/Trig", conditions:[{course:"2530", min:80, recAlt:true},{course:"2520", min:90, rec:true}], plain:"This AP-preparation course expects a B- in Honors Algebra 2 or an A- plus recommendation from Accelerated Algebra 2." },
  "2102": { label:"AP Calculus AB", conditions:[{course:"2111", min:83},{course:"2110", min:90, rec:true}], plain:"AB requires a B in Honors Precalculus or an A- plus recommendation in standard Precalculus." },
  "2200": { label:"AP Calculus BC", conditions:[{course:"2102", min:83, recAlt:true}], plain:"BC follows AP Calculus AB with a B or teacher recommendation." },
  "2105": { label:"Calculus III", conditions:[{course:"2200", min:80, recAlt:true}], plain:"Calculus III follows AP Calculus BC with a B- or teacher recommendation." },
  "2601": { label:"AP Statistics", conditions:[{course:"2110", min:83, recAlt:true},{course:"2111", min:80, recAlt:true}], plain:"AP Statistics requires a B in standard Precalculus or a B- in Honors Precalculus; recommendation is also listed." },
  "2003": { label:"Code and Create", conditions:[{course:"none", min:0}], open:true, plain:"Code and Create has no prerequisite and is open to students in grades 9–12." },
  "2004": { label:"Introduction to Java", conditions:[{course:"2640", min:0},{course:"2915", min:0}], plain:"Students need to have completed Academic Algebra 1B or Accelerated Algebra 1." },
  "2000": { label:"Introduction to Python", conditions:[{course:"2640", min:0},{course:"2915", min:0}], plain:"Students need to have completed Academic Algebra 1B or Accelerated Algebra 1." },
  "2007": { label:"AP Computer Science Principles", conditions:[{course:"2520", min:80, recAlt:true},{course:"2530", min:80, recAlt:true}], plain:"The Program of Studies lists a B- in Accelerated Algebra 2 or teacher recommendation; the prerequisite guide also references Honors Algebra 2." },
  "2009": { label:"AP Cybersecurity", conditions:[{course:"2800", min:70},{course:"2122", min:80, recAlt:true}], plain:"The required geometry grade depends on whether the student completed Advanced or Accelerated Geometry." },
  "2005": { label:"AP Computer Science A", conditions:[{course:"2004", min:90},{course:"2007", min:83, extra:"Precalculus/Trig with B- is also required"}], recommendationOnly:true, plain:"The cleanest route is an A- in Introduction to Java. The CSP route also requires a B- in Precalculus; teacher recommendation is an alternate route." }
};

const currentCourseOptions = [
  ["2825","Academic Math 8"],["2915","Accelerated Algebra 1"],["2800","Advanced Geometry"],
  ...courses.map(course => [course.n, course.title])
].filter((item,index,array) => array.findIndex(other => other[0] === item[0]) === index);
const targetSelect = document.querySelector("#target-course");
const currentSelect = document.querySelector("#current-course");
if (targetSelect && currentSelect) {
  targetSelect.innerHTML = '<option value="">Choose target course</option>' + Object.entries(validatorRules).map(([id,rule]) => `<option value="${id}">${safe(rule.label)}</option>`).join("");
  currentSelect.innerHTML = '<option value="">Choose current course</option>' + currentCourseOptions.sort((a,b) => a[1].localeCompare(b[1])).map(([id,title]) => `<option value="${id}">${safe(title)}</option>`).join("");
  const requestedTarget = new URLSearchParams(window.location.search).get("target");
  if (validatorRules[requestedTarget]) targetSelect.value = requestedTarget;
}

function syncValidatorInputs() {
  if (!targetSelect || !currentSelect) return;
  const openCourse = validatorRules[targetSelect.value]?.open;
  const gradeSelect = document.querySelector("#current-grade");
  const recInput = document.querySelector("#teacher-rec");
  [currentSelect, gradeSelect, recInput].forEach(input => { input.disabled = Boolean(openCourse); });
  currentSelect.required = !openCourse;
  gradeSelect.required = !openCourse;
}
targetSelect?.addEventListener("change", syncValidatorInputs);
syncValidatorInputs();

document.querySelector("#prereq-form")?.addEventListener("submit", event => {
  event.preventDefault();
  const target = targetSelect.value;
  const current = currentSelect.value;
  const grade = Number(document.querySelector("#current-grade").value);
  const rec = document.querySelector("#teacher-rec").checked;
  const rule = validatorRules[target];
  const result = document.querySelector("#validator-result");
  if (!rule || (!rule.open && (!current || !grade))) return;
  let status = "not-yet", heading = "The published prerequisite is not yet met.", detail = rule.plain;
  if (rule.open) { status = "eligible"; heading = "This course is open—no prerequisite is listed."; }
  else if (rule.recommendationOnly && rec) { status = "eligible"; heading = "Teacher recommendation provides an alternate route."; }
  else {
    const condition = rule.conditions.find(item => item.course === current);
    if (condition) {
      const gradeMet = grade >= condition.min;
      const recommendationMet = !condition.rec || rec;
      if (gradeMet && recommendationMet && !condition.extra) { status = "eligible"; heading = "The published prerequisite appears to be met."; }
      else if (gradeMet && recommendationMet && condition.extra) { status = "conditional"; heading = "One additional prerequisite still needs confirmation."; detail = `${condition.extra}. ${rule.plain}`; }
      else if (condition.recAlt && rec) { status = "eligible"; heading = "Teacher recommendation provides an alternate route."; }
      else if (gradeMet && condition.rec && !rec) { status = "conditional"; heading = "The grade threshold is met; teacher recommendation is still required."; }
      else { status = "not-yet"; heading = `The listed grade threshold is ${condition.min}% or higher${condition.rec ? " plus teacher recommendation" : ""}.`; }
    } else if (rule.recommendationOnly && rec) { status = "eligible"; heading = "Teacher recommendation provides an alternate route."; }
  }
  result.dataset.status = status;
  result.innerHTML = `<span class="result-mark" aria-hidden="true">${status === "eligible" ? "✓" : status === "conditional" ? "!" : "→"}</span><div><p class="eyebrow">${status === "eligible" ? "Looks eligible" : status === "conditional" ? "Needs confirmation" : "Next step"}</p><h3>${safe(heading)}</h3><p>${safe(detail)}</p><small>Always confirm the final request with the teacher or counselor.</small></div>`;
});

const compareTray = document.querySelector("#compare-tray");
const compareCount = document.querySelector("#compare-count");
const compareChips = document.querySelector("#compare-chips");
const drawer = document.querySelector("#comparison-drawer");
function updateCompareTray() {
  if (!compareTray) return;
  compareTray.hidden = comparedCourses.size === 0;
  compareCount.textContent = comparedCourses.size;
  compareChips.innerHTML = [...comparedCourses].map(id => { const course = courses.find(item => item.n === id); return `<button type="button" data-remove-compare="${id}" aria-label="Remove ${safe(course.title)}">${safe(course.title)} ×</button>`; }).join("");
}
grid?.addEventListener("click", event => {
  const button = event.target.closest("[data-compare]");
  if (!button) return;
  const id = button.dataset.compare;
  if (comparedCourses.has(id)) comparedCourses.delete(id);
  else if (comparedCourses.size < 3) comparedCourses.add(id);
  else { showToast("Choose no more than three courses to compare."); return; }
  renderCourses(); updateCompareTray();
});
compareChips?.addEventListener("click", event => { const button = event.target.closest("[data-remove-compare]"); if (!button) return; comparedCourses.delete(button.dataset.removeCompare); renderCourses(); updateCompareTray(); });
document.querySelector("#clear-comparison")?.addEventListener("click", () => { comparedCourses.clear(); renderCourses(); updateCompareTray(); });
document.querySelector("#open-comparison")?.addEventListener("click", () => {
  const selected = [...comparedCourses].map(id => courses.find(course => course.n === id));
  document.querySelector("#comparison-content").innerHTML = selected.map(course => `<article><span>#${course.n}</span><h3>${safe(course.title)}</h3><dl><div><dt>Grades</dt><dd>${safe(course.grades)}</dd></div><div><dt>Length</dt><dd>${safe(course.length)}</dd></div><div><dt>Credit</dt><dd>${safe(course.credit)}</dd></div><div><dt>Prerequisite</dt><dd>${safe(course.prereq)}</dd></div></dl><p>${safe(course.summary)}</p>${detailPages[course.n] ? `<a href="${detailPages[course.n]}">Open spotlight →</a>` : ""}</article>`).join("");
  drawer?.showModal();
});
document.querySelector("#close-comparison")?.addEventListener("click", () => drawer?.close());
drawer?.addEventListener("click", event => { if (event.target === drawer) drawer.close(); });

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("#site-nav");
menuButton?.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  nav?.classList.toggle("is-open", !open);
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("is-open");
  menuButton?.setAttribute("aria-expanded", "false");
}));

document.addEventListener("keydown", event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    search?.focus();
    search?.select();
  }
  if (event.key === "Escape") {
    nav?.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
  }
});

const header = document.querySelector("[data-header]");
const progress = document.querySelector(".reading-progress span");
function updateScrollUI() {
  const y = window.scrollY;
  header?.classList.toggle("is-scrolled", y > 20);
  if (progress) {
    const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    progress.style.width = `${Math.min(100, Math.max(0, (y / max) * 100))}%`;
  }
}
window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -8%", threshold: 0.08 });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("is-visible"));
}

const requestedPlan = new URLSearchParams(window.location.search).get("start");
const initialPlan = plans[requestedPlan] ? requestedPlan : "academic8";
document.querySelectorAll(".choice-card").forEach(item => {
  const active = item.dataset.start === initialPlan;
  item.classList.toggle("is-active", active);
  item.setAttribute("aria-pressed", String(active));
});
renderPlan(initialPlan);
renderPathwayMap("academic");
if (activeFilter !== "all") {
  document.querySelectorAll(".filter-button").forEach(item => {
    const active = item.dataset.filter === activeFilter;
    item.classList.toggle("is-active", active);
    item.setAttribute("aria-pressed", String(active));
  });
}
renderCourses();

// Deep links from the simulator option actions.
const catalogParams = new URLSearchParams(window.location.search);
if (search && catalogParams.get('search')) {
  search.value = catalogParams.get('search');
  renderCourses();
}
if (grid && catalogParams.get('compare')) {
  const id = catalogParams.get('compare');
  if (courses.some(course => course.n === id)) {
    comparedCourses.add(id);
    renderCourses();
    updateCompareTray();
  }
}
