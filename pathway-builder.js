const BUILDER_COURSES = [
  {id:'2540',title:'Academic Algebra 1A',grades:[9,10,11,12],credit:'1 credit'},
  {id:'2915',title:'Accelerated Algebra 1',grades:[9],credit:'1 credit'},
  {id:'2640',title:'Academic Algebra 1B',grades:[9,10,11,12],credit:'1 credit'},
  {id:'2645',title:'Academic Geometry',grades:[9,10,11,12],credit:'1 credit'},
  {id:'2122',title:'Accelerated Geometry',grades:[9,10,11,12],credit:'1 credit'},
  {id:'2415',title:'Honors Geometry',grades:[9],credit:'1 weighted credit'},
  {id:'2141',title:'Academic Algebra 2',grades:[9,10,11,12],credit:'1 credit'},
  {id:'2520',title:'Accelerated Algebra 2',grades:[9,10,11,12],credit:'1 credit'},
  {id:'2530',title:'Honors Algebra 2',grades:[9,10,11,12],credit:'1 weighted credit'},
  {id:'2541',title:'Applied Mathematics',grades:[9,10,11,12],credit:'1 credit'},
  {id:'2221',title:'Algebra 3/Trig',grades:[9,10,11,12],credit:'1 credit'},
  {id:'2110',title:'Precalculus/Trig',grades:[9,10,11,12],credit:'1 credit'},
  {id:'2111',title:'Honors Precalculus/Trig',grades:[9,10,11,12],credit:'1 weighted credit'},
  {id:'2625',title:'Statistics and Data Analysis',grades:[9,10,11,12],credit:'1 credit'},
  {id:'2101',title:'Calculus 1',grades:[11,12],credit:'1 credit'},
  {id:'2103',title:'Calculus 2',grades:[11,12],credit:'1 credit'},
  {id:'2102',title:'AP Calculus AB',grades:[10,11,12],credit:'1.5 weighted credits'},
  {id:'2200',title:'AP Calculus BC',grades:[11,12],credit:'1.5 weighted credits'},
  {id:'2105',title:'Calculus III',grades:[12],credit:'1 weighted credit'},
  {id:'2601',title:'AP Statistics',grades:[9,10,11,12],credit:'1 weighted credit'},
  {id:'2003',title:'Code and Create',grades:[9,10,11,12],credit:'0.5 math/elective'},
  {id:'2004',title:'Introduction to Java',grades:[9,10,11,12],credit:'0.5 math/elective'},
  {id:'2000',title:'Introduction to Python',grades:[9,10,11,12],credit:'0.5 math/elective'},
  {id:'2007',title:'AP Computer Science Principles',grades:[9,10,11,12],credit:'1 math/elective'},
  {id:'2005',title:'AP Computer Science A',grades:[10,11,12],credit:'1 math/elective'},
  {id:'2009',title:'AP Cybersecurity',grades:[10,11,12],credit:'1 math/elective'}
];

const GRADE_OPTIONS = [
  [97,'A+'],[93,'A'],[90,'A-'],[87,'B+'],[83,'B'],[80,'B-'],[77,'C+'],[73,'C'],[70,'C-'],[67,'D+'],[63,'D'],[60,'D-']
];

// These rules encode only the supplied 2027–2028 CB West documents.
const SEQUENCE_RULES = {
  '2540': {text:'Academic Math 8 with D- (60%+) or Math Transition Committee approval.', any:[{id:'2825',min:60}]},
  '2915': {text:'Academic Math 8 with A- (90%+) and teacher recommendation.', any:[{id:'2825',min:90,rec:true}]},
  '2640': {text:'Academic Algebra 1A with D- (60%+) or Math Transition Committee approval.', any:[{id:'2540',min:60}]},
  '2645': {text:'Academic Algebra 1B with D- (60%+) or teacher recommendation.', any:[{id:'2640',min:60}], recommendationAlt:true},
  '2122': {text:'Accelerated Algebra 1 with C- (70%+); or Academic Algebra 1B with A- (90%+) and teacher recommendation.', any:[{id:'2915',min:70},{id:'2640',min:90,rec:true}]},
  '2415': {text:'Accelerated Algebra 1 with A- (90%+) or teacher recommendation.', any:[{id:'2915',min:90}], recommendationAlt:true},
  '2141': {text:'Academic Geometry with D- (60%+) or teacher recommendation.', any:[{id:'2645',min:60}], recommendationAlt:true},
  '2520': {text:'Accelerated Geometry with C- (70%+) or teacher recommendation; a move from Academic Algebra 2 requires A- and teacher recommendation.', any:[{id:'2122',min:70},{id:'2141',min:90,rec:true}], recommendationAltFor:['2122']},
  '2530': {text:'Advanced Geometry with B-; Honors Geometry with B-; or Accelerated Geometry with A- and teacher recommendation.', any:[{id:'2800',min:80},{id:'2415',min:80},{id:'2122',min:90,rec:true}], recommendationAltFor:['2800','2415']},
  '2541': {text:'Academic Algebra 2 or teacher recommendation.', any:[{id:'2141',min:0}], recommendationAlt:true},
  '2221': {text:'Accelerated Algebra 2 with C- (70%+) or teacher recommendation.', any:[{id:'2520',min:70}], recommendationAlt:true},
  '2110': {text:'Algebra 3/Trig with B-; Accelerated Algebra 2 with B-; or Honors Algebra 2 with C- — with teacher recommendation as listed.', any:[{id:'2221',min:80},{id:'2520',min:80},{id:'2530',min:70}], recommendationAlt:true},
  '2111': {text:'Honors Algebra 2 with B- or teacher recommendation; or Accelerated Algebra 2 with A- and teacher recommendation.', any:[{id:'2530',min:80},{id:'2520',min:90,rec:true}], recommendationAltFor:['2530']},
  '2625': {text:'Accelerated Algebra 2 with C- (70%+).', any:[{id:'2520',min:70}]},
  '2101': {text:'Honors Precalculus/Trig with C- (70%+) or Precalculus/Trig with B- (80%+).', any:[{id:'2111',min:70},{id:'2110',min:80}]},
  '2103': {text:'Calculus 1 with C- (70%+) or teacher recommendation.', any:[{id:'2101',min:70}], recommendationAlt:true},
  '2102': {text:'Honors Precalculus/Trig with B (83%+); or Precalculus/Trig with A- (90%+) and teacher recommendation.', any:[{id:'2111',min:83},{id:'2110',min:90,rec:true}]},
  '2200': {text:'AP Calculus AB with B (83%+) or teacher recommendation.', any:[{id:'2102',min:83}], recommendationAlt:true},
  '2105': {text:'AP Calculus BC with B- (80%+) or teacher recommendation.', any:[{id:'2200',min:80}], recommendationAlt:true},
  '2601': {text:'Precalculus/Trig with B (83%+) or teacher recommendation; or Honors Precalculus/Trig with B- (80%+) or teacher recommendation.', any:[{id:'2110',min:83},{id:'2111',min:80}], recommendationAlt:true},
  '2003': {text:'No prerequisite.', open:true},
  '2004': {text:'Completion of Academic Algebra 1B or Accelerated Algebra 1.', any:[{id:'2640',min:0},{id:'2915',min:0}]},
  '2000': {text:'Completion of Academic Algebra 1B or Accelerated Algebra 1.', any:[{id:'2640',min:0},{id:'2915',min:0}]},
  '2007': {text:'Accelerated Algebra 2 with B- (80%+) or teacher recommendation. The prerequisite guide also lists Honors Algebra 2.', any:[{id:'2520',min:80},{id:'2530',min:80}], recommendationAlt:true},
  '2009': {text:'Advanced Geometry with C- (70%+); or Accelerated Geometry with B- (80%+) or teacher recommendation.', any:[{id:'2800',min:70},{id:'2122',min:80}], recommendationAltFor:['2122']},
  '2005': {text:'Introduction to Java with A- (90%+); or AP Computer Science Principles with B (83%+) and Precalculus/Trig with B- (80%+); or teacher recommendation.', groups:[[{id:'2004',min:90}],[{id:'2007',min:83},{id:'2110',min:80}]], recommendationAlt:true}
};

const START_TITLES = {'2825':'Academic Math 8','2915':'Accelerated Algebra 1','2800':'Advanced Geometry'};
const state = { plan:{9:[],10:[],11:[],12:[]}, dragged:null };
const pool = document.querySelector('#builder-course-pool');
const board = document.querySelector('#year-board');
const results = document.querySelector('#sequence-results');
const builderSearch = document.querySelector('#builder-search');
const startCourse = document.querySelector('#builder-start-course');
const startGrade = document.querySelector('#builder-start-grade');
const startRec = document.querySelector('#builder-start-rec');

function esc(value) { return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])); }
function uid() { return `p${Date.now().toString(36)}${Math.random().toString(36).slice(2,7)}`; }
function course(id) { return BUILDER_COURSES.find(item => item.id === id); }
function gradeOptions(selected=83) { return GRADE_OPTIONS.map(([value,label]) => `<option value="${value}"${value===Number(selected)?' selected':''}>${label} (${value}%+)</option>`).join(''); }

function renderStartGrades() { startGrade.innerHTML = gradeOptions(startGrade.value || 90); }
function renderPool() {
  if (!pool) return;
  pool.innerHTML = BUILDER_COURSES.map(item => `<article class="pool-course" draggable="true" data-pool-id="${item.id}"><div><strong>${esc(item.title)}</strong><small>#${item.id} · ${esc(item.credit)}</small></div><div class="pool-add"><select aria-label="Grade year for ${esc(item.title)}">${item.grades.map(year=>`<option value="${year}">Grade ${year}</option>`).join('')}</select><button type="button" data-add-course="${item.id}">Add</button></div></article>`).join('');
}
function countCourses() { return Object.values(state.plan).reduce((sum,list)=>sum+list.length,0); }
function renderPlan() {
  document.querySelector('#builder-plan-count').textContent = `${countCourses()} course${countCourses()===1?'':'s'} placed`;
  [9,10,11,12].forEach(year => {
    const zone=document.querySelector(`.year-dropzone[data-year="${year}"]`);
    zone.innerHTML=state.plan[year].map((item,index)=>{
      const meta=course(item.id);
      return `<article class="plan-course" draggable="true" data-instance="${item.instance}" role="listitem"><div class="plan-course-head"><strong>${esc(meta.title)}</strong><span>#${meta.id}</span></div><div class="plan-course-controls"><label>Grade<select data-grade-for="${item.instance}">${gradeOptions(item.grade)}</select></label><label class="builder-check"><input type="checkbox" data-rec-for="${item.instance}"${item.rec?' checked':''}><span>Recommendation for this placement</span></label><div class="plan-course-actions"><button type="button" data-move-up="${item.instance}" aria-label="Move ${esc(meta.title)} earlier">↑</button><button type="button" data-move-down="${item.instance}" aria-label="Move ${esc(meta.title)} later">↓</button><button type="button" data-move-left="${item.instance}" aria-label="Move ${esc(meta.title)} to previous grade">←</button><button type="button" data-move-right="${item.instance}" aria-label="Move ${esc(meta.title)} to next grade">→</button><button class="remove-course" type="button" data-remove="${item.instance}">Remove</button></div></div><span class="transition-status" data-status-for="${item.instance}"></span></article>`;
    }).join('') || '<p class="drop-hint">Drop courses here</p>';
  });
}
function addCourse(id,year) {
  const meta=course(id); year=Number(year);
  if (!meta || !meta.grades.includes(year)) { notify(`${meta?.title || 'This course'} is not listed for grade ${year}.`); return; }
  state.plan[year].push({instance:uid(),id,grade:83,rec:false}); renderPlan();
}
function findInstance(instance) {
  for (const year of [9,10,11,12]) { const index=state.plan[year].findIndex(item=>item.instance===instance); if(index>=0) return {year,index,item:state.plan[year][index]}; }
}
function moveInstance(instance,targetYear,targetIndex=null) {
  const found=findInstance(instance); if(!found) return;
  const meta=course(found.item.id); targetYear=Number(targetYear);
  if(!meta.grades.includes(targetYear)){notify(`${meta.title} is not offered for grade ${targetYear}.`);return;}
  state.plan[found.year].splice(found.index,1);
  const list=state.plan[targetYear]; list.splice(targetIndex==null?list.length:Math.max(0,targetIndex),0,found.item); renderPlan();
}
function notify(text) {
  const toast=document.querySelector('#site-toast'); if(!toast)return; toast.textContent=text;toast.classList.add('is-visible');clearTimeout(notify.timer);notify.timer=setTimeout(()=>toast.classList.remove('is-visible'),2800);
}

function priorRecords(untilYear,untilIndex) {
  const records=[{id:startCourse.value,grade:Number(startGrade.value),rec:startRec.checked,title:START_TITLES[startCourse.value],year:8}];
  for(const year of [9,10,11,12]){
    if(year>untilYear)break;
    state.plan[year].forEach((item,index)=>{if(year<untilYear||index<untilIndex)records.push({...item,title:course(item.id).title,year});});
  }
  return records;
}
function matchCondition(condition,records,targetRec) {
  const found=[...records].reverse().find(item=>item.id===condition.id);
  if(!found)return false;
  return found.grade>=condition.min && (!condition.rec||targetRec);
}
function validateItem(item,year,index) {
  const meta=course(item.id); const rule=SEQUENCE_RULES[item.id]; const records=priorRecords(year,index);
  if(!meta.grades.includes(year))return {valid:false,message:`${meta.title} is listed for grades ${meta.grades.join(', ')}, not grade ${year}.`};
  if(!rule)return {valid:false,message:`No documented prerequisite rule is available for ${meta.title}. Confirm with a counselor.`};
  if(rule.open)return {valid:true,message:`${meta.title}: no prerequisite is listed.`};
  if(rule.recommendationAlt&&item.rec)return {valid:true,message:`${meta.title}: teacher recommendation satisfies the documented alternate route.`};
  if(rule.groups){
    if(rule.groups.some(group=>group.every(condition=>matchCondition(condition,records,item.rec))))return {valid:true,message:`${meta.title}: documented prerequisite satisfied.`};
  }
  if(rule.any){
    for(const condition of rule.any){
      const found=[...records].reverse().find(record=>record.id===condition.id);
      if(found && found.grade>=condition.min && (!condition.rec||item.rec))return {valid:true,message:`${meta.title}: valid after ${found.title} with ${found.grade}%${condition.rec?' and recommendation':''}.`};
      if(found && rule.recommendationAltFor?.includes(condition.id) && item.rec)return {valid:true,message:`${meta.title}: teacher recommendation satisfies the alternate route from ${found.title}.`};
    }
  }
  return {valid:false,message:`${meta.title}: prerequisite not satisfied. Required: ${rule.text}`};
}
function verifyPlan() {
  const validations=[];
  for(const year of [9,10,11,12])state.plan[year].forEach((item,index)=>validations.push({item,year,...validateItem(item,year,index)}));
  document.querySelectorAll('.plan-course').forEach(card=>card.classList.remove('is-valid','is-invalid'));
  validations.forEach(result=>{
    const card=document.querySelector(`[data-instance="${result.item.instance}"]`); card?.classList.add(result.valid?'is-valid':'is-invalid');
    const status=card?.querySelector(`[data-status-for="${result.item.instance}"]`); if(status){status.className=`transition-status ${result.valid?'valid':'invalid'}`;status.textContent=result.valid?'Valid transition':'Needs attention';}
  });
  if(!validations.length){results.innerHTML='<div class="empty-validation"><span>→</span><div><h3>Add courses before validating.</h3><p>The starting course alone is not a four-year sequence.</p></div></div>';return;}
  const invalid=validations.filter(item=>!item.valid);
  results.innerHTML=`<div class="validation-summary"><span>${invalid.length?'!':'✓'}</span><div><h3>${invalid.length?`${invalid.length} transition${invalid.length===1?'':'s'} need attention.`:'Every documented transition is valid.'}</h3><p>${invalid.length?'Review the explanations below and adjust the plan.':'The ordered plan satisfies the prerequisites encoded from the supplied district documents.'}</p></div></div><ul class="validation-list">${validations.map(item=>`<li class="${item.valid?'valid':'invalid'}"><strong>Grade ${item.year}: ${esc(course(item.item.id).title)}</strong><br>${esc(item.message)}</li>`).join('')}</ul>`;
}

function serializePlan() { return {v:1,start:{id:startCourse.value,grade:Number(startGrade.value),rec:startRec.checked},plan:state.plan}; }
function encodePlan(data) { return btoa(unescape(encodeURIComponent(JSON.stringify(data)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); }
function decodePlan(value) { return JSON.parse(decodeURIComponent(escape(atob(value.replace(/-/g,'+').replace(/_/g,'/'))))); }
async function sharePlan() {
  const url=new URL(location.href);url.search='';url.searchParams.set('plan',encodePlan(serializePlan()));
  const data={title:'CB West four-year mathematics plan',text:'Open this shareable CB West mathematics sequence.',url:url.toString()};
  try{if(navigator.share)await navigator.share(data);else if(navigator.clipboard)await navigator.clipboard.writeText(data.url);else{const input=document.createElement('textarea');input.value=data.url;document.body.append(input);input.select();document.execCommand('copy');input.remove();}notify('Shareable plan link copied.');}catch(error){if(error.name!=='AbortError')notify('Use the address bar to copy this plan link.');}
}
function loadSharedPlan() {
  const params=new URLSearchParams(location.search); const encoded=params.get('plan');
  if(encoded){try{const data=decodePlan(encoded);if(data?.plan){state.plan={9:data.plan[9]||[],10:data.plan[10]||[],11:data.plan[11]||[],12:data.plan[12]||[]};startCourse.value=data.start?.id||'2825';startGrade.value=data.start?.grade||90;startRec.checked=Boolean(data.start?.rec);notify('Shared four-year plan loaded.');}}catch{notify('This shared plan link could not be read.');}}
  const add=params.get('add');if(add&&course(add)){const preferred=course(add).grades[0];addCourse(add,preferred);}
}

pool?.addEventListener('click',event=>{const button=event.target.closest('[data-add-course]');if(!button)return;const card=button.closest('.pool-course');addCourse(button.dataset.addCourse,card.querySelector('select').value);});
pool?.addEventListener('dragstart',event=>{const card=event.target.closest('[data-pool-id]');if(card){state.dragged={type:'pool',id:card.dataset.poolId};event.dataTransfer.effectAllowed='copy';}});
board?.addEventListener('dragstart',event=>{const card=event.target.closest('[data-instance]');if(card){state.dragged={type:'plan',instance:card.dataset.instance};event.dataTransfer.effectAllowed='move';}});
board?.addEventListener('dragover',event=>{event.preventDefault();event.target.closest('.year-dropzone')?.classList.add('is-over');});
board?.addEventListener('dragleave',event=>event.target.closest('.year-dropzone')?.classList.remove('is-over'));
board?.addEventListener('drop',event=>{event.preventDefault();document.querySelectorAll('.year-dropzone').forEach(z=>z.classList.remove('is-over'));const zone=event.target.closest('.year-dropzone');if(!zone||!state.dragged)return;const year=Number(zone.dataset.year);const targetCard=event.target.closest('[data-instance]');const index=targetCard?[...zone.querySelectorAll('[data-instance]')].indexOf(targetCard):null;if(state.dragged.type==='pool')addCourse(state.dragged.id,year);else moveInstance(state.dragged.instance,year,index);state.dragged=null;});
board?.addEventListener('change',event=>{if(event.target.matches('[data-grade-for]')){const found=findInstance(event.target.dataset.gradeFor);if(found)found.item.grade=Number(event.target.value);}if(event.target.matches('[data-rec-for]')){const found=findInstance(event.target.dataset.recFor);if(found)found.item.rec=event.target.checked;}});
board?.addEventListener('click',event=>{let button=event.target.closest('button');if(!button)return;const instance=button.dataset.remove||button.dataset.moveUp||button.dataset.moveDown||button.dataset.moveLeft||button.dataset.moveRight;if(!instance)return;const found=findInstance(instance);if(!found)return;if(button.dataset.remove){state.plan[found.year].splice(found.index,1);renderPlan();return;}if(button.dataset.moveUp&&found.index>0)moveInstance(instance,found.year,found.index-1);if(button.dataset.moveDown&&found.index<state.plan[found.year].length-1)moveInstance(instance,found.year,found.index+1);if(button.dataset.moveLeft&&found.year>9)moveInstance(instance,found.year-1);if(button.dataset.moveRight&&found.year<12)moveInstance(instance,found.year+1);});
builderSearch?.addEventListener('input',()=>{const q=builderSearch.value.trim().toLowerCase();document.querySelectorAll('.pool-course').forEach(card=>card.hidden=!card.textContent.toLowerCase().includes(q));});
document.querySelector('#builder-clear')?.addEventListener('click',()=>{state.plan={9:[],10:[],11:[],12:[]};renderPlan();results.innerHTML='<div class="empty-validation"><span>✓</span><div><h3>Ready when you are.</h3><p>Place courses in the plan, then select “Verify prerequisites.”</p></div></div>';});
document.querySelector('#builder-verify')?.addEventListener('click',verifyPlan);
document.querySelector('#builder-share')?.addEventListener('click',sharePlan);

renderStartGrades();renderPool();loadSharedPlan();renderPlan();
