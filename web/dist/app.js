(() => {
  const previousPlans = {
    ruben: { label: 'Rubén', meals: ['Desayuno', 'Almuerzo', 'Comida', 'Cena', 'Colación'], groups: [['FR', 'Frutas', [1, 0, 0, 0, 1]], ['VD', 'Verduras', [0, 1, 1, 1, 1]], ['CSG', 'Cereales sin grasa', [0, 2, 2, 2, 1]], ['AOA BG', 'AOA bajos en grasa', [0, 2, 5, 5, 0]], ['AOA AG', 'AOA altos en grasa', [0, 2, 0, 0, 0]], ['GR', 'Grasas', [0, 1, 2, 1, 0]], ['GCP', 'Grasas con proteína', [1, 0, 0, 0, 1]]]},
    sarai: { label: 'Saraí', meals: ['Almuerzo', 'Colación matutina', 'Comida', 'Colación vespertina', 'Cena'], groups: [['FR', 'Frutas', [0, 1, 0, 1, 0]], ['VD', 'Verduras', [1, 0, 1, 0, 1]], ['CSG', 'Cereales sin grasa', [2, 1, 2, 1, 2]], ['AOA BG', 'AOA bajos en grasa', [0, 0, 3, 0, 3]], ['AOA AG', 'AOA altos en grasa', [2, 0, 0, 0, 0]], ['LBG', 'Lácteos bajos en grasa', [0.5, 0, 0, 1, 0]], ['GR', 'Grasas', [2, 0, 2, 0, 2]], ['GCP', 'Grasas con proteína', [0, 1, 0, 1, 0]]]}
  };

  const plans = {
    ruben: { label: 'Rubén', meals: ['Desayuno', 'Almuerzo', 'Comida', 'Cena', 'Colación'], groups: [['FR', 'Frutas', [1, 0, 0, 0, 1]], ['VD', 'Verduras', [0, 1, 1, 1, 1]], ['CSG', 'Cereales sin grasa', [0, 2, 2, 2, 0]], ['AOA BG', 'AOA bajos en grasa', [0, 2, 5, 5, 3]], ['AOA AG', 'AOA altos en grasa', [0, 2, 0, 0, 0]], ['GR', 'Grasas', [0, 2, 2, 2, 0]], ['GCP', 'Grasas con proteína', [1, 0, 0, 0, 1]]]},
    sarai: { label: 'Saraí', meals: ['Almuerzo', 'Colación matutina', 'Comida', 'Colación vespertina', 'Cena'], groups: [['FR', 'Frutas', [0, 1, 0, 1, 0]], ['VD', 'Verduras', [1, 0, 1, 0, 1]], ['CSG', 'Cereales sin grasa', [2, 0, 2, 0, 2]], ['AOA BG', 'AOA bajos en grasa', [2, 0, 4, 0, 4]], ['AOA AG', 'AOA altos en grasa', [2, 0, 0, 0, 0]], ['LBG', 'Lácteos bajos en grasa', [0, 0, 0, 1, 0]], ['GR', 'Grasas', [1, 0, 1, 0, 0]], ['GCP', 'Grasas con proteína', [0, 1, 0, 1, 0]]]}
  };
  const planEffectiveDate = '2026-12-04';

  const foods = {
    FR: [['Agua de coco', '1½ taza / 360 g'], ['Arándano fresco', '1½ taza / 150 g'], ['Blueberries', '¾ taza / 107 g'], ['Cerezas', '20 piezas / 136 g'], ['Ciruela amarilla o roja', '3 piezas / 198 g'], ['Dátil seco', '2 piezas / 17 g'], ['Durazno amarillo', '2 piezas / 174 g'], ['Fresas enteras', '1 taza / 204 g'], ['Guayaba entera', '3 piezas / 135 g'], ['Jugo de naranja o toronja', '½ taza / 120 g'], ['Mandarina', '2 piezas / 180 g'], ['Mango picado', '165 g'], ['Manzana amarilla o roja', '1 pieza / 138 g'], ['Melón, papaya o sandía', '1 taza / 150 g'], ['Naranja con cáscara', '2 piezas / 242 g'], ['Pera', '½ pieza / 95 g'], ['Piña picada', '¾ taza / 124 g'], ['Plátano macho sin cáscara', '¼ pieza / 49 g'], ['Toronja en gajos', '1 taza / 150 g'], ['Tuna', '250 g'], ['Uva sin semilla', '1 taza / 90 g']],
    VD: [['Acelga cruda', '2 tazas / 120 g'], ['Acelga cocida', '½ taza / 72 g'], ['Apio crudo', '1½ taza / 152 g'], ['Betabel', '¼ pieza / 40 g'], ['Brócoli o chayote vapor', '½ taza / 85 g'], ['Calabacita', '1 pieza / 100 g'], ['Cebolla cruda', '½ taza / 58 g'], ['Champiñón cocido', '70 g'], ['Coliflor cocida', '1 taza / 125 g'], ['Ejote cocido y picado', '½ taza / 63 g'], ['Espárragos cocidos', '½ taza / 90 g'], ['Jícama picada', '½ taza / 60 g'], ['Kale', '2/3 taza / 46 g'], ['Lechuga', '3 tazas / 141 g'], ['Nopal cocido', '1 taza / 149 g'], ['Pepino con cáscara', '1 taza / 104 g'], ['Pimiento crudo', '1 pieza / 75 g'], ['Rábano crudo', '1 taza / 116 g'], ['Tomate verde', '5 piezas / 100 g'], ['Zanahoria cruda', '½ taza / 60 g']],
    CSG: [['Amaranto tostado', '¼ taza / 16 g'], ['Arroz cocido', '¼ taza / 47 g'], ['Avena integral', '26 g'], ['Bolillo o pan hamburguesa', '⅓ pieza / 22 g'], ['Camote cocido', '1/3 pieza / 70 g'], ['Cereal integral', '½ taza / 20 g'], ['Crepa', '2 piezas / 30 g'], ['Elote blanco cocido', '½ taza / 83 g'], ['Espagueti cocido', '1/3 taza / 46 g'], ['Galletas Marías', '5 piezas'], ['Granola GranVita', '20 g'], ['Palomitas naturales', '2½ tazas'], ['Pan cero cero, blanco o integral', '1 reb / 25 g'], ['Papa cocida', '½ pieza / 73 g'], ['Pasta cocida', '½ taza / 60 g'], ['Pretzels', '6 piezas'], ['Quinoa cocida', '17 g'], ['Tortilla de maíz', '1 pieza / 30 g'], ['Tortilla ligera Misión', '3 piezas / 70 g'], ['Tostada de maíz', '2 piezas / 20 g'], ['Totopos Saníssimo', '21 g']],
    'AOA BG': [['Atún en agua', '⅓ lata / 33 g'], ['Atún fresco en medallón o picado', '30 g'], ['Arrachera o res magra', '30 g'], ['Calamar o pulpo crudos', '45 g'], ['Camarón cocido', '5 piezas / 34 g'], ['Clara de huevo', '2 piezas / 66 g'], ['Filete de pescado', '40 g'], ['Lomo de cerdo', '40 g'], ['Jamón de pechuga de pavo', '2 piezas / 42 g'], ['Milanesa de res o pollo sin piel', '30 g'], ['Molida de res 1-2% grasa', '30 g'], ['Queso cottage 1-2%', '¼ taza / 50 g'], ['Queso panela, fresco o ricota', '30 g'], ['Ostra, ostión y almeja', '40 g'], ['Proteína en polvo', '1/3 scoop'], ['Salmón', '30 g'], ['Surimi', '40 g'], ['Tofu firme', '40 g']],
    'AOA AG': [['Alitas de pollo', '2 piezas / 70 g'], ['Chicharrón de cerdo', '12 g'], ['Costillita de cerdo', '33 g peso neto'], ['Huevo cocido o fresco', '1 pieza / 50 g'], ['Lengua de res cocida', '30 g'], ['Longaniza', '45 g'], ['Pierna o muslo de pollo', '40 g'], ['Nuggets de pollo o queso', '34 g'], ['Queso amarillo', '2 rebanadas / 42 g'], ['Queso blanco o de cabra', '35 g'], ['Queso gouda, mozzarella reducido grasa', '30 g'], ['Queso parmesano', '20 g'], ['Requesón promedio', '½ taza / 40 g'], ['Rib eye', '30 g'], ['Salami', '3 rebanadas / 27 g'], ['Salchicha de pavo', '1 pieza / 61 g'], ['Sardinas tomate', '1 pieza / 38 g'], ['Sierra picada', '35 g'], ['Suadero crudo', '29 g']],
    LBG: [['Leche descremada o semidescremada', '1 taza / 240 g'], ['Leche de soya, kéfir o Vitalínea bebible', '1 taza / 240 g'], ['Sofúl natural', '158 g'], ['Yogurt bajo en grasa', '1/3 taza / 75 g'], ['Yogurt griego natural', '½ taza / 75 g'], ['Yogurt Vitalínea doble 0 sólido', '1 pieza / 165 g']],
    GR: [['Aceite en aerosol', '5 disparos de 1 seg'], ['Aceite de oliva, coco o aguacate', '1 cdita / 5 g'], ['Aceituna negra o verde sin hueso', '5 piezas'], ['Aderezo césar, ranch o italiano', '½ cda'], ['Aguacate Hass', '30 g'], ['Coco fresco', '12 g'], ['Coco rallado endulzado', '1½ cda'], ['Crema entera', '1 cda / 15 g'], ['Crema LALA light', '5 cdas / 80 g'], ['Dip de cebolla', '30 g'], ['Guacamole', '2 cdas'], ['Mantequilla o manteca vegetal', '1 cdita'], ['Mayonesa', '1 cdita / 5 g'], ['Nata', '1 cda / 14 g'], ['Queso crema Philadelphia', '13 g'], ['Salsa Alfredo o tártara', '15 g'], ['Tocino', '1 rebanada / 8 g'], ['Vinagreta casera', '½ cda']],
    GCP: [['Almendras', '10 piezas'], ['Avellana', '9 piezas'], ['Silk almendra o coco con proteína', '240 ml'], ['Cacahuates', '14 piezas'], ['Crema de cacahuate natural', '2 cditas / 10 g'], ['Crema de almendras', '13 g'], ['Harina de almendras', '11 g'], ['Jamón serrano', '15 g'], ['Mazapán sin azúcar', '1 pieza / 25 g'], ['Nuez en mitades', '7 piezas'], ['Nueces picadas', '12 g'], ['Pepperoni', '4 rebanadas'], ['Pistaches', '13 g'], ['Salsa pesto', '4 cditas / 24 g'], ['Semilla de calabaza', '15 g'], ['Semilla de girasol o chía', '¼ cda'], ['Semilla de sésamo, linaza o hemp', '11 g'], ['Tocino vegetariano', '20 g']]
  };

  document.body.innerHTML = `<main><section class="weekly-progress-card" aria-labelledby="progress-label"><div class="boost-heading"><span id="progress-label">Tu semana completada</span><strong id="progress-score" aria-live="polite" aria-atomic="true">0%</strong></div><progress id="weekly-progress" max="100" value="0" aria-labelledby="progress-label" title="Porciones registradas respecto al plan completo de lunes a domingo."></progress><p class="boost-message" id="progress-message"></p><p class="boost-detail"><span id="progress-real"></span><span id="progress-range"></span></p></section><header><div class="app-header"><div><h1>Registro de consumo</h1><p>Elige lo que comiste y marca cada porción. Se guarda sólo en este teléfono y por fecha.</p></div><button class="exit-app" id="exit-app" type="button">Salir</button></div></header><section class="card"><p class="eyebrow">Plan actual</p><select id="plan-select" aria-label="Cambiar plan"></select></section><section class="card"><p class="eyebrow">Día</p><div class="date-row"><input id="date-input" type="date" aria-label="Selecciona el día"><button class="outline-button" id="reset-button" type="button">Reiniciar</button></div></section><section class="card"><p class="eyebrow">Pendiente</p><div class="meal-tabs" id="meal-tabs"></div></section><section class="card"><div class="summary"><strong id="summary-count"></strong><span>porciones consumidas en este día</span></div><div id="meal-content"></div></section><button class="install" id="install-button" type="button">Agregar a pantalla de inicio</button><footer class="app-version">AppNutricion · versión 19</footer></main><section class="sheet" id="sheet" hidden aria-modal="true" role="dialog"><div class="sheet-panel"><div class="sheet-header"><div><h3 id="sheet-title"></h3><p id="sheet-subtitle"></p></div><button class="close-button" id="close-sheet" type="button" aria-label="Cerrar">×</button></div><div class="sheet-content" id="sheet-content"></div></div></section>`;
  document.head.insertAdjacentHTML('beforeend', `<style>.group-card{padding:13px;border:1px solid var(--line);border-radius:14px;background:#fafbf5}.group-card.added-group{border-style:dashed;border-color:#a5b96d;background:#f4f8e8}.group-top{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}.group-name{display:flex;align-items:center;gap:8px;min-width:0}.group-name strong{font-size:16px}.group-name small{display:block;margin-top:2px;color:var(--muted);font-size:12px}.option-button{min-height:36px;border:1px solid #a5b96d;border-radius:9px;padding:0 10px;color:var(--green);background:#fff;font-weight:700;font-size:13px}.portion-grid{display:flex;flex-wrap:wrap;gap:8px;margin-top:13px}.portion-slot{position:relative;display:flex;align-items:center;justify-content:center;width:58px;min-height:58px;padding:5px;border:2px solid #b7c28c;border-radius:12px;background:#fff;color:var(--green);font-weight:700;text-align:center;line-height:1.1}.portion-slot.checked{border-color:var(--green);background:var(--green);color:#fff}.slot-number{font-size:18px}.slot-food{display:block;overflow:hidden;max-width:44px;font-size:10px;text-overflow:ellipsis;white-space:nowrap}.slot-amount{position:absolute;right:3px;bottom:3px;font-size:10px;opacity:.85}.group-note{margin:10px 0 0;color:var(--muted);font-size:12px;line-height:1.35}.extra-button,.complete-button{width:100%;min-height:48px;margin-top:12px;border-radius:12px;font-weight:700}.extra-button{border:1px solid #a5b96d;background:#fff;color:var(--green)}.complete-button{border:0;background:var(--green);color:#fff}.empty{padding:22px 8px 5px;color:var(--muted);text-align:center;line-height:1.45}.sheet{position:fixed;z-index:10;inset:0;display:flex;align-items:flex-end;background:rgba(20,29,12,.45)}.sheet[hidden]{display:none}.sheet-panel{width:min(680px,100%);max-height:88vh;margin:0 auto;overflow:auto;border-radius:20px 20px 0 0;background:#fff;box-shadow:0 -10px 30px rgba(0,0,0,.2)}.sheet-header{position:sticky;top:0;z-index:1;display:flex;justify-content:space-between;gap:14px;padding:16px;border-bottom:1px solid var(--line);background:#fff}.sheet-header h3{margin:0;color:var(--green);font-size:20px}.sheet-header p{margin:4px 0 0;color:var(--muted);font-size:13px}.close-button{width:38px;height:38px;border:1px solid var(--line);border-radius:50%;background:#fff;color:var(--ink);font-size:21px}.sheet-content{padding:14px 16px 28px}.sheet-section-title{margin:17px 0 8px;color:var(--green);font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase}.food-list,.group-picker{display:grid;gap:8px}.food-row,.picker-row{display:flex;align-items:center;gap:10px;min-height:57px;padding:9px;border:1px solid var(--line);border-radius:12px;background:#fafbf6}.food-copy,.picker-copy{min-width:0;flex:1}.food-copy strong,.picker-copy strong{display:block;font-size:15px}.food-copy small,.picker-copy small{display:block;margin-top:3px;color:var(--muted);font-size:12px}.favorite{width:38px;height:38px;border:0;border-radius:10px;background:#fff8cb;color:#7b6800;font-size:21px}.add-food{min-height:38px;border:0;border-radius:9px;padding:0 11px;background:var(--green);color:#fff;font-size:13px;font-weight:700}.picker-row{width:100%;text-align:left}.picker-row .code{min-width:52px}@media(max-width:390px){.group-name strong{font-size:15px}.option-button{padding:0 8px;font-size:12px}.portion-slot{width:54px;min-height:54px}}</style>`);

  document.head.insertAdjacentHTML('beforeend', '<style>.app-header{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}.app-header p{max-width:430px}.exit-app{flex:0 0 auto;min-height:38px;border:1px solid #a5b96d;border-radius:9px;padding:0 12px;background:#fff;color:var(--green);font-weight:700}#plan-select{width:100%;height:46px;border:1px solid var(--line);border-radius:11px;padding:0 12px;background:#fcfdf9;color:var(--ink);font-weight:700}.portion-row{display:flex;align-items:center;gap:10px}.portion-row .portion-grid{flex:1}.plus-slot{flex:0 0 auto;border-style:dashed;background:#f4f8e8}.undo-button{width:100%;min-height:42px;margin:0 0 12px;border:1px solid #a5b96d;border-radius:11px;background:#fff;color:var(--green);font-weight:700}.review-button{border-color:#d4b662;color:#665400;background:#fffdf4}.meal-summary{display:grid;gap:8px}.meal-summary-row{padding:11px 12px;border:1px solid var(--line);border-radius:11px;background:#fafbf6;line-height:1.4}.meal-summary-row strong{color:var(--green)}.meal-summary-row span{color:var(--muted)}</style>');
  const savedPerson = localStorage.getItem('registro-consumo:plan-activo');
  const state = { person: plans[savedPerson] ? savedPerson : 'ruben', mealIndex: 0, date: localDate(), pickerCode: null, pickerMode: null, search: '' };
  const $ = (selector) => document.querySelector(selector);
  const planSelect = $('#plan-select'), mealTabs = $('#meal-tabs'), dateInput = $('#date-input'), mealContent = $('#meal-content'), summaryCount = $('#summary-count'), sheet = $('#sheet'), sheetTitle = $('#sheet-title'), sheetSubtitle = $('#sheet-subtitle'), sheetContent = $('#sheet-content');
  function localDate() { const today = new Date(), offset = today.getTimezoneOffset() * 60000; return new Date(today.getTime() - offset).toISOString().slice(0, 10); }
  function planForDate(person, date) { return (date < planEffectiveDate ? previousPlans : plans)[person]; }
  function activePlan() { return planForDate(state.person, state.date); }
  function dayKey(person = state.person, date = state.date) { return `registro-consumo:v2:${person}:${date}`; }
  function favoriteKey() { return `registro-consumo:favoritos:v1:${state.person}`; }
  function readDay(person = state.person, date = state.date) { try { return JSON.parse(localStorage.getItem(dayKey(person, date))) || { meals: {} }; } catch { return { meals: {} }; } }
  function saveDay(day) { localStorage.setItem(dayKey(), JSON.stringify(day)); }
  function favorites() { try { return new Set(JSON.parse(localStorage.getItem(favoriteKey())) || []); } catch { return new Set(); } }
  function saveFavorites(list) { localStorage.setItem(favoriteKey(), JSON.stringify([...list])); }
  function group(code) { return activePlan().groups.find((entry) => entry[0] === code); }
  function sum(items) { return items.reduce((total, item) => total + item.amount, 0); }
  function fmt(value) { return `${value === 0.5 ? '½' : value} ${value === 1 ? 'porción' : 'porciones'}`; }
  function records(mealIndex, code) { return readDay().meals?.[mealIndex]?.groups?.[code]?.items || []; }
  function groupAdded(mealIndex, code) { return Boolean(readDay().meals?.[mealIndex]?.groups?.[code]?.added); }
  function completed(mealIndex) { return Boolean(readDay().meals?.[mealIndex]?.completed); }
  function total(code) { return group(code)[2].reduce((totalAmount, amount) => totalAmount + amount, 0); }
  function priorConsumed(mealIndex, code) { return activePlan().meals.reduce((totalAmount, meal, index) => index < mealIndex && completed(index) ? totalAmount + sum(records(index, code)) : totalAmount, 0); }
  function planned(mealIndex, code) {
    let carry = 0;
    for (let index = 0; index <= mealIndex; index += 1) {
      const baseline = group(code)[2][index] || 0;
      const allocation = Math.max(0, baseline - carry);
      const remainingAdjustment = Math.max(0, carry - baseline);
      if (index === mealIndex) return allocation;
      const actual = completed(index) ? sum(records(index, code)) : allocation;
      carry = remainingAdjustment + actual - allocation;
    }
    return group(code)[2][mealIndex] || 0;
  }
  function capacity(mealIndex, code) { return Math.max(0, total(code) - priorConsumed(mealIndex, code) - sum(records(mealIndex, code))); }
  function slots(mealIndex, code) { const result = records(mealIndex, code).map((item, index) => ({ item, index, amount: item.amount })); let empty = Math.max(0, planned(mealIndex, code) - sum(records(mealIndex, code))); while (empty > 0) { const amount = empty >= 1 ? 1 : empty; result.push({ item: null, amount, index: result.length }); empty -= amount; } return result; }
  function add(code, name) { const expected = planned(state.mealIndex, code), current = sum(records(state.mealIndex, code)), amount = current < expected ? Math.min(1, expected - current) : 1; if (amount > capacity(state.mealIndex, code)) return; const day = readDay(); day.meals[state.mealIndex] ||= { groups: {} }; day.meals[state.mealIndex].groups ||= {}; day.meals[state.mealIndex].groups[code] ||= { items: [] }; day.meals[state.mealIndex].groups[code].items.push({ name, amount }); saveDay(day); render(); renderSheet(); }
  function remove(code, index) { const day = readDay(), items = day.meals?.[state.mealIndex]?.groups?.[code]?.items || []; if (items[index]) items.splice(index, 1); saveDay(day); render(); renderSheet(); }
  function openFoods(code) { state.pickerCode = code; state.pickerMode = 'foods'; state.search = ''; sheet.hidden = false; renderSheet(); }
  function openSummary() { state.pickerCode = null; state.pickerMode = 'summary'; sheet.hidden = false; renderSheet(); }
  function closeSheet() { sheet.hidden = true; state.pickerCode = null; state.pickerMode = null; }
  function openGroups() { state.pickerMode = 'groups'; state.pickerCode = null; sheet.hidden = false; renderSheet(); }
  function addGroup(code) { const day = readDay(); day.meals[state.mealIndex] ||= { groups: {} }; day.meals[state.mealIndex].groups ||= {}; day.meals[state.mealIndex].groups[code] ||= { items: [] }; day.meals[state.mealIndex].groups[code].added = true; saveDay(day); closeSheet(); render(); }
  function toggleFavorite(code, name) { const list = favorites(), key = `${code}|${name}`; list.has(key) ? list.delete(key) : list.add(key); saveFavorites(list); renderFoodResults($('#food-results'), code); }
  function complete() { const day = readDay(); day.meals[state.mealIndex] ||= { groups: {} }; day.meals[state.mealIndex].completed = true; saveDay(day); const next = activePlan().meals.findIndex((meal, index) => !completed(index)); state.mealIndex = next === -1 ? 0 : next; render(); }
  function previousCompletedIndex() { const hasPending = activePlan().meals.some((meal, index) => !completed(index)); let index = hasPending ? state.mealIndex - 1 : activePlan().meals.length - 1; for (; index >= 0; index -= 1) if (completed(index)) return index; return -1; }
  function reopenPrevious() { const index = previousCompletedIndex(); if (index < 0) return; const day = readDay(); day.meals[index].completed = false; saveDay(day); state.mealIndex = index; render(); }
  function activeGroups() { const groups = activePlan().groups, added = ([code]) => groupAdded(state.mealIndex, code); return [...groups.filter((entry) => !added(entry) && (planned(state.mealIndex, entry[0]) || records(state.mealIndex, entry[0]).length)), ...groups.filter(added)]; }
  function additionalGroups() { const visibleCodes = new Set(activeGroups().map(([code]) => code)); return activePlan().groups.filter(([code]) => total(code) > 0 && !visibleCodes.has(code) && capacity(state.mealIndex, code) > 0); }
  function dailyProgress(plan, day) {
    let target = 0, covered = 0;
    plan.groups.forEach(([code, name, portions]) => {
      const allowance = portions.reduce((amount, portion) => amount + portion, 0);
      const consumed = plan.meals.reduce((amount, meal, index) => amount +
        (day.meals?.[index]?.groups?.[code]?.items || []).reduce((subtotal, item) =>
          subtotal + (Number.isFinite(item.amount) && item.amount > 0 ? item.amount : 0), 0), 0);
      target += allowance;
      covered += Math.min(allowance, consumed);
    });
    const ratio = target > 0 ? Math.min(1, covered / target) : 0;
    // Reserve 100% for the complete plan, even when rounding a near-full day.
    const complete = target > 0 && covered >= target;
    return {
      covered, target,
      compliance: complete ? 100 : Math.min(99, Math.round(ratio * 100))
    };
  }
  function weekDates(date) {
    // Date-only arithmetic in UTC keeps calendar weeks stable across DST changes.
    const monday = new Date(`${date}T12:00:00Z`);
    monday.setUTCDate(monday.getUTCDate() - (monday.getUTCDay() + 6) % 7);
    return Array.from({ length: 7 }, (_, index) => {
      const day = new Date(monday);
      day.setUTCDate(monday.getUTCDate() + index);
      return day.toISOString().slice(0, 10);
    });
  }
  function weeklyProgress(person, date, loadDay) {
    const dates = weekDates(date);
    const totals = dates.reduce((all, day) => {
      const progress = dailyProgress(planForDate(person, day), loadDay(person, day));
      all.covered += progress.covered;
      all.target += progress.target;
      return all;
    }, { covered: 0, target: 0 });
    const ratio = totals.target > 0 ? Math.min(1, totals.covered / totals.target) : 0;
    const complete = totals.target > 0 && totals.covered >= totals.target;
    return { ...totals, dates, compliance: complete ? 100 : Math.min(99.9, Math.round(ratio * 1000) / 10) };
  }
  function renderProgress() {
    const progress = weeklyProgress(state.person, state.date, readDay);
    const percentage = progress.compliance.toLocaleString('es-MX', { maximumFractionDigits: 1 });
    const shortDate = date => new Date(`${date}T12:00:00Z`).toLocaleDateString('es-MX', { day: 'numeric', month: 'short', timeZone: 'UTC' });
    $('#progress-label').textContent = `Semana de ${activePlan().label}`;
    $('#progress-score').textContent = `${percentage}%`;
    $('#weekly-progress').value = progress.compliance;
    $('#weekly-progress').setAttribute('aria-valuetext', `${percentage}% de la semana completado`);
    $('#progress-range').textContent = `${shortDate(progress.dates[0])} – ${shortDate(progress.dates[6])} · lun–dom`;
    $('#progress-real').textContent = `${progress.covered} de ${progress.target} porciones de la semana`;
    $('#progress-message').textContent = progress.compliance === 100 ? '¡Meta de la semana alcanzada!' :
      progress.compliance >= 75 ? '¡Ya estás muy cerca!' :
      progress.compliance >= 50 ? '¡Ya llevas la mitad o más, sigue así!' :
      progress.covered > 0 ? 'Cada porción suma para tu semana.' : 'Una nueva semana para sumar, paso a paso.';
  }
  function render() {
    renderProgress();
    dateInput.value = state.date; planSelect.replaceChildren(); Object.entries(plans).forEach(([id, plan]) => { const option = document.createElement('option'); option.value = id; option.textContent = plan.label; option.selected = id === state.person; planSelect.appendChild(option); }); planSelect.onchange = () => { state.person = planSelect.value; localStorage.setItem('registro-consumo:plan-activo', state.person); state.mealIndex = activePlan().meals.findIndex((meal, index) => !completed(index)); if (state.mealIndex < 0) state.mealIndex = 0; render(); };
    mealTabs.replaceChildren(); const upcoming = activePlan().meals.map((meal, index) => ({ meal, index })).filter(({ index }) => !completed(index)); upcoming.forEach(({ meal, index }) => { const button = document.createElement('button'); button.type = 'button'; button.textContent = meal; button.className = state.mealIndex === index ? 'active' : ''; button.onclick = () => { state.mealIndex = index; render(); }; mealTabs.appendChild(button); });
    const dailyTotal = activePlan().groups.reduce((all, [code]) => all + total(code), 0); const eaten = activePlan().groups.reduce((all, [code]) => all + activePlan().meals.reduce((mealTotal, meal, index) => mealTotal + sum(records(index, code)), 0), 0); summaryCount.textContent = `${fmt(eaten)} de ${fmt(dailyTotal)}`; mealContent.replaceChildren(); const undoIndex = previousCompletedIndex(); if (undoIndex >= 0) { const undo = document.createElement('button'); undo.type = 'button'; undo.className = 'undo-button'; undo.textContent = `↶ Corregir ${activePlan().meals[undoIndex].toLowerCase()}`; undo.onclick = reopenPrevious; mealContent.appendChild(undo); } const review = document.createElement('button'); review.type = 'button'; review.className = 'undo-button review-button'; review.textContent = '☰ Ver lo que he consumido'; review.onclick = openSummary; mealContent.appendChild(review);
    if (!upcoming.length) { mealContent.innerHTML = '<p class="empty"><strong>¡Día completado!</strong><br>Ya registraste todas las comidas. Cambia de fecha para iniciar otro día.</p>'; return; }
    if (completed(state.mealIndex)) { state.mealIndex = upcoming[0].index; render(); return; }
    const title = document.createElement('div'); title.className = 'meal-title'; title.innerHTML = `<h2>${activePlan().meals[state.mealIndex]}</h2><span>Marca lo que comiste</span>`; mealContent.appendChild(title); const list = document.createElement('div'); list.className = 'tracker-list';
    activeGroups().forEach(([code, name]) => { const wanted = planned(state.mealIndex, code), actual = sum(records(state.mealIndex, code)), card = document.createElement('div'); card.className = `group-card${groupAdded(state.mealIndex, code) ? ' added-group' : ''}`; const top = document.createElement('div'); top.className = 'group-top'; top.innerHTML = `<div class="group-name"><span class="code">${code}</span><span><strong>${name}</strong><small>${wanted ? `Planeado aquí: ${fmt(wanted)}` : 'Agregado a esta comida'}${actual > wanted ? ` · adicional: ${fmt(actual - wanted)}` : ''}</small></span></div>`; const options = document.createElement('button'); options.type = 'button'; options.className = 'option-button'; options.textContent = 'Ver opciones'; options.onclick = () => openFoods(code); top.appendChild(options); card.appendChild(top); const row = document.createElement('div'); row.className = 'portion-row'; const grid = document.createElement('div'); grid.className = 'portion-grid'; slots(state.mealIndex, code).forEach((slot) => { const button = document.createElement('button'); button.type = 'button'; button.className = `portion-slot${slot.item ? ' checked' : ''}`; if (slot.item) { button.title = `Quitar ${slot.item.name}`; button.innerHTML = `<span class="slot-food">✓ ${slot.item.name}</span><span class="slot-amount">${slot.amount}</span>`; button.onclick = () => remove(code, slot.index); } else { button.title = 'Marcar sin detalle'; button.innerHTML = `<span class="slot-number">○</span><span class="slot-amount">${slot.amount}</span>`; button.onclick = () => add(code, 'Sin detalle'); } grid.appendChild(button); }); row.appendChild(grid); const available = capacity(state.mealIndex, code); if (available) { const more = document.createElement('button'); more.type = 'button'; more.className = 'portion-slot plus-slot'; more.title = 'Agregar otra porción'; more.innerHTML = '<span class="slot-number">＋</span>'; more.onclick = () => add(code, 'Sin detalle'); row.appendChild(more); } card.appendChild(row); const note = document.createElement('p'); note.className = 'group-note'; note.textContent = available ? `Disponible hoy: ${fmt(available)}.` : 'Ya no quedan porciones disponibles de este grupo hoy.'; card.appendChild(note); list.appendChild(card); }); mealContent.appendChild(list);
    if (additionalGroups().length) { const more = document.createElement('button'); more.type = 'button'; more.className = 'extra-button'; more.textContent = '＋ Agregar otro grupo de alimento'; more.onclick = openGroups; mealContent.appendChild(more); } const done = document.createElement('button'); done.type = 'button'; done.className = 'complete-button'; done.textContent = `✓ Completar ${activePlan().meals[state.mealIndex].toLowerCase()}`; done.onclick = complete; mealContent.appendChild(done); mealContent.insertAdjacentHTML('beforeend', '<p class="hint">Al completar, lo que no consumiste pasa a la siguiente comida; lo extra se descuenta automáticamente.</p>');
  }
  function renderSheet() {
    if (sheet.hidden) return; sheetContent.replaceChildren();
    if (state.pickerMode === 'summary') { sheetTitle.textContent = 'Lo que has consumido'; sheetSubtitle.textContent = 'Referencia rápida por comida.'; const list = document.createElement('div'); list.className = 'meal-summary'; activePlan().meals.forEach((meal, mealIndex) => { const row = document.createElement('div'); row.className = 'meal-summary-row'; const consumed = activePlan().groups.map(([code, name]) => ({ code, name, amount: sum(records(mealIndex, code)) })).filter(({ amount }) => amount); const title = document.createElement('strong'); title.textContent = `${meal}${completed(mealIndex) ? ' ✓' : ''}`; row.appendChild(title); const detail = document.createElement('span'); detail.textContent = consumed.length ? ` · ${consumed.map(({ name, amount }) => `${name.replace(' sin grasa', '').replace(' bajos grasa', '').replace(' altos grasa', '')} ${amount}`).join(' · ')}` : ' · Sin porciones registradas'; row.appendChild(detail); list.appendChild(row); }); sheetContent.appendChild(list); return; }
    if (state.pickerMode === 'groups') { sheetTitle.textContent = 'Agregar otro grupo'; sheetSubtitle.textContent = 'Grupos autorizados que aún no aparecen en esta comida.'; const list = document.createElement('div'); list.className = 'group-picker'; additionalGroups().forEach(([code, name]) => { const available = capacity(state.mealIndex, code); const button = document.createElement('button'); button.type = 'button'; button.className = 'picker-row'; button.innerHTML = `<span class="code">${code}</span><span class="picker-copy"><strong>${name}</strong><small>Disponible hoy: ${fmt(available)}</small></span><span>＋</span>`; button.onclick = () => addGroup(code); list.appendChild(button); }); if (!list.children.length) list.innerHTML = '<p class="empty">No quedan otros grupos autorizados para agregar en esta comida.</p>'; sheetContent.appendChild(list); return; }
    const [code, name] = group(state.pickerCode), available = capacity(state.mealIndex, code);
    sheetTitle.textContent = name;
    sheetSubtitle.textContent = available ? `${fmt(available)} disponible hoy` : 'No quedan porciones disponibles hoy';
    const search = document.createElement('input');
    search.type = 'search';
    search.placeholder = 'Buscar alimento';
    search.setAttribute('aria-label', 'Buscar alimento');
    search.value = state.search;
    const results = document.createElement('div');
    results.id = 'food-results';
    // Keep the same focused input mounted so the mobile keyboard and caret stay put.
    search.oninput = () => { state.search = search.value; renderFoodResults(results, code); };
    sheetContent.append(search, results);
    renderFoodResults(results, code);
  }
  function renderFoodResults(results, code) {
    results.replaceChildren();
    const stars = favorites(), query = state.search.trim().toLocaleLowerCase('es-MX'), matches = (foods[code] || []).filter(([food, portion]) => !query || `${food} ${portion}`.toLocaleLowerCase('es-MX').includes(query)), favoriteFoods = matches.filter(([food]) => stars.has(`${code}|${food}`));
    const section = (label, items) => { if (!items.length) return; const heading = document.createElement('p'); heading.className = 'sheet-section-title'; heading.textContent = label; results.appendChild(heading); const list = document.createElement('div'); list.className = 'food-list'; items.forEach(([food, portion]) => { const row = document.createElement('div'); row.className = 'food-row'; const star = document.createElement('button'); star.type = 'button'; star.className = 'favorite'; star.textContent = stars.has(`${code}|${food}`) ? '★' : '☆'; star.onclick = () => toggleFavorite(code, food); const copy = document.createElement('span'); copy.className = 'food-copy'; copy.innerHTML = `<strong>${food}</strong><small>${portion} = 1 porción</small>`; row.append(star, copy); list.appendChild(row); }); results.appendChild(list); };
    section('Favoritos', favoriteFoods); section(favoriteFoods.length ? 'Todas las opciones' : 'Opciones', matches.filter(([food]) => !stars.has(`${code}|${food}`))); if (!matches.length) results.insertAdjacentHTML('beforeend', '<p class="empty">No encontramos ese alimento en esta lista.</p>');
  }
  dateInput.onchange = () => { state.date = dateInput.value || localDate(); state.mealIndex = activePlan().meals.findIndex((meal, index) => !completed(index)); if (state.mealIndex < 0) state.mealIndex = 0; render(); };
  $('#reset-button').onclick = () => { if (!confirm(`¿Reiniciar el registro de ${activePlan().label} para este día?`)) return; localStorage.removeItem(dayKey()); state.mealIndex = 0; render(); };
  $('#close-sheet').onclick = closeSheet; sheet.onclick = (event) => { if (event.target === sheet) closeSheet(); }; $('#exit-app').onclick = () => { window.close(); window.setTimeout(() => { if (document.visibilityState === 'visible' && window.history.length > 1) window.history.back(); }, 150); };
  let deferredInstallPrompt;
  window.addEventListener('beforeinstallprompt', (event) => { event.preventDefault(); deferredInstallPrompt = event; $('#install-button').style.display = 'block'; });
  $('#install-button').onclick = async () => { if (!deferredInstallPrompt) return; deferredInstallPrompt.prompt(); await deferredInstallPrompt.userChoice; deferredInstallPrompt = null; $('#install-button').style.display = 'none'; };
  window.addEventListener('appinstalled', () => { $('#install-button').style.display = 'none'; });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
  render();
})();
