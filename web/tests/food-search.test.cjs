const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const app = fs.readFileSync(path.join(__dirname, '../dist/app.js'), 'utf8');
const rendering = app.slice(app.indexOf('  function renderSheet'), app.indexOf('  dateInput.onchange'));
const toggle = app.slice(app.indexOf('  function toggleFavorite'), app.indexOf('  function complete()'));

function setup() {
  const document = { activeElement: null };
  class Element {
    constructor(tag) { this.tagName = tag; this.children = []; this.textContent = ''; this.innerHTML = ''; }
    contains(node) { return this === node || this.children.some(child => child.contains(node)); }
    append(...nodes) { this.children.push(...nodes); }
    appendChild(node) { this.append(node); return node; }
    setAttribute(key, value) { this[key] = value; }
    replaceChildren(...nodes) {
      if (this.children.some(child => child.contains(document.activeElement))) document.activeElement = null;
      this.children = nodes; this.innerHTML = '';
    }
    insertAdjacentHTML(position, text) { this.innerHTML += text; }
  }
  document.createElement = tag => new Element(tag);
  const sheetContent = new Element('div');
  let stars = new Set();
  const context = { document, sheetContent, sheet: { hidden: false }, sheetTitle: {}, sheetSubtitle: {},
    state: { pickerMode: 'foods', pickerCode: 'FR', search: '', mealIndex: 0 },
    group: () => ['FR', 'Frutas'], capacity: () => 2, fmt: String,
    foods: { FR: [['Manzana', '1 pieza'], ['Mango', '1 taza'], ['Pera', '1 pieza']] },
    favorites: () => stars, saveFavorites: list => { stars = list; },
    $: () => sheetContent.children.find(node => node.id === 'food-results')
  };
  vm.createContext(context);
  vm.runInContext(`${rendering}\n${toggle}\nrenderSheet();`, context);
  const search = sheetContent.children[0];
  document.activeElement = search;
  const type = value => { search.value = value; search.oninput(); };
  const text = node => node.innerHTML + node.textContent + node.children.map(text).join('');
  return { context, document, sheetContent, search, type, text, stars: () => stars };
}

test('typing multiple letters updates matches without replacing or blurring the search field', () => {
  const env = setup();
  for (const query of ['m', 'ma', 'man', 'manz', 'manza', 'manzana']) {
    env.type(query);
    assert.equal(env.sheetContent.children[0], env.search);
    assert.equal(env.document.activeElement, env.search);
    assert.equal(env.search.value, query);
  }
  const result = env.text(env.sheetContent.children[1]);
  assert.match(result, /Manzana/);
  assert.doesNotMatch(result, /Mango|Pera/);
});

test('no-results and clearing a search keep the keyboard target intact', () => {
  const env = setup();
  env.type('zzzz');
  assert.match(env.text(env.sheetContent.children[1]), /No encontramos/);
  env.type('');
  assert.match(env.text(env.sheetContent.children[1]), /Pera/);
  assert.equal(env.document.activeElement, env.search);
  assert.equal(env.sheetContent.children[0], env.search);
});

test('favoriting a filtered result preserves the search and only updates the options list', () => {
  const env = setup();
  env.type('manzana');
  env.context.toggleFavorite('FR', 'Manzana');
  assert.ok(env.stars().has('FR|Manzana'));
  assert.match(env.text(env.sheetContent.children[1]), /Favoritos/);
  assert.equal(env.search.value, 'manzana');
  assert.equal(env.document.activeElement, env.search);
  assert.equal(env.sheetContent.children[0], env.search);
});
