const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

global.window = {};
const corePath = path.join(__dirname, '..', 'simulator-core.js');
eval(fs.readFileSync(corePath, 'utf8'));
const SIM = global.window.CBWestSimulator;

const startingProfile = { id: '2915', grade: 90, rec: true };
const sequentialPlan = {
  9: [{ instance: 'g9-geometry', id: '2122', year: 9, start: 1, grade: 83, rec: false }],
  10: [{ instance: 'g10-algebra2', id: '2520', year: 10, start: 1, grade: 83, rec: false }],
  11: [{ instance: 'g11-algebra3', id: '2221', year: 11, start: 1, grade: 83, rec: false }],
  12: []
};

test('duration rules expose only legal marking-period starts', () => {
  assert.deepEqual(SIM.allowedStarts(SIM.get('2003')), [1, 2, 3, 4], '9-week courses may start in any MP');
  assert.deepEqual(SIM.allowedStarts(SIM.get('2110')), [1, 3], '18-week courses may start only in MP1 or MP3');
  assert.deepEqual(SIM.allowedStarts(SIM.get('2102')), [2], 'AP Calculus must occupy MP2-MP4');
  assert.deepEqual(SIM.allowedStarts(SIM.get('2200')), [2], 'AP Calculus BC must occupy MP2-MP4');
});

test('an 18-week course dropped in MP3 stays in MP3-MP4 when MP1-MP2 is occupied', () => {
  const candidate = { instance: 'precalc', id: '2110', year: 11, start: 3, grade: 83, rec: false };
  assert.equal(SIM.conflicts(sequentialPlan, candidate).length, 0);
  const result = SIM.placement(sequentialPlan, startingProfile, candidate);
  assert.equal(result.ok, true, result.issues.join(' | '));
  assert.equal(candidate.start, 3);
  assert.equal(SIM.end(candidate), 4);
});

test('the same MP3 target works for a 9-week course without falling back to MP1', () => {
  const candidate = { instance: 'cs-mp3', id: '2003', year: 11, start: 3, grade: 83, rec: false };
  assert.equal(SIM.conflicts(sequentialPlan, candidate).length, 0);
  const result = SIM.placement(sequentialPlan, startingProfile, candidate);
  assert.equal(result.ok, true, result.issues.join(' | '));
  assert.equal(SIM.end(candidate), 3);
});

test('invalid starts remain invalid instead of being silently auto-placed', () => {
  const semesterCrossing = { instance: 'bad-18', id: '2110', year: 11, start: 2, grade: 83, rec: false };
  const badCalc = { instance: 'bad-calc', id: '2102', year: 12, start: 3, grade: 83, rec: false };
  assert.match(SIM.placement(sequentialPlan, startingProfile, semesterCrossing).issues.join(' '), /must occupy Semester 1.*or Semester 2/);
  assert.match(SIM.placement(sequentialPlan, startingProfile, badCalc).issues.join(' '), /must occupy MP2–MP4/);
});

test('existing occupancy and chronological prerequisite records are preserved', () => {
  const collision = { instance: 'collision', id: '2110', year: 11, start: 1, grade: 83, rec: false };
  assert.equal(SIM.conflicts(sequentialPlan, collision).length, 1);
  const beforeMp1 = SIM.recordsBefore(sequentialPlan, startingProfile, 11, 1);
  const beforeMp3 = SIM.recordsBefore(sequentialPlan, startingProfile, 11, 3);
  assert.equal(beforeMp1.some(record => record.id === '2221'), false, 'a same-year prerequisite is unavailable before it finishes');
  assert.equal(beforeMp3.some(record => record.id === '2221'), true, 'the prerequisite becomes available after MP2');
  assert.equal(SIM.placement(sequentialPlan, startingProfile, collision).ok, false, 'occupied MP1-MP2 remains protected');
});
