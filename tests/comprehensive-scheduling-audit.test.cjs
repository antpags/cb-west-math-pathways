const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const test=require('node:test');
global.window={};
eval(fs.readFileSync(path.join(__dirname,'..','simulator-core.js'),'utf8'));
const SIM=global.window.CBWestSimulator;
const empty=()=>({9:[],10:[],11:[],12:[]});
const item=(id,year,start,grade=83,rec=false,instance=`${id}-${year}-${start}`)=>({id,year,start,grade,rec,instance});

test('district mathematics catalog is complete and course metadata matches the 2027-2028 documents',()=>{
  assert.equal(SIM.courses.length,29);
  const expected={
    '2540':[18,1,[9,10,11,12]],'2915':[18,1,[9]],'2640':[18,1,[9,10,11,12]],'2661':[18,1,[9,10,11,12]],'2662':[18,1,[9,10,11,12]],
    '2645':[18,1,[9,10,11,12]],'2122':[18,1,[9,10,11,12]],'2415':[18,1,[9]],'2141':[18,1,[9,10,11,12]],'2541':[18,1,[9,10,11,12]],
    '2520':[18,1,[9,10,11,12]],'2530':[18,1,[9,10,11,12]],'2221':[18,1,[9,10,11,12]],'2110':[18,1,[9,10,11,12]],'2111':[18,1,[9,10,11,12]],
    '2625':[18,1,[9,10,11,12]],'2101':[18,1,[11,12]],'2103':[18,1,[11,12]],'2102':[27,1.5,[10,11,12]],'2200':[27,1.5,[11,12]],
    '2105':[18,1,[12]],'2601':[18,1,[9,10,11,12]],'2003':[9,.5,[9,10,11,12]],'2004':[9,.5,[9,10,11,12]],'2000':[9,.5,[9,10,11,12]],
    '2007':[18,1,[9,10,11,12]],'2005':[18,1,[10,11,12]],'2009':[18,1,[10,11,12]],'2623':[9,.5,[10,11,12]]
  };
  assert.deepEqual(new Set(SIM.courses.map(c=>c.id)),new Set(Object.keys(expected)));
  for(const [id,[weeks,credits,grades]] of Object.entries(expected)){const c=SIM.get(id);assert.equal(c.weeks,weeks,id);assert.equal(c.credits,credits,id);assert.deepEqual(c.grades,grades,id)}
});

test('all supported starting profiles resolve without exposing a backward sequence course',()=>{
  const profiles=[
    ['2825',83,false,'2540'],['2915',90,true,'2122'],['2800',83,false,'2530'],['2540',83,false,'2640'],['2640',83,false,'2645'],
    ['2661',83,false,'2662'],['2645',83,false,'2141'],['2122',83,false,'2520'],['2415',83,false,'2530'],['2141',93,true,'2520'],
    ['2520',93,true,'2111'],['2530',83,false,'2111'],['2221',83,false,'2110'],['2110',93,true,'2102'],['2111',83,false,'2102'],
    ['2101',83,false,'2103'],['2102',83,false,'2200'],['2200',83,false,'2105']
  ];
  for(const [id,grade,rec,next] of profiles){const p={id,grade,rec};const options=SIM.classifyOptions(empty(),p,'all');const shown=[...options.now,...options.later,...options.doubling].map(o=>o.course.id);assert.ok(shown.includes(next),`${SIM.starts[id]} should expose ${SIM.get(next)?.title}`);for(const option of [...options.now,...options.later,...options.doubling])assert.equal(SIM.isBackwardCourse(option.course.id,p,empty()),false,`${id} exposed backward ${option.course.id}`)}
});

test('mandatory Grade 9 Academic Algebra 1A then 1B sequence is enforced exactly',()=>{
  const p={id:'2825',grade:83,rec:false};let plan=empty();let status=SIM.academicGrade9PairStatus(plan,p);assert.equal(status.required,true);assert.match(status.issues.join(' '),/Algebra 1A.*required.*Algebra 1B.*required/);
  plan[9]=[item('2540',9,1),item('2640',9,3)];status=SIM.academicGrade9PairStatus(plan,p);assert.equal(status.ok,true,status.issues.join(' | '));assert.equal(SIM.validate(plan,p).filter(r=>!r.ok).length,0);
  const wrong=empty();wrong[9]=[item('2540',9,3),item('2640',9,1)];assert.equal(SIM.academicGrade9PairStatus(wrong,p).ok,false);
  assert.equal(SIM.requiresAcademicGrade9Pair({id:'2825',grade:90,rec:true}),false,'documented accelerated entry removes the local pair requirement');
});

test('sequential semester double-ups validate in every grade 9-12',()=>{
  const p={id:'2915',grade:90,rec:true};
  for(const year of [9,10,11,12]){const plan=empty();plan[year]=[item('2122',year,1,90,false,`geom-${year}`),item('2520',year,3,83,false,`alg2-${year}`)];const results=SIM.validate(plan,p);assert.equal(results.filter(r=>!r.ok).length,0,`Grade ${year}: ${JSON.stringify(results)}`);assert.equal(SIM.end(plan[year][1]),4)}
});

test('marking-period starts and AP Calculus pairing rules are exact',()=>{
  assert.deepEqual(SIM.allowedStarts(SIM.get('2003')),[1,2,3,4]);assert.deepEqual(SIM.allowedStarts(SIM.get('2110')),[1,3]);assert.deepEqual(SIM.allowedStarts(SIM.get('2102')),[2]);assert.deepEqual(SIM.allowedStarts(SIM.get('2200')),[2]);
  const p={id:'2111',grade:90,rec:false},valid=empty();valid[11]=[item('2003',11,1),item('2102',11,2,83,false,'ab')];assert.equal(SIM.validate(valid,p).filter(r=>!r.ok).length,0);
  const invalid=empty();invalid[11]=[item('2623',11,1),item('2102',11,2,83,false,'ab')];assert.match(SIM.validate(invalid,p).flatMap(r=>r.issues).join(' '),/may pair only/);
});

test('prerequisite thresholds, upward equivalency, and nonconcurrent SAT prep rules hold',()=>{
  const p={id:'2915',grade:90,rec:true};const plan=empty();plan[9]=[item('2415',9,1,83)];
  assert.equal(SIM.prereq('2004',SIM.recordsBefore(plan,p,10,1),false).ok,true,'Honors Geometry retains the completed Algebra 1 equivalency');
  assert.equal(SIM.prereq('2530',[{id:'2122',grade:89}],true).ok,false,'Accelerated Geometry to Honors Algebra 2 still needs A-');
  assert.equal(SIM.prereq('2530',[{id:'2122',grade:90}],true).ok,true);
  const satPlan=empty();satPlan[10]=[item('2645',10,1,83),item('2623',10,3,83)];assert.equal(SIM.placement(satPlan,{id:'2640',grade:83,rec:false},satPlan[10][1]).ok,false,'Algebra 2 is not completed');
  const satRecords=[{id:'2645',grade:83},{id:'2141',grade:83}];assert.equal(SIM.prereq('2623',satRecords,false).ok,true);
});

test('credit totals honor the four-credit minimum, plans above four, the one-credit CS cap, and elective-only prep',()=>{
  const plan=empty();plan[9]=[item('2122',9,1),item('2520',9,3)];plan[10]=[item('2221',10,1),item('2110',10,3)];plan[11]=[item('2101',11,1),item('2103',11,3)];
  let c=SIM.creditSummary(plan);assert.equal(c.mathGraduationCredits,6);assert.equal(c.totalCourseCredits,6);
  plan[12]=[item('2003',12,1),item('2004',12,2),item('2007',12,3),item('2623',12,1,83,false,'sat-overlap-for-credit-only')];c=SIM.creditSummary(plan);assert.equal(c.csCredits,2);assert.equal(c.appliedCsCredits,1);assert.equal(c.mathGraduationCredits,7);assert.equal(c.electiveOnlyCredits,.5);assert.equal(c.totalCourseCredits,8.5);
});

test('no-backtracking blocks completed or subsumed mathematics but not independent electives',()=>{
  const p={id:'2530',grade:83,rec:false};assert.equal(SIM.isBackwardCourse('2520',p,empty()),true);assert.equal(SIM.isBackwardCourse('2141',p,empty()),true);assert.equal(SIM.isBackwardCourse('2111',p,empty()),false);assert.equal(SIM.isBackwardCourse('2601',p,empty()),false);assert.equal(SIM.isBackwardCourse('2003',p,empty()),false);
});