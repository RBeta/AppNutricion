const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Exercise the production plan data and pure calculation without starting a DOM
// or reading/writing a user's localStorage.
const app = fs.readFileSync(path.join(__dirname, '../dist/app.js'), 'utf8');
const definitions = app.slice(app.indexOf('  const previousPlans'), app.indexOf('  const foods'));
const calculation = app.slice(app.indexOf('  function dailyProgress'), app.indexOf('  function renderProgress'));
const selection = app.slice(app.indexOf('  function planForDate'), app.indexOf('  function activePlan'));
const { plans, previousPlans, dailyProgress, planForDate, weekDates, weeklyProgress } = vm.runInNewContext(
  `${definitions}\n${calculation}\n${selection}\n({ plans, previousPlans, dailyProgress, planForDate, weekDates, weeklyProgress })`
);
const plain = value => JSON.parse(JSON.stringify(value));
const amounts = plan => plan.groups.map(([code, name, portions]) => [code, ...portions]);
const fullDay = plan => ({ meals: Object.fromEntries(plan.meals.map((meal, index) => [index, {
  groups: Object.fromEntries(plan.groups.map(([code, name, portions]) => [code, { items: [{ amount: portions[index] }] }]))
}])) });

test('new tables match each meal, including the confirmed 6 cereals and 2 fats for Saraí', () => {
  assert.deepEqual(plain(amounts(plans.ruben)), [
    ['FR', 1, 0, 0, 0, 1], ['VD', 0, 1, 1, 1, 1], ['CSG', 0, 2, 2, 2, 0],
    ['AOA BG', 0, 2, 5, 5, 3], ['AOA AG', 0, 2, 0, 0, 0], ['GR', 0, 2, 2, 2, 0], ['GCP', 1, 0, 0, 0, 1]
  ]);
  assert.deepEqual(plain(amounts(plans.sarai)), [
    ['FR', 0, 1, 0, 1, 0], ['VD', 1, 0, 1, 0, 1], ['CSG', 2, 0, 2, 0, 2],
    ['AOA BG', 2, 0, 4, 0, 4], ['AOA AG', 2, 0, 0, 0, 0], ['LBG', 0, 0, 0, 1, 0],
    ['GR', 1, 0, 1, 0, 0], ['GCP', 0, 1, 0, 1, 0]
  ]);
  assert.equal(dailyProgress(plans.ruben, {}).target, 37);
  assert.equal(dailyProgress(plans.sarai, {}).target, 28);
});

test('historical dates keep their previous plan; new dates select the updated plan', () => {
  for (const person of ['ruben', 'sarai']) {
    assert.equal(planForDate(person, '2026-12-03'), previousPlans[person]);
    assert.equal(planForDate(person, '2026-12-04'), plans[person]);
    assert.equal(planForDate(person, '2027-01-01'), plans[person]);
  }
  assert.equal(dailyProgress(previousPlans.ruben, {}).target, 33);
  assert.equal(dailyProgress(previousPlans.sarai, {}).target, 30.5);
});

test('empty and completed-but-unrecorded days do not invent compliance', () => {
  for (const plan of Object.values(plans)) {
    for (const day of [{}, { meals: { 0: { completed: true } } }]) {
      const result = dailyProgress(plan, day);
      assert.equal(result.compliance, 0);
      assert.equal(result.covered, 0);
    }
  }
});

test('recording half the plan gives 50% compliance; full plan gives 100%', () => {
  const day = fullDay(plans.sarai);
  assert.equal(dailyProgress(plans.sarai, day).compliance, 100);
  for (const meal of Object.values(day.meals)) {
    for (const group of Object.values(meal.groups)) group.items[0].amount /= 2;
  }
  assert.equal(dailyProgress(plans.sarai, day).compliance, 50);
});

test('extra portions cannot fill another food group or exceed 100%; calculation is read-only', () => {
  const day = { meals: { 0: { groups: { FR: { items: [{ amount: 50 }] }, UNKNOWN: { items: [{ amount: 50 }] } } } } };
  const before = JSON.stringify(day);
  const result = dailyProgress(plans.ruben, day);
  assert.equal(result.covered, 2);
  assert.equal(result.compliance, 5);
  assert.equal(JSON.stringify(day), before);
  const full = fullDay(plans.ruben);
  full.meals[0].groups.FR.items.push({ amount: 50 });
  assert.equal(dailyProgress(plans.ruben, full).compliance, 100);
});

test('removing a portion lowers the score and fractional historical portions still count', () => {
  const day = fullDay(previousPlans.sarai);
  assert.equal(dailyProgress(previousPlans.sarai, day).covered, 30.5);
  day.meals[0].groups.LBG.items = [];
  assert.equal(dailyProgress(previousPlans.sarai, day).covered, 30);
  assert.ok(dailyProgress(previousPlans.sarai, day).compliance < 100);
});

test('100% is reserved for actual completion, including very small missing fractions', () => {
  const day = fullDay(plans.ruben);
  day.meals[0].groups.FR.items[0].amount = 0.99;
  assert.equal(dailyProgress(plans.ruben, day).compliance, 99);
});

test('calendar weeks run Monday through Sunday across month, year and leap-day boundaries', () => {
  const expected = ['2026-11-30', '2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04', '2026-12-05', '2026-12-06'];
  for (const date of expected) assert.deepEqual(plain(weekDates(date)), expected);
  assert.deepEqual(plain(weekDates('2027-01-01')), ['2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02', '2027-01-03']);
  assert.deepEqual(plain(weekDates('2028-02-29')), ['2028-02-28', '2028-02-29', '2028-03-01', '2028-03-02', '2028-03-03', '2028-03-04', '2028-03-05']);
});

test('an empty week starts at zero and includes all seven days, even before they have elapsed', () => {
  const result = weeklyProgress('ruben', '2026-12-07', () => ({}));
  assert.equal(result.covered, 0);
  assert.equal(result.compliance, 0);
  assert.equal(result.target, 259);
  assert.equal('motivation' in result, false);
});

test('a complete day is one seventh of a week and persists when selecting other days in that week', () => {
  const load = (person, date) => date === '2026-12-07' ? fullDay(plans[person]) : {};
  for (const date of ['2026-12-07', '2026-12-10', '2026-12-13']) {
    assert.equal(weeklyProgress('ruben', date, load).compliance, 14.3);
  }
  assert.equal(weeklyProgress('ruben', '2026-12-14', load).compliance, 0);
});

test('the transition week uses each day’s historical plan', () => {
  assert.equal(weeklyProgress('ruben', '2026-12-04', () => ({})).target, 243);
  assert.equal(weeklyProgress('sarai', '2026-12-04', () => ({})).target, 206);
  const load = (person, date) => fullDay(planForDate(person, date));
  assert.equal(weeklyProgress('ruben', '2026-12-04', load).compliance, 100);
});

test('weekly reads are scoped to the selected person and week, without modifying records', () => {
  const records = { 'ruben:2026-12-07': fullDay(plans.ruben) };
  const original = JSON.stringify(records), calls = [];
  const load = (person, date) => { calls.push([person, date]); return records[`${person}:${date}`] || {}; };
  assert.equal(weeklyProgress('sarai', '2026-12-08', load).compliance, 0);
  assert.equal(calls.length, 7);
  assert.ok(calls.every(([person, date]) => person === 'sarai' && date >= '2026-12-07' && date <= '2026-12-13'));
  assert.equal(JSON.stringify(records), original);
});

test('weekly completion responds to additions and corrections, reserves 100%, and caps each day', () => {
  const records = Object.fromEntries(weekDates('2026-12-07').map(date => [date, fullDay(plans.ruben)]));
  const load = (person, date) => records[date] || {};
  assert.equal(weeklyProgress('ruben', '2026-12-07', load).compliance, 100);
  records['2026-12-07'].meals[0].groups.FR.items[0].amount = 0.99;
  assert.equal(weeklyProgress('ruben', '2026-12-07', load).compliance, 99.9);
  delete records['2026-12-13'];
  records['2026-12-08'].meals[0].groups.FR.items.push({ amount: 1000 });
  assert.ok(weeklyProgress('ruben', '2026-12-07', load).compliance < 86);
  assert.equal(weeklyProgress('ruben', '2026-12-07', () => ({ meals: { 0: { groups: { FR: { items: [{ amount: 1 }] } } } } })).compliance, 2.7);
});
