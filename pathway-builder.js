const SIM=window.CBWestSimulator,YEARS=[9,10,11,12],GRADES=[[97,'A+'],[93,'A'],[90,'A-'],[87,'B+'],[83,'B'],[80,'B-'],[77,'C+'],[73,'C'],[70,'C-'],[67,'D+'],[63,'D'],[60,'D-']];
const state={plan:{9:[],10:[],11:[],12:[]},view:'standard',dragged:null,openEditor:null,eligibleSnapshot:new Set(),libraryInitialized:false,pendingChange:null};
const pool=document.querySelector('#builder-course-pool'),board=document.querySelector('#block-board'),results=document.querySelector('#sequence-results'),startCourse=document.querySelector('#builder-start-course'),startGrade=document.querySelector('#builder-start-grade'),startRec=document.querySelector('#builder-start-rec');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),uid=()=>`b${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,opts=(v=83)=>GRADES.map(([n,l])=>`<option value="${n}"${n===+v?' selected':''}>${l} (${n}%+)</option>`).join(''),start=()=>({id:startCourse.value,grade:+startGrade.value,rec:startRec.checked});
function note(t){const x=document.querySelector('#site-toast');x.textContent=t;x.classList.add('is-visible');clearTimeout(note.t);note.t=setTimeout(()=>x.classList.remove('is-visible'),2400);if(/cannot|violates|occupied|required|must|no valid|earlier|missing/i.test(t)){board?.classList.remove('invalid-return');void board?.offsetWidth;board?.classList.add('invalid-return');setTimeout(()=>board?.classList.remove('invalid-return'),220)}}
function libraryOptionCard(option,group,newly=false,disabled=false){
  const c=option.course,year=option.year||c.grades[0],why=option.why||SIM.rules[c.id]?.text||'Complete the published prerequisite first.';
  const years=c.grades.filter(y=>!option.year||y>=option.year);
  return `<article class="pool-course simulator-pool-course${newly?' is-newly-eligible':''}${disabled?' is-not-eligible':''}" ${disabled?'':`draggable="true"`} data-pool-id="${c.id}"><div class="pool-course-copy"><span>${esc(group)}</span><strong>${esc(c.title)}</strong><small>#${c.id} · ${c.weeks} weeks · ${esc(c.credit)}</small><button type="button" class="library-why" data-library-why="${c.id}" aria-expanded="false" aria-controls="library-why-${c.id}">Why is this available?</button><div class="library-why-panel" id="library-why-${c.id}" hidden>${esc(why)}</div></div><div class="pool-add">${disabled?'<span class="eligibility-lock">Not Yet Eligible</span>':`<select aria-label="Grade for ${esc(c.title)}">${years.map(y=>`<option value="${y}"${y===year?' selected':''}>Grade ${y}</option>`).join('')}</select><button type="button" data-add="${c.id}">Add</button>`}</div></article>`;
}
function renderPool(){
  const q=(document.querySelector('#builder-search')?.value||'').trim().toLowerCase(),b=SIM.classifyOptions(state.plan,start(),state.view),eligible=[...b.now,...b.later].filter(o=>o.year);
  eligible.sort((a,b)=>(a.year-b.year)||((SIM.MATH_LEVEL[a.course.id]||99)-(SIM.MATH_LEVEL[b.course.id]||99))||(a.course.type==='cs'?1:-1));
  const recommendedSource=state.view==='accelerated'?[...b.doubling,...eligible]:eligible,recommended=[];
  for(const option of recommendedSource)if(!recommended.some(x=>x.course.id===option.course.id)&&recommended.length<3)recommended.push(option);
  const recommendedIds=new Set(recommended.map(o=>o.course.id)),rest=eligible.filter(o=>!recommendedIds.has(o.course.id)),doubling=b.doubling.filter(o=>!recommendedIds.has(o.course.id));
  const current=new Set([...eligible,...b.doubling].map(o=>o.course.id)),isNew=id=>state.libraryInitialized&&!state.eligibleSnapshot.has(id)&&current.has(id),match=o=>!q||`${o.course.title} ${o.course.id}`.toLowerCase().includes(q);
  const groups=[['Recommended Next',recommended.filter(match),false],['Eligible',rest.filter(match),false],['Eligible Through Doubling',doubling.filter(match),false]];
  let html=groups.map(([label,items,disabled])=>`<section class="library-group"><h4>${label}<span>${items.length}</span></h4>${items.length?items.map(o=>libraryOptionCard(o,label,isNew(o.course.id),disabled)).join(''):'<p class="library-empty">No courses in this category.</p>'}</section>`).join('');
  const notYet=(b.notYet||[]).filter(match);
  html+=`<details class="library-group library-not-yet"><summary>Not Yet Eligible <span>${notYet.length}</span></summary>${notYet.length?notYet.map(o=>libraryOptionCard(o,'Not Yet Eligible',false,true)).join(''):'<p class="library-empty">No additional courses are waiting on prerequisites.</p>'}</details>`;
  pool.innerHTML=html;state.eligibleSnapshot=current;state.libraryInitialized=true;
}
const courseCredits=i=>SIM.get(i.id)?.credits||0;
const fmtCredit=n=>Number.isInteger(Number(n))?String(Number(n)):String(Number(n).toFixed(1)).replace(/^0/,'');
function creditAllocation(){
  let remainingCs=1;const byGrade={};
  for(const y of YEARS){let math=0,cs=0,total=0;for(const item of state.plan[y]||[]){const c=SIM.get(item.id);if(!c)continue;total+=c.credits;if(c.type==='cs')cs+=c.credits;else if(c.mathEligible)math+=c.credits}const appliedCs=Math.min(remainingCs,cs);remainingCs-=appliedCs;byGrade[y]={math,cs,total,appliedCs,eligible:math+appliedCs};}
  return{byGrade,...SIM.creditSummary(state.plan)};
}
const gradeMathCredits=y=>creditAllocation().byGrade[y].eligible;
const totalMathCredits=()=>creditAllocation().mathGraduationCredits;
function card(i){const c=SIM.get(i.id),last=SIM.end(i),open=state.openEditor===i.instance;return `<article class="lane-course duration-${c.weeks}${open?' has-open-editor':''}" draggable="true" data-instance="${i.instance}" style="--start:${i.start};--span:${c.blocks}"><div class="lane-course-main"><span>${c.weeks} weeks · MP${i.start}${last>i.start?`–${last}`:''}</span><strong>${esc(c.title)}</strong><small class="lane-status" data-status="${i.instance}"></small></div><button class="lane-edit-button" type="button" data-edit="${i.instance}" aria-expanded="${open}" aria-controls="editor-${i.instance}">${open?'Close':'Edit'}</button></article>`}
function editorPanel(i){const c=SIM.get(i.id);return `<section class="schedule-editor-row" id="editor-${i.instance}" data-editor-for="${i.instance}" aria-label="Edit ${esc(c.title)}"><div class="schedule-editor-head"><div><span>Edit course</span><strong>${esc(c.title)}</strong><small>${c.weeks} weeks · MP${i.start}${SIM.end(i)>i.start?`–${SIM.end(i)}`:''}</small></div><button type="button" data-close-editor="${i.instance}" aria-label="Close editor for ${esc(c.title)}">Close ×</button></div><div class="schedule-editor-controls"><label><span>Expected Grade</span><select data-grade="${i.instance}">${opts(i.grade)}</select></label><label class="schedule-editor-rec"><input type="checkbox" data-rec="${i.instance}"${i.rec?' checked':''}><span>Teacher recommendation documented</span></label><div class="schedule-editor-actions"><button type="button" data-earlier="${i.instance}">← Move earlier</button><button type="button" data-later="${i.instance}">Move later →</button><button type="button" data-remove="${i.instance}">Remove course</button></div></div></section>`}
function renderBoard(){board.innerHTML=YEARS.map(y=>{const openItem=(state.plan[y]||[]).find(i=>i.instance===state.openEditor);return `<section class="schedule-year single-lane${openItem?' has-editor-open':''}"><header><div><span>Year ${y-8}</span><h3>Grade ${y}</h3></div><small>${fmtCredit(gradeMathCredits(y))} Math Credit${gradeMathCredits(y)===1?'':'s'} Scheduled</small></header><div class="semester-bands"><span>Semester 1</span><span>Semester 2</span></div><div class="mp-head"><span>MP1</span><span>MP2</span><span>MP3</span><span>MP4</span></div><div class="track-grid single-track">${[1,2,3,4].map(mp=>`<div class="mp-cell" data-year="${y}" data-start="${mp}" aria-label="Grade ${y} marking period ${mp}"></div>`).join('')}${(state.plan[y]||[]).map(card).join('')}</div>${openItem?editorPanel(openItem):''}</section>`}).join('');document.querySelector('#builder-plan-count').textContent=`${fmtCredit(totalMathCredits())} of 4 Minimum Math Credits Scheduled · ${Object.values(state.plan).flat().length} Course${Object.values(state.plan).flat().length===1?'':'s'}`;renderCapacity();renderMp1Opportunities()}
function renderCapacity(){
  const credits=creditAllocation(),total=credits.mathGraduationCredits,pct=Math.min(100,total/4*100),remaining=Math.max(0,4-total),satisfied=total>=4;
  document.querySelector('#builder-plan-count').textContent=satisfied?`${fmtCredit(total)} Math-Graduation Credits Planned · 4.0-Credit Minimum Satisfied`:`${fmtCredit(total)} of 4.0 Math-Graduation Credits Planned · ${fmtCredit(remaining)} Remaining`;
  document.querySelector('#capacity-summary').innerHTML=`<article class="overall-credit-progress"><div><span>Graduation Progress</span><strong>${satisfied?'4.0-Credit Minimum Satisfied':`${fmtCredit(total)} of 4.0 Math-Graduation Credits Planned`}</strong></div><div class="credit-progress-track" role="progressbar" aria-label="Mathematics graduation credit progress" aria-valuemin="0" aria-valuemax="4" aria-valuenow="${Math.min(4,total)}" aria-valuetext="${satisfied?`Minimum satisfied; ${fmtCredit(total)} eligible credits planned`:`${fmtCredit(total)} of 4.0 eligible credits planned; ${fmtCredit(remaining)} remaining`}"><i style="width:${pct}%"></i></div><small>${satisfied?`${fmtCredit(total)} Eligible Credits Planned in Total`:`${fmtCredit(remaining)} Eligible Credit${remaining===1?'':'s'} Remaining`} · Computer Science contribution capped at 1.0</small></article>${YEARS.map(y=>{const c=credits.byGrade[y];return `<article class="grade-credit-summary"><strong>Grade ${y}</strong><span>${fmtCredit(c.eligible)} Math-Eligible · ${fmtCredit(c.total)} Total Planned</span></article>`}).join('')}<article class="credit-policy-note"><strong>Credit policy</strong><span>${fmtCredit(credits.mathCourseCredits)} mathematics course credits + ${fmtCredit(credits.appliedCsCredits)} of ${fmtCredit(credits.csCredits)} Computer Science credits applied. SAT/ACT Math Prep is elective credit only.</span></article>`;
}
function renderMp1Opportunities(){
  const host=document.querySelector('#mp1-opportunities');if(!host)return;
  const cards=[];
  for(const year of YEARS){const calc=(state.plan[year]||[]).find(i=>SIM.get(i.id)?.type==='apcalc'&&i.start===2);if(!calc)continue;const mp1={id:'2003',instance:'probe',year,start:1};if(SIM.conflicts(state.plan,mp1).length)continue;const records=SIM.recordsBefore(state.plan,start(),year,1),eligible=SIM.courses.filter(c=>c.type==='cs'&&c.weeks===9&&!state.plan[year].some(i=>i.id===c.id)).filter(c=>SIM.prereq(c.id,records,false).ok);if(!eligible.length)continue;cards.push(`<article><div><span>Grade ${year} · MP1 Opportunity</span><strong>Computer Science Before ${esc(SIM.get(calc.id).title)}</strong><p>MP1 is open. A 9-week Computer Science course can run before ${esc(SIM.get(calc.id).title)} occupies MP2–MP4.</p></div><div class="mp1-option-actions">${eligible.map(c=>`<button type="button" data-opportunity-add="${c.id}" data-year="${year}">${esc(c.title)}</button>`).join('')}<a href="computer-science.html">View Computer Science Courses</a></div></article>`)}
  host.innerHTML=cards.length?`<div class="mp1-opportunity-head"><span>Scheduling Opportunity</span><strong>Use an Open MP1 Before AP Calculus</strong></div>${cards.join('')}`:'';host.hidden=!cards.length;
}
function eligibleIds(plan=state.plan){const b=SIM.classifyOptions(plan,start(),state.view==='standard'?'all':state.view);return new Set([...b.now,...b.later,...b.doubling].filter(o=>o.year).map(o=>o.course.id))}
function requestedPlacement(year,startMp=null){
  const targetYear=Number(year),targetStart=startMp===null||startMp===undefined?null:Number(startMp);
  return {year:targetYear,start:Number.isInteger(targetStart)&&targetStart>=1&&targetStart<=4?targetStart:null};
}
function previewImpact(id,year,startMp=null){
  const requested=requestedPlacement(year,startMp),c=SIM.get(id),fit=requested.start!==null?{start:requested.start}:SIM.firstFit(state.plan,c,requested.year);if(!c||!fit)return null;
  const before=eligibleIds(),clone=JSON.parse(JSON.stringify(state.plan)),item={instance:'preview',id,year:requested.year,start:fit.start,grade:83,rec:false};clone[requested.year].push(item);
  const after=eligibleIds(clone),unlocked=[...after].filter(x=>!before.has(x)).map(x=>SIM.get(x)?.title).filter(Boolean);
  return {course:c,year:requested.year,start:fit.start,end:SIM.end(item),unlocked};
}
function requestAdd(id,year,startMp=null){
  const requested=requestedPlacement(year,startMp),impact=previewImpact(id,requested.year,requested.start);if(!impact)return add(id,requested.year,requested.start);
  const dialog=document.querySelector('#impact-dialog'),message=document.querySelector('#impact-message');if(!dialog||!dialog.showModal)return add(id,requested.year,requested.start);
  const unlock=impact.unlocked.length?`<p><strong>May unlock later:</strong> ${impact.unlocked.map(esc).join(', ')}.</p>`:'<p>This change does not immediately unlock another course, but it changes available schedule capacity.</p>';
  message.innerHTML=`<p><strong>${esc(impact.course.title)}</strong> will be placed in Grade ${impact.year}, MP${impact.start}${impact.end>impact.start?`–MP${impact.end}`:''}.</p>${unlock}<p>Confirm the change after reviewing its timing and prerequisite impact.</p>`;
  state.pendingChange={id,year:requested.year,startMp:requested.start};dialog.showModal();document.querySelector('#impact-confirm')?.focus();
}
function instructionalGuidance(result){
  const course=result.item?SIM.get(result.item.id):null,name=course?.title||(result.pairing?`Grade ${result.year} pairing`:'Plan requirement'),issues=result.issues||[];
  return issues.map(issue=>{
    if(/27 weeks and must occupy MP2–MP4/.test(issue))return `${name}: AP Calculus AB and BC must run from MP2 through MP4. Move the course to begin in MP2 and leave MP1 open or use MP1 for an eligible 9-week Computer Science course.`;
    if(/18 weeks and must occupy Semester 1/.test(issue))return `${name}: an 18-week course must occupy MP1–MP2 or MP3–MP4. Move it to the start of Semester 1 or Semester 2.`;
    if(/Single-lane collision with/.test(issue))return `${name}: the selected marking periods overlap another course. Move one course to an open semester or a different grade.`;
    if(/earlier than the completed starting course/.test(issue))return `${name}: this course is below the student's completed sequence level. Remove it and select a course at or above the current level.`;
    if(/^Required:/.test(issue)){
      const requirement=issue.replace(/^Required:\s*/,'');
      if(course?.id==='2110'&&/Algebra 3\/Trig/.test(requirement))return `${name}: the prerequisite is not yet complete. Complete Algebra 3/Trig with at least a B- before scheduling Precalculus when using that route; the documented Accelerated or Honors Algebra 2 routes may also qualify.`;
      return `${name}: prerequisite not met. Complete ${requirement.replace(/\.$/,'')} before this course, or document a listed teacher-recommendation route where applicable.`;
    }
    if(/must occupy Semester 1/.test(issue)||/must follow Algebra 1A/.test(issue))return `${name}: ${issue} Schedule Academic Algebra 1A in MP1–MP2 and Academic Algebra 1B in MP3–MP4.`;
    if(/may pair only/.test(issue))return `${name}: ${issue} Remove the standard mathematics pairing; only AP Statistics or Computer Science may accompany AP Calculus when timing fits.`;
    if(/not listed for grade/.test(issue))return `${name}: ${issue} Move the course to a listed grade level.`;
    return `${name}: ${issue} Adjust the course order, timing, or prerequisite before verifying again.`;
  }).join(' ')
}
function add(id,year,startMp=null){const c=SIM.get(id),requested=requestedPlacement(year,startMp);year=requested.year;startMp=requested.start;if(SIM.isBackwardCourse(id,start(),state.plan)){note(`${c?.title||'This course'} is earlier than the completed starting course and cannot be added.`);return false}if(!c?.grades.includes(year)){note('Course is not listed for that grade.');return false}const mandatory=SIM.academicGrade9PairStatus(state.plan,start());if(mandatory.required&&!mandatory.ok){if(!mandatory.a&&id==='2540'){year=9;startMp=1}else if(mandatory.a&&!mandatory.b&&id==='2640'){year=9;startMp=3}else{note(!mandatory.a?'Academic Algebra 1A must be placed in Grade 9 Semester 1 before other courses.':'Academic Algebra 1B must follow in Grade 9 Semester 2 before other courses are added.');return false}}const f=startMp!==null?{start:startMp}:SIM.firstFit(state.plan,c,year);if(!f||!SIM.allowedStarts(c).includes(f.start)){note(c.weeks===18?'18-week courses must begin in MP1 or MP3.':c.type==='apcalc'?'AP Calculus must begin in MP2.':'No valid space is available.');return false}const item={instance:uid(),id,year,start:f.start,grade:83,rec:Object.values(state.plan).flat().length===0&&Boolean(start().rec)};if(SIM.conflicts(state.plan,item).length){note('That marking-period space is occupied.');return false}state.plan[year].push(item);persist();renderBoard();renderPool();return true}
function find(x){for(const y of YEARS){const index=state.plan[y].findIndex(i=>i.instance===x);if(index>=0)return{year:y,index,item:state.plan[y][index]}}}
function move(x,y,s){const f=find(x),c=SIM.get(f.item.id);if(SIM.requiresAcademicGrade9Pair(start())&&((f.item.id==='2540'&&(+y!==9||+s!==1))||(f.item.id==='2640'&&(+y!==9||+s!==3)))){note('The required Grade 9 Algebra 1A → Algebra 1B sequence cannot be moved out of Semester 1 then Semester 2.');return}const n={...f.item,year:+y,start:+s};if(!c.grades.includes(+y)||!SIM.allowedStarts(c).includes(+s)||SIM.conflicts(state.plan,n,x).length){note('That move violates duration, semester, or collision rules.');return}state.plan[f.year].splice(f.index,1);state.plan[y].push(n);persist();renderBoard();renderPool()}
function resolveDropCell(event){
  const target=event.target instanceof Element?event.target:null;
  const direct=target?.closest('.mp-cell');
  if(direct&&board.contains(direct))return direct;
  const point=document.elementFromPoint?.(Number(event.clientX)||0,Number(event.clientY)||0);
  const pointCell=point?.closest?.('.mp-cell');
  if(pointCell&&board.contains(pointCell))return pointCell;
  const grid=point?.closest?.('.track-grid')||target?.closest?.('.track-grid');
  if(!grid||!board.contains(grid))return null;
  const rect=grid.getBoundingClientRect();
  if(!rect.width||event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)return null;
  const mp=Math.min(4,Math.max(1,Math.floor((event.clientX-rect.left)/(rect.width/4))+1));
  return grid.querySelector(`.mp-cell[data-start="${mp}"]`);
}
function markDropCell(event){document.querySelectorAll('.mp-cell.is-over').forEach(x=>x.classList.remove('is-over'));const cell=resolveDropCell(event);cell?.classList.add('is-over');return cell}
function verify(){const v=SIM.validate(state.plan,start());document.querySelectorAll('.lane-course').forEach(x=>x.classList.remove('is-valid','is-invalid'));for(const r of v.filter(x=>x.item)){const c=document.querySelector(`[data-instance="${r.item.instance}"]`);c?.classList.add(r.ok?'is-valid':'is-invalid');const status=c?.querySelector('[data-status]');if(status){const earlier=(state.plan[r.year]||[]).some(o=>o.instance!==r.item.instance&&SIM.end(o)<r.item.start);status.textContent=r.ok?(earlier?'Valid sequential placement':'Valid prerequisite and timing'):instructionalGuidance(r)}}const bad=v.filter(x=>!x.ok);results.innerHTML=`<div class="validation-summary"><span>${bad.length?'!':'✓'}</span><div><h3>${bad.length?`${bad.length} plan issue${bad.length===1?'':'s'} need attention.`:'Prerequisites and scheduling are valid.'}</h3><p>${bad.length?'Use the course-specific guidance below to correct the plan.':'The plan satisfies published prerequisites and the stated local scheduling assumptions.'}</p></div></div><ul class="validation-list">${v.map(r=>`<li class="${r.ok?'valid':'invalid'}"><strong>${r.item?SIM.get(r.item.id).title:r.pairing?`Grade ${r.year} Pairing`:`Grade ${r.year} Requirement`}</strong><br>${esc(r.ok?'Valid placement.':instructionalGuidance(r))}</li>`).join('')}</ul>`;return v}
const STORAGE_KEY='cbwest-math-pathway-plan-v4';
const SHARE_VERSION=4;
const MAX_SHARE_CHARS=12000;
function serialize(){return{v:3,start:start(),view:state.view,plan:state.plan}}
function compactPlan(){
  const profile=start();
  const mode=state.view==='accelerated'?'a':state.view==='all'?'x':'s';
  const p={};
  for(const year of YEARS)p[year]=(state.plan[year]||[]).map(item=>[String(item.id),Number(item.start),Number(item.grade)||83,item.rec?1:0]);
  return{v:SHARE_VERSION,s:[String(profile.id),Number(profile.grade)||90,profile.rec?1:0],m:mode,p};
}
function bytesToBase64Url(bytes){
  let binary='';
  for(let i=0;i<bytes.length;i+=0x8000)binary+=String.fromCharCode(...bytes.subarray(i,i+0x8000));
  return btoa(binary).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function base64UrlToBytes(value){
  if(typeof value!=='string'||!value||value.length>MAX_SHARE_CHARS||!/^[A-Za-z0-9_-]+$/.test(value))throw new Error('Invalid share data.');
  const padded=value.replace(/-/g,'+').replace(/_/g,'/')+'==='.slice((value.length+3)%4);
  const binary=atob(padded);
  return Uint8Array.from(binary,ch=>ch.charCodeAt(0));
}
function encode(data=compactPlan()){return bytesToBase64Url(new TextEncoder().encode(JSON.stringify(data)))}
function decode(value){
  const bytes=base64UrlToBytes(value);
  try{return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes))}
  catch(error){
    // Compatibility with v3 links produced by earlier releases.
    const binary=String.fromCharCode(...bytes);
    return JSON.parse(decodeURIComponent(Array.from(binary,ch=>`%${ch.charCodeAt(0).toString(16).padStart(2,'0')}`).join('')));
  }
}
function expandPlan(data){
  if(!data||typeof data!=='object')throw new Error('Plan data is missing.');
  if(Number(data.v)===SHARE_VERSION){
    const mode=data.m==='a'?'accelerated':data.m==='x'?'all':'standard';
    const s=Array.isArray(data.s)?data.s:[];
    const plan={9:[],10:[],11:[],12:[]};
    for(const year of YEARS){
      const rows=Array.isArray(data.p?.[year])?data.p[year].slice(0,32):[];
      plan[year]=rows.map(row=>({id:String(row?.[0]||''),start:Number(row?.[1]),grade:Number(row?.[2])||83,rec:Boolean(row?.[3])}));
    }
    return{start:{id:String(s[0]||'2825'),grade:Number(s[1])||90,rec:Boolean(s[2])},view:mode,plan};
  }
  // v3 compatibility: retain the original object shape while discarding executable/prototype data.
  return{start:data.start||{},view:data.view,plan:data.plan||{}};
}
function safeProfile(profile={}){
  const id=Object.prototype.hasOwnProperty.call(SIM.starts,String(profile.id))?String(profile.id):'2825';
  const grade=Math.max(0,Math.min(100,Number(profile.grade)||90));
  return{id,grade,rec:Boolean(profile.rec)};
}
function applyPlanData(raw,{announce=false}={}){
  const data=expandPlan(raw),profile=safeProfile(data.start);
  startCourse.value=profile.id;startGrade.value=String(profile.grade);startRec.checked=profile.rec;
  state.view=['standard','accelerated','all'].includes(data.view)?data.view:'standard';
  state.plan={9:[],10:[],11:[],12:[]};state.openEditor=null;
  for(const year of YEARS){
    const rows=Array.isArray(data.plan?.[year])?data.plan[year].slice(0,32):[];
    for(const rawItem of rows){
      const c=SIM.get(String(rawItem?.id||''));
      if(!c||!c.grades.includes(year))continue;
      const allowed=SIM.allowedStarts(c);if(!allowed.length)continue;
      const requested=Number(rawItem.start),slot=allowed.includes(requested)?requested:allowed[0];
      const item={instance:uid(),id:c.id,year,start:slot,grade:Math.max(0,Math.min(100,Number(rawItem.grade)||83)),rec:Boolean(rawItem.rec)};
      if(!SIM.conflicts(state.plan,item).length)state.plan[year].push(item);
    }
  }
  if(announce)note('Shared marking-period plan loaded.');
  return true;
}
function persist(){
  try{localStorage.setItem(STORAGE_KEY,JSON.stringify(compactPlan()))}catch(error){/* Storage may be unavailable in private/local-file contexts. */}
}
function load(){
  const q=new URLSearchParams(location.search).get('plan');
  if(q){
    try{applyPlanData(decode(q),{announce:true});persist();return}
    catch(error){note('This plan link could not be read. Your saved plan was not changed.');return}
  }
  try{const saved=localStorage.getItem(STORAGE_KEY);if(saved)applyPlanData(JSON.parse(saved))}catch(error){/* Ignore unavailable or corrupt local storage. */}
}
function createShareUrl(){
  const url=new URL(location.href);url.search='';url.hash='';url.searchParams.set('plan',encode(compactPlan()));
  const value=url.toString();
  if(value.length>4096)throw new Error('The plan is too large to share safely.');
  return value;
}
async function copyText(value){
  if(window.isSecureContext&&navigator.clipboard?.writeText){try{await navigator.clipboard.writeText(value);return true}catch(error){/* Fall through. */}}
  const field=document.createElement('textarea');field.value=value;field.setAttribute('readonly','');field.style.cssText='position:fixed;left:-9999px;top:0;opacity:0';document.body.append(field);field.focus();field.select();field.setSelectionRange(0,field.value.length);
  let copied=false;try{copied=Boolean(document.execCommand?.('copy'))}catch(error){copied=false}field.remove();return copied;
}
function manualShare(value){
  let dialog=document.querySelector('#share-plan-dialog');
  if(!dialog){
    dialog=document.createElement('dialog');dialog.id='share-plan-dialog';dialog.className='impact-dialog';dialog.innerHTML='<div class="impact-dialog-head"><p class="eyebrow">Share Plan</p><h2>Copy this plan link</h2></div><p>Automatic clipboard access is unavailable. Select the link and press Ctrl+C.</p><label><span class="sr-only">Shareable plan link</span><textarea readonly rows="5" style="width:100%"></textarea></label><div class="impact-dialog-actions"><button type="button" data-close-share>Close</button></div>';document.body.append(dialog);dialog.querySelector('[data-close-share]').addEventListener('click',()=>dialog.close());
  }
  const field=dialog.querySelector('textarea');field.value=value;dialog.showModal?.();field.focus();field.select();
}
async function share(){
  try{
    const value=createShareUrl();
    document.querySelector('#builder-share')?.setAttribute('data-last-share-url',value);
    const copied=await copyText(value);
    if(copied)note('Compact shareable plan link copied.');else{manualShare(value);note('Select and copy the shareable plan link.');}
  }catch(error){note(error.message||'A share link could not be created safely.');}
}
function buildPdfReport(){
  const profile=start(),credits=creditAllocation(),validation=SIM.validate(state.plan,profile),bad=validation.filter(result=>!result.ok),options=SIM.classifyOptions(state.plan,profile,'all');
  const optional=[...options.now,...options.later,...options.doubling].filter(option=>option.year).slice(0,8).map(option=>`${option.course.title} - earliest Grade ${option.year}${options.doubling.includes(option)?' through a sequential double-up':''}`);
  return{
    generatedOn:new Intl.DateTimeFormat('en-US',{year:'numeric',month:'long',day:'numeric'}).format(new Date()),
    startingPoint:SIM.starts[profile.id]||SIM.get(profile.id)?.title||profile.id,
    startingDetail:`Final grade ${profile.grade}%${profile.rec?' | recommendation / placement approval documented':''}`,
    mathCredits:fmtCredit(credits.mathGraduationCredits),minimumMet:credits.mathGraduationCredits>=4,
    creditNote:`${fmtCredit(credits.mathCourseCredits)} mathematics course credits plus ${fmtCredit(credits.appliedCsCredits)} of ${fmtCredit(credits.csCredits)} Computer Science credits apply toward the four-credit minimum. Total scheduled credit: ${fmtCredit(credits.totalCourseCredits)}. Computer Science contribution is capped at 1.0; SAT/ACT Math Prep is elective credit only.`,
    grades:YEARS.map(year=>({year,eligibleCredits:fmtCredit(credits.byGrade[year].eligible),courses:(state.plan[year]||[]).slice().sort((a,b)=>a.start-b.start).map(item=>{const c=SIM.get(item.id);return{title:c.title,start:item.start,end:SIM.end(item),credits:c.credits,type:c.type}})})),
    valid:bad.length===0,validationSummary:bad.length?`${bad.length} issue${bad.length===1?'':'s'} require attention before course selection.`:'Published prerequisites and established local scheduling rules are satisfied.',
    validationItems:bad.map(result=>`${result.item?SIM.get(result.item.id).title:result.pairing?`Grade ${result.year} pairing`:`Grade ${result.year} requirement`}: ${(result.issues||[]).join(' ')}`),
    optionalCourses:optional,reopenUrl:createShareUrl(),reopenLabel:'Use the embedded link below to reopen this exact marking-period plan in Build My Plan.'
  };
}
function downloadPdf(){
  if(!window.CBWestPlanPDF){note('The PDF generator did not load. Refresh and try again.');return}
  try{const report=buildPdfReport();window.CBWestPlanPDF.download(report);note('Four-year plan PDF downloaded.')}catch(error){note(error.message||'The PDF could not be generated.');}
}
function view(v){state.view=v;document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===v));persist();renderPool();renderBoard()}
startGrade.innerHTML=opts(90);load();document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===state.view));renderPool();renderBoard();document.querySelector('#builder-search')?.addEventListener('input',renderPool);startCourse.addEventListener('change',()=>{let removed=0;for(const y of YEARS){const before=state.plan[y].length;state.plan[y]=state.plan[y].filter(i=>!SIM.isBackwardAgainst(i.id,start(),[]));removed+=before-state.plan[y].length}if(state.openEditor&&!Object.values(state.plan).flat().some(i=>i.instance===state.openEditor))state.openEditor=null;persist();renderPool();renderBoard();note(removed?`${removed} backward course${removed===1?' was':'s were'} removed for the new starting point.`:'Starting point updated.');});startGrade.addEventListener('change',()=>{persist();renderPool();renderBoard()});startRec.addEventListener('change',()=>{persist();renderPool();renderBoard()});pool.addEventListener('click',e=>{const why=e.target.closest('[data-library-why]');if(why){const panel=document.querySelector(`#library-why-${why.dataset.libraryWhy}`),open=panel.hidden;panel.hidden=!open;why.setAttribute('aria-expanded',String(open));return}const b=e.target.closest('[data-add]');if(b)requestAdd(b.dataset.add,b.closest('.pool-course').querySelector('select').value)});pool.addEventListener('dragstart',e=>{const c=e.target.closest('[data-pool-id]');if(c)state.dragged={type:'pool',id:c.dataset.poolId}});board.addEventListener('dragstart',e=>{const c=e.target.closest('[data-instance]');if(c)state.dragged={type:'plan',instance:c.dataset.instance}});board.addEventListener('dragover',e=>{e.preventDefault();markDropCell(e)});board.addEventListener('dragleave',e=>{if(!board.contains(e.relatedTarget))document.querySelectorAll('.mp-cell.is-over').forEach(x=>x.classList.remove('is-over'))});board.addEventListener('drop',e=>{e.preventDefault();const c=resolveDropCell(e);document.querySelectorAll('.mp-cell.is-over').forEach(x=>x.classList.remove('is-over'));if(!c||!state.dragged)return;const dragged=state.dragged;state.dragged=null;dragged.type==='pool'?requestAdd(dragged.id,Number(c.dataset.year),Number(c.dataset.start)):move(dragged.instance,Number(c.dataset.year),Number(c.dataset.start))});board.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.edit){state.openEditor=state.openEditor===b.dataset.edit?null:b.dataset.edit;renderBoard();if(state.openEditor)setTimeout(()=>document.querySelector(`[data-editor-for=\"${state.openEditor}\"] select`)?.focus(),0);return}if(b.dataset.closeEditor){state.openEditor=null;renderBoard();setTimeout(()=>document.querySelector(`[data-edit=\"${b.dataset.closeEditor}\"]`)?.focus(),0);return}const x=b.dataset.remove||b.dataset.earlier||b.dataset.later;if(!x)return;const f=find(x);if(b.dataset.remove){if(state.openEditor===x)state.openEditor=null;if(SIM.requiresAcademicGrade9Pair(start())&&['2540','2640'].includes(f.item.id)){note('This course is required by the local Grade 9 Algebra 1A → Algebra 1B placement rule.');return}state.plan[f.year].splice(f.index,1);persist();renderBoard();renderPool()}else{const c=SIM.get(f.item.id),starts=SIM.allowedStarts(c),idx=starts.indexOf(f.item.start),target=b.dataset.earlier?starts[idx-1]:starts[idx+1];if(target)move(x,f.year,target);else note('No additional valid start time in that direction.')}});board.addEventListener('change',e=>{const f=find(e.target.dataset.grade||e.target.dataset.rec);if(f){e.target.dataset.grade?f.item.grade=+e.target.value:f.item.rec=e.target.checked;persist();renderPool();renderMp1Opportunities()}});document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>view(b.dataset.view)));document.querySelector('#builder-verify').addEventListener('click',verify);document.querySelector('#builder-clear').addEventListener('click',()=>{state.plan={9:[],10:[],11:[],12:[]};state.openEditor=null;persist();renderBoard();renderPool()});document.querySelector('#builder-share').addEventListener('click',share);document.querySelector('#builder-download')?.addEventListener('click',downloadPdf);document.querySelector('#impact-cancel')?.addEventListener('click',()=>{state.pendingChange=null;document.querySelector('#impact-dialog')?.close()});document.querySelector('#impact-confirm')?.addEventListener('click',()=>{const change=state.pendingChange;state.pendingChange=null;document.querySelector('#impact-dialog')?.close();if(change)add(change.id,change.year,change.startMp)});document.querySelector('#impact-dialog')?.addEventListener('click',e=>{if(e.target.id==='impact-dialog'){state.pendingChange=null;e.target.close()}});document.querySelector('#mp1-opportunities')?.addEventListener('click',e=>{const b=e.target.closest('[data-opportunity-add]');if(b)requestAdd(b.dataset.opportunityAdd,b.dataset.year,1)});window.CBWestBlockBuilder={state,add,move,verify,serialize,compactPlan,encode,decode,expandPlan,createShareUrl,applyPlanData,persist,view,renderBoard,requestedPlacement,previewImpact,resolveDropCell,creditAllocation,buildPdfReport,downloadPdf};
