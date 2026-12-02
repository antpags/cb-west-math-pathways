(()=>{
const courses=[
['2540','Academic Algebra 1A',[9,10,11,12],18,'math',1],['2915','Accelerated Algebra 1',[9],18,'math',1],['2640','Academic Algebra 1B',[9,10,11,12],18,'math',1],
['2661','Foundations of Algebra A',[9,10,11,12],18,'math',1],['2662','Foundations of Algebra B',[9,10,11,12],18,'math',1],
['2645','Academic Geometry',[9,10,11,12],18,'math',1],['2122','Accelerated Geometry',[9,10,11,12],18,'math',1],['2415','Honors Geometry',[9],18,'math',1],
['2141','Academic Algebra 2',[9,10,11,12],18,'math',1],['2520','Accelerated Algebra 2',[9,10,11,12],18,'math',1],['2530','Honors Algebra 2',[9,10,11,12],18,'math',1],
['2541','Applied Mathematics',[9,10,11,12],18,'math',1],['2221','Algebra 3/Trig',[9,10,11,12],18,'math',1],['2110','Precalculus/Trig',[9,10,11,12],18,'math',1],['2111','Honors Precalculus/Trig',[9,10,11,12],18,'math',1],
['2625','Statistics and Data Analysis',[9,10,11,12],18,'math',1],['2101','Calculus 1',[11,12],18,'math',1],['2103','Calculus 2',[11,12],18,'math',1],
['2102','AP Calculus AB',[10,11,12],27,'apcalc',1.5],['2200','AP Calculus BC',[11,12],27,'apcalc',1.5],['2105','Calculus 3',[12],18,'math',1],['2601','AP Statistics',[9,10,11,12],18,'apstats',1],
['2003','Code and Create',[9,10,11,12],9,'cs',0.5],['2004','Introduction to Java',[9,10,11,12],9,'cs',0.5],['2000','Introduction to Python',[9,10,11,12],9,'cs',0.5],
['2007','AP Computer Science Principles',[9,10,11,12],18,'cs',1],['2005','AP Computer Science A',[10,11,12],18,'cs',1],['2009','AP Cybersecurity',[10,11,12],18,'cs',1],
['2623','SAT/ACT Test Preparation - Math',[10,11,12],9,'elective',0.5]
].map(([id,title,grades,weeks,type,credits])=>({id,title,grades,weeks,blocks:weeks/9,type,credits,credit:credits===0.5?'.5 credit':credits===1.5?'1.5 credits':'1 credit',mathEligible:type!=='elective'}));

const rules={
'2540':{text:'Academic Math 8 with D- (60%+) or Math Transition Committee approval.',any:[{id:'2825',min:60}],recAlt:true},
'2915':{text:'Academic Math 8 with A- (90%+) and teacher recommendation.',any:[{id:'2825',min:90,rec:true}]},
'2640':{text:'Academic Algebra 1A with D- (60%+) or Math Transition Committee approval.',any:[{id:'2540',min:60}],recAlt:true},
'2661':{text:'English Language Development enrollment and Math Transition Committee approval.',approval:true},
'2662':{text:'Foundations of Algebra A with D- (60%+).',any:[{id:'2661',min:60}]},
'2645':{text:'Academic Algebra 1B with D- (60%+) or teacher recommendation.',any:[{id:'2640',min:60}],recAlt:true},
'2122':{text:'Accelerated Algebra 1 with C- (70%+); or Academic Algebra 1B with A- (90%+) and teacher recommendation.',any:[{id:'2915',min:70},{id:'2640',min:90,rec:true}]},
'2415':{text:'Accelerated Algebra 1 with A- (90%+) or teacher recommendation.',any:[{id:'2915',min:90}],recAlt:true},
'2141':{text:'Academic Geometry with D- (60%+) or teacher recommendation.',any:[{id:'2645',min:60}],recAlt:true},
'2520':{text:'Accelerated Geometry with C- (70%+) or teacher recommendation; moving from Academic Algebra 2 requires A- and teacher recommendation.',any:[{id:'2122',min:70},{id:'2141',min:90,rec:true}],recAltFor:['2122']},
'2530':{text:'Advanced Geometry with B-; Honors Geometry with B-; or Accelerated Geometry with A- and teacher recommendation.',any:[{id:'2800',min:80},{id:'2415',min:80},{id:'2122',min:90,rec:true}],recAltFor:['2800','2415']},
'2541':{text:'Academic Algebra 2 or teacher recommendation.',any:[{id:'2141',min:0}],recAlt:true},
'2221':{text:'Accelerated Algebra 2 with C- (70%+) or teacher recommendation.',any:[{id:'2520',min:70}],recAlt:true},
'2110':{text:'Accelerated Algebra 2 with B-; Honors Algebra 2 with C-; or Algebra 3/Trig with B-, with recommendation as listed.',any:[{id:'2520',min:80},{id:'2530',min:70},{id:'2221',min:80}],recAlt:true},
'2111':{text:'Honors Algebra 2 with B- or teacher recommendation; or Accelerated Algebra 2 with A- and teacher recommendation.',any:[{id:'2530',min:80},{id:'2520',min:90,rec:true}],recAltFor:['2530']},
'2625':{text:'Accelerated Algebra 2 with C- (70%+).',any:[{id:'2520',min:70}]},
'2101':{text:'Honors Precalculus/Trig with C- or Precalculus/Trig with B-.',any:[{id:'2111',min:70},{id:'2110',min:80}]},
'2103':{text:'Calculus 1 with C- or teacher recommendation.',any:[{id:'2101',min:70}],recAlt:true},
'2102':{text:'Honors Precalculus/Trig with B; or Precalculus/Trig with A- and teacher recommendation.',any:[{id:'2111',min:83},{id:'2110',min:90,rec:true}]},
'2200':{text:'AP Calculus AB with B or teacher recommendation.',any:[{id:'2102',min:83}],recAlt:true},
'2105':{text:'AP Calculus BC with B- or teacher recommendation.',any:[{id:'2200',min:80}],recAlt:true},
'2601':{text:'Precalculus/Trig with B or recommendation; or Honors Precalculus/Trig with B- or recommendation.',any:[{id:'2110',min:83},{id:'2111',min:80}],recAlt:true},
'2003':{text:'No prerequisite.',open:true},
'2004':{text:'Completion of Academic Algebra 1B or Accelerated Algebra 1.',any:[{id:'2640',min:0},{id:'2915',min:0}]},
'2000':{text:'Completion of Academic Algebra 1B or Accelerated Algebra 1.',any:[{id:'2640',min:0},{id:'2915',min:0}]},
'2007':{text:'Accelerated Algebra 2 with B- or teacher recommendation; the local prerequisite guide also recognizes Honors Algebra 2.',any:[{id:'2520',min:80},{id:'2530',min:80}],recAlt:true},
'2009':{text:'Advanced Geometry with C-; or Accelerated Geometry with B- or teacher recommendation.',any:[{id:'2800',min:70},{id:'2122',min:80}],recAltFor:['2122']},
'2005':{text:'Introduction to Java with A-; or AP Computer Science Principles with B and Precalculus/Trig with B-; or teacher recommendation.',groups:[[{id:'2004',min:90}],[{id:'2007',min:83},{id:'2110',min:80}]],recAlt:true},
'2623':{text:'Completed Geometry and Algebra 2; prerequisites may not be taken concurrently. This course does not count for mathematics credit.',groups:[[{id:'2645',min:0},{id:'2141',min:0}]]}
};

const starts={
'2825':'Academic Math 8','2915':'Accelerated Algebra 1','2800':'Advanced Geometry','2540':'Academic Algebra 1A','2640':'Academic Algebra 1B','2661':'Foundations of Algebra A','2662':'Foundations of Algebra B','2645':'Academic Geometry','2122':'Accelerated Geometry','2415':'Honors Geometry','2141':'Academic Algebra 2','2520':'Accelerated Algebra 2','2530':'Honors Algebra 2','2221':'Algebra 3/Trig','2110':'Precalculus/Trig','2111':'Honors Precalculus/Trig','2101':'Calculus 1','2103':'Calculus 2','2102':'AP Calculus AB','2200':'AP Calculus BC'
};
const get=id=>courses.find(c=>c.id===id);
const MATH_LEVEL={'2661':0.2,'2662':0.4,'2540':1,'2915':1,'2640':1,'2645':2,'2122':2,'2415':2,'2800':2,'2141':3,'2520':3,'2530':3,'2541':4,'2221':4,'2110':4,'2111':4,'2625':4,'2101':5,'2102':5,'2601':5,'2103':6,'2200':6,'2105':7};
// Established local upward-equivalency assumptions. They unlock later work but never authorize backtracking.
const EQUIVALENCY={
'2915':['2640','2540'],'2640':['2540'],
'2645':['2640','2540'],'2122':['2645','2915','2640','2540'],'2415':['2122','2645','2915','2640','2540'],'2800':['2415','2122','2645','2915','2640','2540'],
'2141':['2645','2640','2540'],'2520':['2141','2122','2645','2915','2640','2540'],'2530':['2520','2141','2415','2122','2645','2915','2640','2540'],
'2221':['2520','2141'],'2110':['2221','2520','2141'],'2111':['2110','2221','2530','2520','2141'],
'2101':['2110','2111'],'2102':['2101','2110','2111'],'2103':['2101','2102'],'2200':['2103','2102','2101','2110','2111'],'2105':['2200','2103','2102','2101']
};
function equivalentClosure(id,seen=new Set()){if(seen.has(id))return seen;seen.add(id);for(const lower of EQUIVALENCY[id]||[])equivalentClosure(lower,seen);return seen}
function satisfiesCourse(completed,required){return completed===required||equivalentClosure(completed).has(required)}
const allowedStarts=c=>c.type==='apcalc'?[2]:c.weeks===18?[1,3]:c.weeks===9?[1,2,3,4]:[];
const end=i=>Number(i.start||1)+(get(i.id)?.blocks||2)-1;
function prereq(id,records,approval=false){
  const r=rules[id];if(!r)return{ok:false,why:'No documented prerequisite rule is available.'};
  if(r.open)return{ok:true,why:'No prerequisite is listed.'};
  if(r.approval)return approval?{ok:true,why:'The required placement approval is documented.'}:{ok:false,why:`Required: ${r.text}`};
  if(r.recAlt&&approval)return{ok:true,why:'A documented recommendation or placement approval supplies the listed alternate route.'};
  const findMatch=x=>[...records].reverse().find(a=>satisfiesCourse(a.id,x.id));
  const match=x=>{const f=findMatch(x);return f&&Number(f.grade)>=x.min&&(!x.rec||approval)};
  if(r.groups&&r.groups.some(g=>g.every(match)))return{ok:true,why:'The documented prerequisite group is satisfied, including any applicable local upward equivalency.'};
  for(const x of r.any||[]){
    const f=findMatch(x);
    if(f&&Number(f.grade)>=x.min&&(!x.rec||approval)){
      const local=f.id!==x.id;
      return{ok:true,equivalent:local,why:`${f.title||starts[f.id]||get(f.id)?.title} with ${f.grade}% satisfies the prerequisite${local?` through the local upward-equivalency assumption for ${starts[x.id]||get(x.id)?.title||x.id}`:''}.`};
    }
    if(f&&r.recAltFor?.includes(x.id)&&approval)return{ok:true,why:'A documented recommendation supplies the listed alternate route.'};
  }
  return{ok:false,why:`Required: ${r.text}`};
}
function conflicts(plan,item,ignore){return(plan[item.year]||[]).filter(x=>x.instance!==ignore&&!(end(x)<item.start||end(item)<x.start));}
function recordsBefore(plan,start,year,slot){const out=[{id:start.id,grade:start.grade,rec:start.rec,title:starts[start.id],year:8,end:0}];for(const y of[9,10,11,12])for(const i of plan[y]||[]){if(y<year||(y===year&&end(i)<slot))out.push({...i,title:get(i.id)?.title,year:y,end:end(i)});}return out;}
function placement(plan,start,item){
  const c=get(item.id),issues=[];if(!c)return{ok:false,issues:['Unknown course.']};
  const prior=recordsBefore(plan,start,item.year,item.start);
  if(!c.grades.includes(Number(item.year)))issues.push(`${c.title} is not listed for grade ${item.year}.`);
  if(isBackwardAgainst(item.id,start,prior.slice(1)))issues.push(`${c.title} is earlier than the completed starting course or previously completed coursework; the student has already completed a higher or equivalent sequence level.`);
  if(!allowedStarts(c).includes(Number(item.start))){if(c.weeks===18)issues.push(`${c.title} is 18 weeks and must occupy Semester 1 (MP1–MP2) or Semester 2 (MP3–MP4).`);else if(c.type==='apcalc')issues.push(`${c.title} is 27 weeks and must occupy MP2–MP4.`);else issues.push(`${c.title} cannot begin in MP${item.start}.`);}
  if(end(item)>4)issues.push(`${c.title} extends beyond MP4.`);
  const overlap=conflicts(plan,item,item.instance);if(overlap.length)issues.push(`Single-lane collision with ${overlap.map(x=>get(x.id).title).join(', ')}.`);
  const pre=prereq(item.id,prior,item.rec);if(!pre.ok)issues.push(pre.why);
  return{ok:!issues.length,issues,pre};
}
function pairing(plan,year){const list=plan[year]||[],issues=[];for(const calc of list.filter(i=>get(i.id)?.type==='apcalc'))for(const other of list){if(other===calc)continue;const t=get(other.id)?.type;if(t!=='cs'&&t!=='apstats')issues.push(`Local scheduling assumption: ${get(calc.id).title} may pair only with AP Statistics or Computer Science, not ${get(other.id).title}.`);}return[...new Set(issues)];}
function requiresAcademicGrade9Pair(start){return start.id==='2825'&&!(Number(start.grade)>=90&&start.rec)}
function academicGrade9PairStatus(plan,start){if(!requiresAcademicGrade9Pair(start))return{required:false,ok:true,issues:[]};const g9=plan[9]||[],a=g9.find(i=>i.id==='2540'),b=g9.find(i=>i.id==='2640'),issues=[];if(!a)issues.push('Local placement assumption: Academic Algebra 1A is required in Grade 9.');if(!b)issues.push('Local placement assumption: Academic Algebra 1B is required in Grade 9.');if(a&&(Number(a.start)!==1||end(a)!==2))issues.push('Academic Algebra 1A must occupy Semester 1 (MP1-MP2) in Grade 9.');if(b&&(Number(b.start)!==3||end(b)!==4))issues.push('Academic Algebra 1B must follow Algebra 1A in Semester 2 (MP3-MP4) in Grade 9.');if(a&&b&&end(a)>=Number(b.start))issues.push('Academic Algebra 1B must begin after Academic Algebra 1A is completed.');return{required:true,ok:issues.length===0,issues,a,b};}
function validate(plan,start){const results=[];for(const y of[9,10,11,12]){for(const i of plan[y]||[]){const p=placement(plan,start,{...i,year:y});results.push({item:i,year:y,ok:p.ok,issues:p.issues});}for(const msg of pairing(plan,y))results.push({year:y,ok:false,issues:[msg],pairing:true});}const mandatory=academicGrade9PairStatus(plan,start);for(const msg of mandatory.issues)results.push({year:9,ok:false,issues:[msg],mandatory:true});return results;}
function firstFit(plan,c,year){for(const start of allowedStarts(c)){const item={id:c.id,year,start,grade:83,rec:false,instance:'temp'};if(!conflicts(plan,item).length)return item;}return null;}
function startingLevel(start){return start.id==='2825'?0:(MATH_LEVEL[start.id]||0)}
function establishedLevel(plan,start){let level=startingLevel(start);for(const i of Object.values(plan).flat())level=Math.max(level,MATH_LEVEL[i.id]||0);return level;}
function isBackwardAgainst(id,start,completed=[]){const c=get(id);if(!c||['cs','apstats','elective'].includes(c.type))return false;if(id===start.id&&start.id!=='2825')return true;const floor=startingLevel(start);if((MATH_LEVEL[id]||0)<floor)return true;if(start.id!==id&&satisfiesCourse(start.id,id))return true;return completed.some(done=>done.id!==id&&satisfiesCourse(done.id,id));}
function isBackwardCourse(id,start,plan={9:[],10:[],11:[],12:[]}){return isBackwardAgainst(id,start,Object.values(plan).flat());}
function creditSummary(plan){let totalCourseCredits=0,mathCourseCredits=0,csCredits=0,electiveOnlyCredits=0;for(const item of Object.values(plan).flat()){const c=get(item.id);if(!c)continue;totalCourseCredits+=c.credits;if(c.type==='cs')csCredits+=c.credits;else if(c.mathEligible)mathCourseCredits+=c.credits;else electiveOnlyCredits+=c.credits;}const appliedCsCredits=Math.min(1,csCredits);return{totalCourseCredits,mathCourseCredits,csCredits,appliedCsCredits,electiveOnlyCredits,mathGraduationCredits:mathCourseCredits+appliedCsCredits};}
function classifyOptions(plan,start,view='all'){
  const cats={now:[],later:[],doubling:[],notYet:[]},existing=new Set(Object.values(plan).flat().map(i=>i.id)),firstPlanYear=Math.min(...Object.keys(plan).filter(y=>(plan[y]||[]).length).map(Number),13),mandatory=academicGrade9PairStatus(plan,start);
  if(mandatory.required&&!mandatory.ok){if(!mandatory.a){const c=get('2540');cats.now.push({course:c,year:9,why:'Local placement assumption: Academic Algebra 1A is required first in Grade 9.',item:{id:c.id,year:9,start:1,grade:83,rec:false,instance:'temp'}})}else if(!mandatory.b){const c=get('2640');cats.now.push({course:c,year:9,why:'Local placement assumption: Academic Algebra 1B must follow Algebra 1A in Grade 9.',item:{id:c.id,year:9,start:3,grade:83,rec:false,instance:'temp'}})}return cats;}
  for(const c of courses){if(existing.has(c.id)||isBackwardCourse(c.id,start,plan))continue;let found=null;for(const y of[9,10,11,12]){if(!c.grades.includes(y))continue;for(const slot of allowedStarts(c)){const firstTransition=Object.values(plan).flat().length===0;const item={id:c.id,year:y,start:slot,grade:83,rec:firstTransition&&Boolean(start.rec),instance:'temp'};if(conflicts(plan,item).length)continue;const pre=prereq(c.id,recordsBefore(plan,start,y,slot),item.rec);if(pre.ok){found={year:y,item,why:pre.why,doubling:(plan[y]||[]).length>0};break;}}if(found)break;}if(found){const option={course:c,year:found.year,why:found.why,item:found.item};if(found.doubling)cats.doubling.push(option);else(found.year<=firstPlanYear?cats.now:cats.later).push(option);}else if(view==='all')cats.notYet.push({course:c,year:null,why:rules[c.id]?.text||'Complete the published prerequisite first.',item:null});}
  return cats;
}
window.CBWestSimulator={courses,rules,starts,MATH_LEVEL,EQUIVALENCY,get,equivalentClosure,satisfiesCourse,startingLevel,establishedLevel,isBackwardAgainst,isBackwardCourse,allowedStarts,end,prereq,recordsBefore,placement,conflicts,pairing,requiresAcademicGrade9Pair,academicGrade9PairStatus,validate,firstFit,creditSummary,classifyOptions};
})();
