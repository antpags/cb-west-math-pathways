const FIND_COURSES = {
  '2540':'Academic Algebra 1A','2915':'Accelerated Algebra 1','2640':'Academic Algebra 1B','2645':'Academic Geometry',
  '2122':'Accelerated Geometry','2415':'Honors Geometry','2141':'Academic Algebra 2','2520':'Accelerated Algebra 2',
  '2530':'Honors Algebra 2','2541':'Applied Mathematics','2221':'Algebra 3/Trig','2110':'Precalculus/Trig',
  '2111':'Honors Precalculus/Trig','2625':'Statistics and Data Analysis','2101':'Calculus 1','2102':'AP Calculus AB',
  '2200':'AP Calculus BC','2601':'AP Statistics','2003':'Code and Create','2004':'Introduction to Java',
  '2000':'Introduction to Python','2007':'AP Computer Science Principles','2005':'AP Computer Science A','2009':'AP Cybersecurity'
};

const form = document.querySelector('#pathfinder-form');
const questions = [...document.querySelectorAll('.path-question')];
const nextButton = document.querySelector('#path-next');
const backButton = document.querySelector('#path-back');
const submitButton = document.querySelector('#path-submit');
const errorBox = document.querySelector('#path-form-error');
const resultsSection = document.querySelector('#path-results');
let step = 1;
let currentRecommendation = null;

function isStepComplete(number) {
  if (number === 1) return Boolean(form.querySelector('input[name="start"]:checked'));
  if (number === 2) return Boolean(form.querySelector('select[name="grade"]').value);
  if (number === 3) return Boolean(form.querySelector('input[name="goal"]:checked'));
  if (number === 4) return Boolean(form.querySelector('input[name="pace"]:checked'));
  if (number === 5) return Boolean(form.querySelector('input[name="interest"]:checked, input[name="extra"]:checked'));
  return false;
}

function updateStepControls() {
  const complete = isStepComplete(step);
  backButton.hidden = step === 1;
  nextButton.hidden = step === 5;
  const disableContinue = step === 5 || !complete;
  nextButton.disabled = disableContinue;
  nextButton.setAttribute('aria-disabled', String(disableContinue));
  const showFinal = step === 5 && complete;
  submitButton.hidden = !showFinal;
  submitButton.disabled = !showFinal;
  submitButton.setAttribute('aria-disabled', String(!showFinal));
  if (complete) errorBox.textContent = '';
}

function pathEsc(value) {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
function encodeData(data) {
  return btoa(unescape(encodeURIComponent(JSON.stringify(data)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function decodeData(value) {
  if(typeof value!=='string'||!value||value.length>8000||!/^[A-Za-z0-9_-]+$/.test(value)) throw new Error('Invalid shared profile.');
  const padded = value.replace(/-/g,'+').replace(/_/g,'/') + '==='.slice((value.length + 3) % 4);
  return JSON.parse(decodeURIComponent(escape(atob(padded))));
}
function safeSharedProfile(raw={}){
  const starts=['2825','2915','2800'],goals=['stem','data','computing','applied'],paces=['steady','accelerated','ap'],allowedInterests=['calculus','statistics','coding','cyber','applications'];
  return{start:starts.includes(String(raw.start))?String(raw.start):'2825',grade:Math.max(0,Math.min(100,Number(raw.grade)||83)),recommendation:Boolean(raw.recommendation),goal:goals.includes(raw.goal)?raw.goal:'applied',pace:paces.includes(raw.pace)?raw.pace:'steady',interests:Array.isArray(raw.interests)?raw.interests.filter(value=>allowedInterests.includes(value)).slice(0,5):[],extra:Boolean(raw.extra)};
}
function showPathToast(message) {
  const toast = document.querySelector('#site-toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(showPathToast.timer);
  showPathToast.timer = setTimeout(() => toast.classList.remove('is-visible'), 2800);
}

function showStep(target) {
  step = Math.max(1, Math.min(5, target));
  questions.forEach(question => {
    const active = Number(question.dataset.question) === step;
    question.hidden = !active;
    question.classList.toggle('is-active', active);
  });
  document.querySelectorAll('[data-progress-step]').forEach(item => {
    const itemStep = Number(item.dataset.progressStep);
    item.classList.toggle('is-active', itemStep === step);
    item.classList.toggle('is-complete', itemStep < step);
  });
  document.querySelector('#path-step-count').textContent = `Step ${step} of 5`;
  document.querySelector('#path-progress-fill').style.width = `${step * 20}%`;
  document.querySelector('#path-progress').setAttribute('aria-valuenow', String(step));
  errorBox.textContent = '';
  updateStepControls();
  questions.find(question => Number(question.dataset.question) === step)?.querySelector('legend')?.focus();
}

function validateStep(number) {
  if (isStepComplete(number)) return true;
  const question = questions.find(item => Number(item.dataset.question) === number);
  errorBox.textContent = number === 5 ? 'Choose at least one priority before finding a path.' : 'Make the required selection before continuing.';
  question?.querySelector('input, select')?.focus();
  return false;
}

nextButton?.addEventListener('click', () => { if (validateStep(step)) showStep(step + 1); });
backButton?.addEventListener('click', () => showStep(step - 1));
form?.addEventListener('change', updateStepControls);
form?.addEventListener('input', updateStepControls);

function profileFromForm() {
  const data = new FormData(form);
  return {
    start: data.get('start'),
    grade: Number(data.get('grade')),
    recommendation: data.get('recommendation') === 'on',
    goal: data.get('goal'),
    pace: data.get('pace'),
    interests: data.getAll('interest'),
    extra: data.get('extra') === 'yes'
  };
}

function planItem(id, grade, rec = false, year) {
  return { instance:`find-${year}-${id}`, id, year, track:1, start:1, grade, rec };
}
function makePlan(entries, profile) {
  const plan = {9:[],10:[],11:[],12:[]};
  entries.forEach(([year,id,grade=83,rec=false], index) => {
    const item=planItem(id,grade,Boolean(rec||(index===0&&profile?.recommendation)),year);
    const c=window.CBWestSimulator?.get(id);
    const used=plan[year].filter(x=>x.track===1).reduce((n,x)=>n+(window.CBWestSimulator?.get(x.id)?.blocks||2),0);
    item.start=Math.min(used+1,Math.max(1,5-(c?.blocks||2)));
    plan[year].push(item);
  });
  return plan;
}
function planToBuilder(profile, entries) {
  return { v:3, start:{id:profile.start,grade:profile.grade,rec:profile.recommendation}, view:profile.pace==='steady'?'standard':profile.pace==='accelerated'?'accelerated':'all', plan:makePlan(entries,profile) };
}
function entry(year, id, note) { return {year,id,title:FIND_COURSES[id],note}; }

function optionalCourses(profile, routeType) {
  const options = [];
  const wants = new Set(profile.interests);
  const computing = profile.goal === 'computing' || wants.has('coding') || wants.has('cyber');
  const data = profile.goal === 'data' || wants.has('statistics');
  if (profile.start === '2825' && profile.grade >= 60) options.push({title:'Code and Create',when:'Grades 9–12',why:'No prerequisite is listed; two eligible 9-week CS courses are needed for one full credit.'});
  if (['2915','2800'].includes(profile.start) || routeType !== 'academic') {
    if (computing) {
      options.push({title:'Introduction to Java or Introduction to Python',when:'After Accelerated Algebra 1',why:'Each is a 9-week, 0.5-credit introduction. Java is the recommended preparation for AP Computer Science A.'});
      options.push({title:'AP Computer Science Principles',when:'After Accelerated or Honors Algebra 2 with the documented threshold',why:'A broad AP computing course; only one CS credit may count toward the four-credit mathematics requirement.'});
    }
  }
  if (wants.has('cyber') || profile.goal === 'computing') {
    options.push({title:'AP Cybersecurity',when:'After qualifying Advanced or Accelerated Geometry',why:'Eligibility depends on the specific geometry level and grade.'});
  }
  if (data && routeType === 'accelerated') options.push({title:'Statistics and Data Analysis',when:'After Accelerated Algebra 2 with C-',why:'A dual-enrollment-eligible statistics option independent of AP Statistics.'});
  if (data && ['honors','advanced-honors'].includes(routeType)) options.push({title:'AP Statistics',when:'After qualifying Precalculus/Trig',why:'May be considered as an additional course when the local prerequisite and schedule allow.'});
  return options.slice(0, profile.extra ? 4 : 2);
}

function recommend(profile) {
  const reasons = [];
  let entries = [];
  let title = '';
  let summary = '';
  let routeType = '';
  let status = 'eligible';
  let statusLabel = 'Documented entry point';
  let eligibility = '';
  let blocked = false;
  let alternate = '';

  if (profile.start === '2825') {
    if (profile.grade < 60) {
      status = 'review';
      statusLabel = 'Math Transition Committee review required';
      routeType = 'academic';
      title = 'Required Grade 9 Algebra 1A → Algebra 1B sequence';
      entries = [[9,'2540',83],[9,'2640',83],[10,'2645',83],[11,'2141',83],[12,'2541',83]];
      summary = 'The local placement assumption requires Academic Algebra 1A in Semester 1 followed by Academic Algebra 1B in Semester 2 of Grade 9. Because the entered grade is below D-, Algebra 1A placement still requires Math Transition Committee approval under the district prerequisite.';
      eligibility = 'Grade 9 sequence is mandatory locally; official Algebra 1A eligibility requires D- in Academic Math 8 or Math Transition Committee approval.';
      reasons.push('Academic Algebra 1A and Algebra 1B are scheduled sequentially in Grade 9 and may not be bypassed by equivalency or optional courses.');
    } else if (profile.grade >= 90 && profile.recommendation && profile.pace !== 'steady') {
      routeType = 'accelerated';
      title = 'Accelerated Algebra–Geometry pathway';
      entries = [[9,'2915',83],[10,'2122',83],[11,'2520',83], profile.goal === 'data' ? [12,'2625',83] : profile.goal === 'applied' || profile.goal === 'computing' ? [12,'2221',83] : [12,'2110',83]];
      summary = 'The entered A- and teacher recommendation satisfy the documented ninth-grade Accelerated Algebra 1 entry. The route then builds through Accelerated Geometry and Accelerated Algebra 2.';
      eligibility = 'Accelerated Algebra 1: Academic Math 8 with A- (90%+) and teacher recommendation — both are present.';
      reasons.push('The starting prerequisite for ninth-grade Accelerated Algebra 1 is met.');
      reasons.push(profile.goal === 'data' ? 'The senior selection emphasizes data and statistical reasoning.' : profile.goal === 'computing' ? 'Algebra 3/Trig preserves advanced mathematics while optional computing courses can be added.' : profile.goal === 'applied' ? 'Algebra 3/Trig extends functions and trigonometry without assuming AP placement.' : 'Precalculus/Trig supports later calculus study beyond high school.');
    } else {
      routeType = 'academic';
      title = 'Academic foundation pathway';
      entries = [[9,'2540',83],[9,'2640',83],[10,'2645',83],[11,'2141',83],[12,'2541',83]];
      summary = 'The local Grade 9 placement assumption requires Academic Algebra 1A in Semester 1 followed by Academic Algebra 1B in Semester 2, then Academic Geometry and Academic Algebra 2. Grade 12 may use Applied Mathematics or Statistics and Data Analysis when the selected option’s prerequisite is satisfied.';
      eligibility = 'Academic Algebra 1A: Academic Math 8 with D- (60%+) or Math Transition Committee approval. The entered grade meets the grade threshold.';
      reasons.push('The route begins with the documented Academic Math 8 continuation.');
      reasons.push('The required paired Grade 9 Algebra 1A → Algebra 1B sequence fills the first year before Geometry and Algebra 2.');
      if (profile.grade >= 90 && !profile.recommendation && profile.pace !== 'steady') alternate = 'Accelerated Algebra 1 becomes a documented option only when teacher recommendation is also present.';
      if (profile.grade >= 90 && profile.recommendation && profile.pace === 'steady') alternate = 'The accelerated entry is documented as available, but the selected pace preference favors the academic route.';
    }
  }

  if (profile.start === '2915') {
    const honorsEligible = profile.grade >= 90 || profile.recommendation;
    const acceleratedEligible = profile.grade >= 70;
    if (profile.pace === 'ap' && honorsEligible) {
      routeType = 'honors';
      title = 'Honors-to-AP pathway';
      entries = [[9,'2415',83],[10,'2530',83],[11,'2111',83],[12,'2102',83]];
      summary = 'The entered performance or recommendation supports Honors Geometry. The route continues through Honors Algebra 2 and Honors Precalculus/Trig to AP Calculus AB.';
      eligibility = `Honors Geometry: Accelerated Algebra 1 with A- (90%+) or teacher recommendation. ${profile.grade >= 90 ? 'The grade threshold is met.' : 'Teacher recommendation supplies the documented alternate route.'}`;
      reasons.push('The starting Honors Geometry prerequisite is documented as met.');
      reasons.push('The selected AP pace is aligned with the Honors Algebra 2 and Honors Precalculus sequence.');
    } else if (acceleratedEligible) {
      routeType = 'accelerated';
      title = profile.goal === 'data' ? 'Accelerated pathway with AP Statistics destination' : 'Accelerated college-preparation pathway';
      if (profile.goal === 'data') entries = [[9,'2122',83],[10,'2520',83],[11,'2110',83],[12,'2601',83]];
      else if (profile.goal === 'applied') entries = [[9,'2122',83],[10,'2520',83],[11,'2221',83],[12,'2625',83]];
      else if (profile.goal === 'computing') entries = [[9,'2122',83],[10,'2520',83],[11,'2221',83],[12,'2110',83]];
      else entries = [[9,'2122',83],[10,'2520',83],[11,'2110',83],[12,'2101',83]];
      summary = 'The route begins with Accelerated Geometry and continues through Accelerated Algebra 2. Later selections reflect the stated academic direction.';
      eligibility = 'Accelerated Geometry: Accelerated Algebra 1 with C- (70%+). The entered grade meets the threshold.';
      reasons.push('The starting Accelerated Geometry prerequisite is met.');
      reasons.push(profile.goal === 'data' ? 'Precalculus/Trig creates eligibility for AP Statistics when the B threshold is maintained.' : profile.goal === 'applied' ? 'Algebra 3/Trig and Statistics and Data Analysis emphasize broad quantitative application.' : profile.goal === 'computing' ? 'Algebra 3/Trig appears before Precalculus, while eligible CS courses can be added separately.' : 'Precalculus/Trig followed by Calculus 1 develops a complete non-AP calculus route.');
      if (profile.pace === 'ap' && !honorsEligible) alternate = 'Honors Geometry would require an A- or teacher recommendation; the current information supports Accelerated Geometry instead.';
    } else if (profile.recommendation) {
      routeType = 'honors';
      title = 'Honors pathway through teacher recommendation';
      entries = [[9,'2415',83],[10,'2530',83],[11,'2111',83],[12,'2102',83]];
      summary = 'The prerequisite guide lists teacher recommendation as an alternate entry to Honors Geometry.';
      eligibility = 'Honors Geometry: teacher recommendation provides the documented alternate route.';
      reasons.push('The recommendation supplies the documented Honors Geometry entry.');
      reasons.push('Future transitions still require the grades shown in the district guide.');
    } else {
      blocked = true;
      status = 'review';
      statusLabel = 'Counselor review required';
      title = 'No automatic high-school continuation is documented for the entered result.';
      summary = 'Accelerated Geometry requires C- in Accelerated Algebra 1. Honors Geometry requires A- or teacher recommendation. The entered information meets neither documented transition.';
      eligibility = 'Review placement with the current teacher and counselor before building a four-year sequence.';
    }
  }

  if (profile.start === '2800') {
    if (profile.grade >= 80 || profile.recommendation) {
      routeType = 'advanced-honors';
      if (profile.goal === 'data') {
        title = 'Honors pathway with AP Statistics emphasis';
        entries = [[9,'2530',83],[10,'2111',83],[11,'2601',83],[12,'2102',83]];
        summary = 'The route uses Honors Algebra 2 and Honors Precalculus/Trig to create eligibility for AP Statistics, then retains AP Calculus AB as a senior option.';
      } else if (profile.goal === 'applied') {
        title = 'Honors pathway with statistics and calculus options';
        entries = [[9,'2530',83],[10,'2111',83],[11,'2601',83],[12,'2101',83]];
        summary = 'The route retains the advanced foundation while emphasizing statistics and a non-AP Calculus 1 option.';
      } else {
        title = 'Advanced Placement calculus pathway';
        entries = [[9,'2530',83],[10,'2111',83],[11,'2102',83],[12,'2200',83]];
        summary = 'The route follows the district’s most advanced four-credit sequence from middle-school Advanced Geometry through AP Calculus BC.';
      }
      eligibility = `Honors Algebra 2: Advanced Geometry with B- (80%+) or teacher recommendation. ${profile.grade >= 80 ? 'The grade threshold is met.' : 'Teacher recommendation supplies the documented alternate route.'}`;
      reasons.push('The starting Honors Algebra 2 prerequisite is documented as met.');
      reasons.push(profile.goal === 'data' ? 'AP Statistics is emphasized after Honors Precalculus/Trig.' : profile.goal === 'applied' ? 'The later years balance statistical reasoning with Calculus 1.' : 'The selected direction and advanced starting point support the AB → BC sequence.');
      if (profile.goal === 'computing') reasons.push('Computer science remains an optional addition; only one CS credit may count toward the four-credit mathematics requirement.');
    } else {
      blocked = true;
      status = 'review';
      statusLabel = 'Counselor review required';
      title = 'The Honors Algebra 2 entry is not yet documented as available.';
      summary = 'Honors Algebra 2 requires B- in Advanced Geometry or teacher recommendation. The entered information meets neither route.';
      eligibility = 'Consult the current teacher and counselor for the appropriate next placement.';
    }
  }

  if (!blocked && profile.pace === 'steady' && routeType !== 'academic') reasons.push('The recommendation keeps the documented starting level but avoids assuming an unsupported acceleration between later tracks.');
  if (alternate) reasons.push(alternate);

  const planEntries = entries.map(([year,id,grade,rec]) => entry(year,id, grade >= 90 ? 'Maintain A- or better where a higher-level transition requires it.' : 'Maintain the documented prerequisite for the next course.'));
  const builderData = blocked ? null : planToBuilder(profile, entries);
  return {
    profile, blocked, status, statusLabel, title, summary, routeType,
    routeLabel: routeType === 'academic' ? 'Academic sequence' : routeType === 'accelerated' ? 'Accelerated sequence' : routeType ? 'Honors / advanced sequence' : 'Placement review',
    eligibility, reasons, planEntries, builderData,
    electives: blocked ? [] : optionalCourses(profile, routeType).filter(option => !planEntries.some(item => item.title === option.title))
  };
}

function timelineCourseCard(item,rec){
  const c=window.CBWestSimulator?.get(item.id),end=window.CBWestSimulator?.end(item)||item.start,records=window.CBWestSimulator?.recordsBefore(rec.builderData.plan,rec.builderData.start,item.year,item.start)||[],pre=window.CBWestSimulator?.prereq(item.id,records,item.rec);
  const category=c?.type==='cs'?'Computer Science':c?.type==='apcalc'?'AP Calculus':c?.type==='apstats'?'AP Statistics':c?.type==='elective'?'Elective':'Mathematics';
  return `<article class="timeline-course" data-timeline-course="${pathEsc(item.id)}"><div class="timeline-course-top"><span>${pathEsc(category)}</span><span class="timeline-mp">MP${item.start}${end>item.start?`–MP${end}`:''}</span></div><strong>${pathEsc(c?.title||item.id)}</strong><small>${c?.weeks||''} weeks · ${c?.credits||0} credit${c?.credits===1?'':'s'}</small><div class="timeline-prereq ${pre?.ok?'is-met':'needs-review'}"><b>${pre?.ok?'✓ Prerequisite satisfied':'! Review prerequisite'}</b><span>${pathEsc(pre?.why||window.CBWestSimulator?.rules[item.id]?.text||'Confirm placement.')}</span></div></article>`;
}
function renderResultTimeline(rec){
  const host=document.querySelector('#result-plan');if(!host)return;
  if(!rec.builderData){host.innerHTML='<div class="no-engine-plan"><strong>Placement review comes first.</strong><p>The guided planner will not create a sequence that begins with an unsupported transition.</p></div>';return}
  const buckets=optionBuckets(rec),unlocked=[...buckets.now,...buckets.later],doubling=buckets.doubling;
  host.innerHTML=`<div class="path-timeline" role="list" aria-label="Interactive four-year mathematics timeline">${[9,10,11,12].map((year,index)=>{const courses=(rec.builderData.plan[year]||[]).slice().sort((a,b)=>a.start-b.start),yearUnlocked=unlocked.filter(o=>o.year===year).slice(0,4),yearDoubling=doubling.filter(o=>o.year===year).slice(0,4);return `<details class="timeline-year" role="listitem" data-timeline-year="${year}"${index===0?' open':''}><summary><span class="timeline-year-number">${year}</span><span><small>Year ${year-8}</small><strong>Grade ${year}</strong></span><b>${courses.length} course${courses.length===1?'':'s'}</b></summary><div class="timeline-year-body"><div class="timeline-courses">${courses.length?courses.map(item=>timelineCourseCard(item,rec)).join(''):'<p class="timeline-empty">No course placed in this grade.</p>'}</div><div class="timeline-unlocks"><div><span>Unlocked options</span>${yearUnlocked.length?`<ul>${yearUnlocked.map(o=>`<li>${pathEsc(o.course.title)}</li>`).join('')}</ul>`:'<p>Complete the listed course to reveal later options.</p>'}</div><div><span>Sequential double-up opportunities</span>${yearDoubling.length?`<ul>${yearDoubling.map(o=>`<li>${pathEsc(o.course.title)}</li>`).join('')}</ul>`:'<p>No additional same-year fit is currently available.</p>'}</div></div></div></details>`}).join('')}</div>`;
}
function renderRecommendation(rec) {
  currentRecommendation = rec;
  resultsSection.hidden = false;
  const status = document.querySelector('#result-status');
  status.textContent = rec.statusLabel;
  status.dataset.status = rec.status;
  document.querySelector('#result-title').textContent = rec.title;
  document.querySelector('#result-summary').textContent = rec.summary;
  document.querySelector('#result-route-label').textContent = rec.routeLabel;
  renderResultTimeline(rec);
  document.querySelector('#result-reasons').innerHTML = rec.reasons.length ? rec.reasons.map(reason => `<li>${pathEsc(reason)}</li>`).join('') : '<li>Complete a placement conversation before selecting a route.</li>';
  document.querySelector('#result-eligibility').innerHTML = `<span class="eligibility-icon" data-status="${rec.status}">${rec.blocked ? '!' : '✓'}</span><div><strong>${rec.blocked ? 'Placement must be resolved' : 'Starting transition supported'}</strong><p>${pathEsc(rec.eligibility)}</p></div>`;
  renderPersonalizedOptions(rec);
  const builderLink = document.querySelector('#open-builder-result');
  if (rec.builderData) {
    builderLink.hidden = false;
    builderLink.href = `build-pathway.html?plan=${encodeData(rec.builderData)}`;
  } else builderLink.hidden = true;
  resultsSection.scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block:'start'});
}

const COURSE_LINKS={'2102':'ap-calculus-ab.html','2200':'ap-calculus-bc.html','2601':'ap-statistics.html','2105':'calculus-3.html','2003':'computer-science.html','2004':'computer-science.html','2000':'computer-science.html','2007':'computer-science.html','2005':'computer-science.html','2009':'computer-science.html'};
function optionBuckets(rec){
  if(!rec.builderData||!window.CBWestSimulator)return{now:[],later:[],doubling:[]};
  return window.CBWestSimulator.classifyOptions(rec.builderData.plan,rec.builderData.start,rec.builderData.view||'all');
}
function optionCard(option,category){
  const c=option.course,when=option.year?`Earliest: Grade ${option.year}`:'Prerequisite not yet reached';
  const fit=category==='doubling'?'Requires a same-year sequential fit':'Fits the recommended sequence';
  const official=window.CBWestSimulator.rules[c.id]?.text||'No prerequisite is listed.';
  return `<article class="personal-option recommendation-card" data-option="${c.id}"><div><span>${pathEsc(when)}</span><strong>${pathEsc(c.title)}</strong><small>${c.weeks} weeks · ${fit}</small></div><p>${pathEsc(option.why)}</p><div class="option-actions"><button type="button" data-add-option="${c.id}" data-year="${option.year||''}">Add to Plan</button><a href="courses.html?compare=${c.id}">Compare</a><a href="${COURSE_LINKS[c.id]||`courses.html?search=${encodeURIComponent(c.title)}`}">View Course</a><button type="button" data-why-option="${c.id}" aria-expanded="false" aria-controls="why-${c.id}">Why is this available?</button></div><div class="option-why" id="why-${c.id}" data-why="${c.id}" hidden><strong>Availability reason</strong><p>${pathEsc(option.why)}</p><small>Published prerequisite: ${pathEsc(official)}</small></div></article>`;
}
function renderPersonalizedOptions(rec){
  const eligible=document.querySelector('#result-eligible-courses'),doubling=document.querySelector('#result-doubling-courses'),b=optionBuckets(rec);
  if(rec.blocked){eligible.innerHTML='<p class="no-electives">Resolve placement before selecting additional courses.</p>';doubling.innerHTML='<p class="no-electives">Doubling options will appear after placement is resolved.</p>';return}
  const other=[...b.now,...b.later].filter(option=>option.year);
  eligible.innerHTML=other.length?other.slice(0,7).map(o=>optionCard(o,'eligible')).join(''):'<p class="no-electives">No additional courses are currently eligible within this sequence.</p>';
  doubling.innerHTML=b.doubling.length?b.doubling.slice(0,7).map(o=>optionCard(o,'doubling')).join(''):'<p class="no-electives">No valid doubling option is available in the current schedule.</p>';
}
resultsSection?.addEventListener('click',event=>{const why=event.target.closest('[data-why-option]');if(why){const box=document.querySelector(`[data-why="${why.dataset.whyOption}"]`),open=box.hidden;box.hidden=!open;why.setAttribute('aria-expanded',String(open));return}const add=event.target.closest('[data-add-option]');if(!add||!currentRecommendation?.builderData)return;const c=window.CBWestSimulator.get(add.dataset.addOption),year=Number(add.dataset.year);if(!year){showPathToast('Complete the prerequisite in the plan before adding this course.');return}const fit=window.CBWestSimulator.firstFit(currentRecommendation.builderData.plan,c,year,true);if(!fit){showPathToast('No compatible marking-period space is available in that grade.');return}currentRecommendation.builderData.plan[year].push({instance:`opt-${year}-${c.id}-${Date.now()}`,id:c.id,year,track:fit.track,start:fit.start,grade:83,rec:false});document.querySelector('#open-builder-result').href=`build-pathway.html?plan=${encodeData(currentRecommendation.builderData)}`;renderResultTimeline(currentRecommendation);renderPersonalizedOptions(currentRecommendation);showPathToast(`${c.title} added to the builder plan.`)});

form?.addEventListener('submit', event => {
  event.preventDefault();
  const firstIncomplete = [1,2,3,4,5].find(number => !isStepComplete(number));
  if (firstIncomplete) {
    showStep(firstIncomplete);
    validateStep(firstIncomplete);
    return;
  }
  const profile = profileFromForm();
  const rec = recommend(profile);
  renderRecommendation(rec);
  const url = new URL(location.href);
  url.search = '';
  url.searchParams.set('profile', encodeData(profile));
  history.replaceState({},'',url);
});

document.querySelector('#restart-path')?.addEventListener('click', () => {
  form.reset();
  resultsSection.hidden = true;
  currentRecommendation = null;
  const url = new URL(location.href); url.search = ''; history.replaceState({},'',url);
  showStep(1);
  document.querySelector('#pathfinder').scrollIntoView({behavior:'smooth'});
});

document.querySelector('#share-path-result')?.addEventListener('click', async () => {
  if (!currentRecommendation) return;
  const url = new URL(location.href);url.search='';url.hash='';url.searchParams.set('profile',encodeData(currentRecommendation.profile));
  let copied=false;
  try{if(window.isSecureContext&&navigator.clipboard?.writeText){await navigator.clipboard.writeText(url.toString());copied=true}}catch(error){copied=false}
  if(!copied){const field=document.createElement('textarea');field.value=url.toString();field.setAttribute('readonly','');field.style.cssText='position:fixed;left:-9999px;top:0;opacity:0';document.body.append(field);field.focus();field.select();try{copied=Boolean(document.execCommand?.('copy'))}catch(error){copied=false}field.remove()}
  if(copied)showPathToast('Shareable recommendation link copied.');
  else{let dialog=document.querySelector('#share-path-dialog');if(!dialog){dialog=document.createElement('dialog');dialog.id='share-path-dialog';dialog.className='impact-dialog';dialog.innerHTML='<div class="impact-dialog-head"><p class="eyebrow">Share Recommendation</p><h2>Copy this recommendation link</h2></div><label><span class="sr-only">Shareable recommendation link</span><textarea readonly rows="5" style="width:100%"></textarea></label><div class="impact-dialog-actions"><button type="button">Close</button></div>';document.body.append(dialog);dialog.querySelector('button').addEventListener('click',()=>dialog.close())}const field=dialog.querySelector('textarea');field.value=url.toString();dialog.showModal?.();field.focus();field.select();showPathToast('Select and copy the recommendation link.')}
});

function restoreProfile() {
  const encoded = new URLSearchParams(location.search).get('profile');
  if (!encoded) return;
  try {
    const profile = safeSharedProfile(decodeData(encoded));
    const setRadio = (name,value) => { const input=form.querySelector(`input[name="${name}"][value="${value}"]`); if(input) input.checked=true; };
    setRadio('start',profile.start); setRadio('goal',profile.goal); setRadio('pace',profile.pace);
    form.querySelector('[name="grade"]').value = String(profile.grade);
    form.querySelector('[name="recommendation"]').checked = Boolean(profile.recommendation);
    (profile.interests||[]).forEach(value => { const input=form.querySelector(`input[name="interest"][value="${value}"]`); if(input)input.checked=true; });
    form.querySelector('[name="extra"]').checked = Boolean(profile.extra);
    showStep(5);
    renderRecommendation(recommend(profile));
    showPathToast('Shared recommendation loaded.');
  } catch { showPathToast('This recommendation link could not be read.'); }
}

showStep(1);
restoreProfile();
document.querySelector('#open-builder-result')?.addEventListener('pointerdown',event=>event.currentTarget.classList.add('is-transitioning'));
document.querySelector('#open-builder-result')?.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' ')event.currentTarget.classList.add('is-transitioning')});
window.CBWestFindMyPath={recommend,renderRecommendation,renderResultTimeline,optionBuckets,encodeData,decodeData,safeSharedProfile,makePlan};
