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
const { plans, previousPlans, dailyProgress, planForDate } = vm.runInNewContext(
  `${definitions}\n${calculation}\n${selection}\n({ plans, previousPlans, dailyProgress, planForDate })`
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

test('empty and completed-but-unrecorded days get encouragement without invented compliance', () => {
  for (const plan of Object.values(plans)) {
    for (const day of [{}, { meals: { 0: { completed: true } } }]) {
      const result = dailyProgress(plan, day);
      assert.equal(result.motivation, 10);
      assert.equal(result.compliance, 0);
      assert.equal(result.covered, 0);
    }
  }
});

test('recording half the plan gives 50% compliance and 55% motivation; full plan gives 100%', () => {
  const day = fullDay(plans.sarai);
  assert.equal(dailyProgress(plans.sarai, day).motivation, 100);
  assert.equal(dailyProgress(plans.sarai, day).compliance, 100);
  for (const meal of Object.values(day.meals)) {
    for (const group of Object.values(meal.groups)) group.items[0].amount /= 2;
  }
  assert.equal(dailyProgress(plans.sarai, day).compliance, 50);
  assert.equal(dailyProgress(plans.sarai, day).motivation, 55);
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
  assert.equal(dailyProgress(plans.ruben, full).motivation, 100);
});

test('removing a portion lowers the score and fractional historical portions still count', () => {
  const day = fullDay(previousPlans.sarai);
  assert.equal(dailyProgress(previousPlans.sarai, day).covered, 30.5);
  day.meals[0].groups.LBG.items = [];
  assert.equal(dailyProgress(previousPlans.sarai, day).covered, 30);
  assert.ok(dailyProgress(previousPlans.sarai, day).motivation < 100);
});

test('100% is reserved for actual completion, including very small missing fractions', () => {
  const day = fullDay(plans.ruben);
  day.meals[0].groups.FR.items[0].amount = 0.99;
  assert.equal(dailyProgress(plans.ruben, day).compliance, 99);
  assert.equal(dailyProgress(plans.ruben, day).motivation, 99);
});
