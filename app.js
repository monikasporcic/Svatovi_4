
const STORAGE_KEY = 'svatovi-planer-pro-v3';
const ZOOM_KEY = 'svatovi-planer-hall-zoom-v3';
const DEFAULT_STATE = {
  guestsText: "Mladenka Ana Horvat,mladenka,mladenci\nMladoženja Marko Marić,mladoženja,mladenci\nKuma Ivana Kovač,mladenka,kumovi\nKum Ivan Novak,mladoženja,kumovi\nMama mladenke Marija Horvat,mladenka,obitelj\nTata mladenke Petar Horvat,mladenka,obitelj\nMama mladoženje Katarina Marić,mladoženja,obitelj\nTata mladoženje Josip Marić,mladoženja,obitelj\nPetra Radić,mladenka,fakultet\nMatej Rajić,mladoženja,rodbina\nTea Brkić,mladenka,bratići\nKarlo Božić Šimić,mladoženja,\nLea Blažević,mladenka,\nTomislav Marić,mladoženja,kolegice\nTea Horvat,mladenka,rodbina\nMario Kralj,mladoženja,kolegice\nMarija Grgić,mladenka,\nNikola Radić Vidović,mladoženja,susjedi\nLucija Kralj,mladenka,posao\nJosip Barišić,mladoženja,obitelj\nLana Kralj,mladenka,kolegice\nIvan Božić,mladoženja,fakultet\nTea Vuković,mladenka,fakultet\nDino Milić,mladoženja,\nPetra Milić,mladenka,bratići\nLovro Vidović,mladoženja,kolegice\nTea Horvat Kovač,mladenka,\nStjepan Horvat,mladoženja,fakultet\nIva Milić Pavić,mladenka,prijatelji\nKarlo Barišić,mladoženja,\nLea Marić,mladenka,susjedi\nGabriel Vidović,mladoženja,fakultet\nIvana Novak Blažević,mladenka,susjedi\nKarlo Blažević,mladoženja,kolegice\nTea Vidović,mladenka,\nGabriel Milić,mladoženja,\nMarija Horvat Pavić,mladenka,rodbina\nMario Knežević,mladoženja,obitelj\nEma Tomić,mladenka,\nJosip Vidović,mladoženja,kolegice\nIva Knežević,mladenka,\nLovro Radić,mladoženja,\nAna Milić,mladenka,\nDominik Novak,mladoženja,\nLea Perić,mladenka,prijatelji\nPetar Babić,mladoženja,\nMartina Horvat,mladenka,obitelj\nMarko Perić,mladoženja,obitelj\nMarija Brkić,mladenka,prijatelji\nBorna Vuković Pavić,mladoženja,\nMatea Tomić,mladenka,\nIvan Kovač,mladoženja,bratići\nPaula Babić Kovač,mladenka,obitelj\nDominik Šimić,mladoženja,rodbina\nMartina Kralj,mladenka,susjedi\nMihael Pavić,mladoženja,bratići\nMartina Pavić,mladenka,kolegice\nDino Božić,mladoženja,prijatelji\nHelena Vuković,mladenka,obitelj\nFilip Kovač,mladoženja,prijatelji\nIva Babić,mladenka,obitelj\nBorna Tomić Jurić,mladoženja,rodbina\nEma Tomić Horvat,mladenka,susjedi\nLuka Jurić,mladoženja,posao\nKatarina Novak,mladenka,posao\nMario Babić,mladoženja,bratići\nLana Perić,mladenka,\nStjepan Kovač,mladoženja,posao\nDora Rajić,mladenka,obitelj\nIvan Rajić,mladoženja,bratići\nMarija Grgić Božić,mladenka,\nGabriel Novak,mladoženja,rodbina\nMartina Marić,mladenka,posao\nDino Marić Vidović,mladoženja,rodbina\nAna Tomić,mladenka,posao\nStjepan Perić,mladoženja,posao\nLea Vidović,mladenka,bratići\nTomislav Barišić,mladoženja,fakultet\nHelena Vidović,mladenka,\nGabriel Pavić,mladoženja,rodbina\nEma Jurić,mladenka,\nAntonio Vidović,mladoženja,bratići\nNika Barišić,mladenka,susjedi\nBorna Brkić,mladoženja,rodbina\nIvana Kovač,mladenka,fakultet\nAnte Perić,mladoženja,fakultet\nMia Babić,mladenka,bratići\nKarlo Horvat Milić,mladoženja,rodbina\nLana Milić,mladenka,susjedi\nStjepan Blažević,mladoženja,susjedi\nIvana Knežević,mladenka,posao\nAnte Milić,mladoženja,posao\nHelena Rajić,mladenka,bratići\nMario Pavić,mladoženja,bratići\nLana Horvat,mladenka,prijatelji\nFilip Jurić,mladoženja,bratići\nEma Pavić,mladenka,posao\nKarlo Tomić,mladoženja,\nIva Božić,mladenka,posao\nMarko Vuković,mladoženja,obitelj\nIvana Kralj,mladenka,kolegice\nDino Kovač,mladoženja,\nMatea Tomić Kovač,mladenka,\nMario Barišić,mladoženja,\nLana Blažević,mladenka,susjedi\nBorna Knežević,mladoženja,susjedi\nLucija Barišić,mladenka,bratići\nNikola Brkić,mladoženja,susjedi\nAna Božić Marić,mladenka,\nIvan Vuković,mladoženja,fakultet\nIvana Perić,mladenka,susjedi\nMihael Pavić Barišić,mladoženja,bratići\nNika Pavić,mladenka,\nLuka Babić,mladoženja,prijatelji\nLea Radić,mladenka,kolegice\nLuka Milić,mladoženja,rodbina\nIva Kralj,mladenka,rodbina\nNikola Marić,mladoženja,fakultet\nAna Novak,mladenka,obitelj\nMatej Tomić,mladoženja,\nLea Novak,mladenka,prijatelji\nMihael Kovač Radić,mladoženja,susjedi\nPaula Vidović,mladenka,kolegice\nPetar Blažević,mladoženja,\nKatarina Blažević,mladenka,fakultet\nStjepan Marić Božić,mladoženja,\nTea Knežević,mladenka,prijatelji\nMario Vidović,mladoženja,posao\nMartina Knežević,mladenka,rodbina\nNikola Babić,mladoženja,bratići\nDora Kralj Vuković,mladenka,susjedi\nMario Grgić,mladoženja,susjedi\nEma Kralj,mladenka,prijatelji\nGabriel Rajić Vidović,mladoženja,obitelj\nAna Blažević,mladenka,\nPetar Perić,mladoženja,rodbina\nDora Babić Barišić,mladenka,bratići\nMarko Pavić,mladoženja,posao\nMatea Grgić,mladenka,fakultet\nGabriel Božić Radić,mladoženja,bratići\nNika Blažević,mladenka,bratići\nFilip Novak Babić,mladoženja,\nMartina Babić,mladenka,\nDino Blažević,mladoženja,prijatelji\nPetra Barišić,mladenka,prijatelji\nBorna Barišić,mladoženja,rodbina\nHelena Barišić,mladenka,bratići\nAntonio Knežević,mladoženja,\nLea Šimić,mladenka,fakultet\nAntonio Rajić Božić,mladoženja,obitelj\nHelena Babić,mladenka,fakultet\nLovro Perić,mladoženja,fakultet\nHelena Milić,mladenka,kolegice\nStjepan Jurić,mladoženja,fakultet\nDora Kovač Tomić,mladenka,prijatelji\nJosip Perić,mladoženja,susjedi\nPetra Šimić,mladenka,\nLovro Jurić,mladoženja,fakultet\nNika Kralj Milić,mladenka,\nFilip Pavić,mladoženja,\nPetra Novak,mladenka,rodbina\nStjepan Brkić,mladoženja,rodbina\nNika Grgić,mladenka,\nAntonio Jurić,mladoženja,fakultet\nEma Babić,mladenka,prijatelji\nMarko Marić,mladoženja,prijatelji\nEma Šimić,mladenka,bratići\nLovro Rajić,mladoženja,bratići\nIva Milić,mladenka,kolegice\nDominik Babić,mladoženja,\nHelena Božić,mladenka,kolegice\nAnte Pavić,mladoženja,\nDora Jurić,mladenka,kolegice\nDominik Perić,mladoženja,\nDora Grgić Šimić,mladenka,\nPetar Grgić,mladoženja,bratići\nAna Horvat Milić,mladenka,\nIvan Tomić,mladoženja,\nKatarina Babić Grgić,mladenka,posao\nGabriel Pavić Kralj,mladoženja,\nLea Milić,mladenka,rodbina\nMihael Tomić,mladoženja,obitelj\nKatarina Kovač,mladenka,obitelj\nLuka Barišić,mladoženja,\nSara Blažević,mladenka,prijatelji\nDominik Radić,mladoženja,kolegice\nMia Božić,mladenka,\nMarko Grgić Jurić,mladoženja,rodbina\nPaula Tomić,mladenka,susjedi\nFilip Vidović,mladoženja,rodbina\nAna Jurić,mladenka,kolegice\nDino Barišić,mladoženja,rodbina\nTea Radić,mladenka,prijatelji\nMihael Blažević Perić,mladoženja,\nDora Vidović,mladenka,\nDino Šimić,mladoženja,posao\nIva Rajić Perić,mladenka,kolegice\nDominik Grgić Šimić,mladoženja,kolegice\nEma Kovač,mladenka,\nFilip Knežević,mladoženja,\nMia Pavić,mladenka,posao\nNikola Pavić,mladoženja,rodbina\nLana Brkić,mladenka,\nMatej Barišić Babić,mladoženja,\nPaula Babić,mladenka,\nStjepan Vidović,mladoženja,susjedi\nNika Brkić Božić,mladenka,\nNikola Rajić,mladoženja,fakultet\nPetra Vidović,mladenka,\nAntonio Božić,mladoženja,kolegice\nSara Vidović,mladenka,kolegice\nMihael Vuković,mladoženja,bratići\nMia Horvat,mladenka,\nBorna Babić,mladoženja,\nDora Blažević,mladenka,susjedi\nMatej Kralj,mladoženja,rodbina\nLucija Radić,mladenka,\nMihael Perić,mladoženja,posao\nPaula Grgić,mladenka,posao\nMarko Knežević,mladoženja,rodbina\nIvana Blažević,mladenka,kolegice\nMario Božić,mladoženja,\nHelena Perić Babić,mladenka,fakultet\nMarko Rajić,mladoženja,fakultet\nIva Barišić,mladenka,kolegice\nDominik Grgić Rajić,mladoženja,obitelj\nKatarina Milić,mladenka,obitelj\nLovro Božić Vuković,mladoženja,\nPaula Pavić,mladenka,\nStjepan Milić,mladoženja,rodbina\nNika Kralj,mladenka,\nPetar Knežević Šimić,mladoženja,\nMatea Blažević,mladenka,rodbina\nKarlo Kovač,mladoženja,obitelj\nKatarina Vidović,mladenka,susjedi\nBorna Božić,mladoženja,prijatelji\nMia Grgić,mladenka,rodbina\nLuka Vidović,mladoženja,\nMia Tomić Knežević,mladenka,prijatelji\nTomislav Božić,mladoženja,prijatelji\nMia Novak,mladenka,bratići\nLuka Kovač Božić,mladoženja,obitelj\nKatarina Babić Blažević,mladenka,obitelj\nIvan Grgić,mladoženja,bratići\nSara Kovač,mladenka,susjedi\nDino Knežević,mladoženja,kolegice\nMarija Božić,mladenka,susjedi\nIvan Barišić Kralj,mladoženja,obitelj\nBarbara Rajić,mladenka,\nFilip Babić,mladoženja,fakultet",
  tables: [{"id": "t1", "name": "Stol 1", "seats": 10, "type": "mladenci", "x": 70, "y": 360, "guests": [null, null, null, null, null, null, null, null, null, null]}, {"id": "t2", "name": "Stol 2", "seats": 10, "type": "kumovi", "x": 315, "y": 360, "guests": [null, null, null, null, null, null, null, null, null, null]}, {"id": "t3", "name": "Stol 3", "seats": 10, "type": "obitelj", "x": 560, "y": 360, "guests": [null, null, null, null, null, null, null, null, null, null]}, {"id": "t4", "name": "Stol 4", "seats": 10, "type": "obitelj", "x": 805, "y": 360, "guests": [null, null, null, null, null, null, null, null, null, null]}, {"id": "t5", "name": "Stol 5", "seats": 10, "type": "obitelj", "x": 1050, "y": 360, "guests": [null, null, null, null, null, null, null, null, null, null]}, {"id": "t6", "name": "Stol 6", "seats": 10, "type": "standard", "x": 70, "y": 585, "guests": [null, null, null, null, null, null, null, null, null, null]}, {"id": "t7", "name": "Stol 7", "seats": 10, "type": "standard", "x": 315, "y": 585, "guests": [null, null, null, null, null, null, null, null, null, null]}, {"id": "t8", "name": "Stol 8", "seats": 10, "type": "standard", "x": 560, "y": 585, "guests": [null, null, null, null, null, null, null, null, null, null]}, {"id": "t9", "name": "Stol 9", "seats": 10, "type": "standard", "x": 805, "y": 585, "guests": [null, null, null, null, null, null, null, null, null, null]}, {"id": "t10", "name": "Stol 10", "seats": 10, "type": "standard", "x": 1050, "y": 585, "guests": [null, null, null, null, null, null, null, null, null, null]}, {"id": "t11", "name": "Stol 11", "seats": 8, "type": "standard", "x": 70, "y": 810, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t12", "name": "Stol 12", "seats": 8, "type": "standard", "x": 315, "y": 810, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t13", "name": "Stol 13", "seats": 8, "type": "standard", "x": 560, "y": 810, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t14", "name": "Stol 14", "seats": 8, "type": "standard", "x": 805, "y": 810, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t15", "name": "Stol 15", "seats": 8, "type": "standard", "x": 1050, "y": 810, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t16", "name": "Stol 16", "seats": 8, "type": "standard", "x": 70, "y": 1035, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t17", "name": "Stol 17", "seats": 8, "type": "standard", "x": 315, "y": 1035, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t18", "name": "Stol 18", "seats": 8, "type": "standard", "x": 560, "y": 1035, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t19", "name": "Stol 19", "seats": 8, "type": "standard", "x": 805, "y": 1035, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t20", "name": "Stol 20", "seats": 8, "type": "standard", "x": 1050, "y": 1035, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t21", "name": "Stol 21", "seats": 8, "type": "standard", "x": 70, "y": 1260, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t22", "name": "Stol 22", "seats": 8, "type": "standard", "x": 315, "y": 1260, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t23", "name": "Stol 23", "seats": 8, "type": "standard", "x": 560, "y": 1260, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t24", "name": "Stol 24", "seats": 8, "type": "standard", "x": 805, "y": 1260, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t25", "name": "Stol 25", "seats": 8, "type": "standard", "x": 1050, "y": 1260, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t26", "name": "Stol 26", "seats": 8, "type": "standard", "x": 70, "y": 1485, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t27", "name": "Stol 27", "seats": 8, "type": "standard", "x": 315, "y": 1485, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t28", "name": "Stol 28", "seats": 8, "type": "standard", "x": 560, "y": 1485, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t29", "name": "Stol 29", "seats": 8, "type": "standard", "x": 805, "y": 1485, "guests": [null, null, null, null, null, null, null, null]}, {"id": "t30", "name": "Stol 30", "seats": 8, "type": "standard", "x": 1050, "y": 1485, "guests": [null, null, null, null, null, null, null, null]}]
};

let state = loadState();
let selectedGuestId = null;
let draggingGuestId = null;
let draggingTableId = null;
let dragOffset = {x:0,y:0};
let hallZoom = Number(localStorage.getItem(ZOOM_KEY) || '1');

const guestInput = document.getElementById('guestInput');
const guestList = document.getElementById('guestList');
const hall = document.getElementById('hall');
const summary = document.getElementById('tableSummary');
const guestCards = document.getElementById('guestCards');
const searchInput = document.getElementById('searchInput');
const sideFilter = document.getElementById('sideFilter');
const selectedInfo = document.getElementById('selectedInfo');
const zoomInBtn = document.getElementById('zoomInBtn');
const zoomOutBtn = document.getElementById('zoomOutBtn');
const zoomResetBtn = document.getElementById('zoomResetBtn');
const zoomLabel = document.getElementById('zoomLabel');

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    if (!parsed.tables || !parsed.guestsText) return structuredClone(DEFAULT_STATE);
    return parsed;
  } catch (e) {
    return structuredClone(DEFAULT_STATE);
  }
}
function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
function uid(prefix='id') {
  return prefix + Math.random().toString(36).slice(2, 10);
}
function norm(v) {
  return String(v || '').toLowerCase().trim();
}
function guestStableKeyFromName(name) {
  return String(name || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '').trim();
}
function getSeatClass(side) {
  const s = norm(side);
  if (s.includes('mladenka')) return 'bride';
  if (s.includes('mlado')) return 'groom';
  return 'other';
}
function tableTypeLabel(type) {
  return {
    standard:'Standard',
    mladenci:'Mladenci',
    kumovi:'Kumovi',
    obitelj:'Obitelj',
    bend:'Bend/Foto'
  }[type] || 'Standard';
}
function parseGuests(text) {
  return text.split(/\r?\n/).map(x => x.trim()).filter(Boolean).map((line, index) => {
    const parts = line.split(',').map(x => x.trim());
    const name = parts[0] || ('Gost ' + (index+1));
    const stableKey = guestStableKeyFromName(name);
    return {
      id: 'guest-' + stableKey,
      stableKey,
      name,
      side: parts[1] || 'ostalo',
      note: parts.slice(2).join(', ') || ''
    };
  });
}
function getGuests() {
  return parseGuests(state.guestsText);
}
function seatedGuestIds() {
  const ids = new Set();
  state.tables.forEach(t => t.guests.forEach(g => g && ids.add(g.id)));
  return ids;
}
function unseatedGuests() {
  const ids = seatedGuestIds();
  return getGuests().filter(g => !ids.has(g.id));
}
function findGuestSeat(guestId) {
  for (const table of state.tables) {
    const idx = table.guests.findIndex(g => g && g.id === guestId);
    if (idx !== -1) return { tableId: table.id, seatIndex: idx };
  }
  return null;
}
function assignGuestToSeat(guestId, tableId, seatIndex) {
  const sourceGuest = getGuests().find(g => g.id === guestId) || state.tables.flatMap(t => t.guests.filter(Boolean)).find(g => g.id === guestId);
  if (!sourceGuest) return;
  const current = findGuestSeat(guestId);
  const target = state.tables.find(t => t.id === tableId);
  if (!target) return;
  const replaced = target.guests[seatIndex];
  if (current) {
    const old = state.tables.find(t => t.id === current.tableId);
    old.guests[current.seatIndex] = null;
  }
  target.guests[seatIndex] = sourceGuest;
  if (replaced && current) {
    const old = state.tables.find(t => t.id === current.tableId);
    old.guests[current.seatIndex] = replaced;
  }
  selectedGuestId = null;
  draggingGuestId = null;
  saveState();
  render();
}
function clearAllSeats() {
  state.tables.forEach(t => t.guests = Array(t.seats).fill(null));
  saveState(); render();
}
function addTable(seats) {
  const idx = state.tables.length + 1;
  state.tables.push({
    id: uid('t'),
    name: 'Stol ' + idx,
    seats,
    type: 'standard',
    x: 70 + ((idx-1) % 5) * 245,
    y: 360 + Math.floor((idx-1) / 5) * 225,
    guests: Array(seats).fill(null)
  });
  saveState(); render();
}
function removeLastTable() {
  if (state.tables.length <= 1) return;
  state.tables.pop();
  state.tables.forEach((t, i) => t.name = 'Stol ' + (i + 1));
  saveState(); render();
}
function deleteTable(tableId) {
  if (state.tables.length <= 1) return;
  state.tables = state.tables.filter(t => t.id !== tableId);
  state.tables.forEach((t, i) => t.name = 'Stol ' + (i + 1));
  saveState(); render();
}
function cycleTableType(tableId) {
  const order = ['standard','mladenci','kumovi','obitelj','bend'];
  const t = state.tables.find(x => x.id === tableId);
  if (!t) return;
  t.type = order[(order.indexOf(t.type) + 1) % order.length];
  saveState(); render();
}
function autoArrange() {
  const all = getGuests();
  const queue = [];
  const seen = new Set();
  const pushGroup = (arr) => arr.forEach(g => { if (!seen.has(g.id)) { seen.add(g.id); queue.push(g); } });
  pushGroup(all.filter(g => norm(g.note).includes('mladenci')));
  pushGroup(all.filter(g => norm(g.note).includes('kum')));
  pushGroup(all.filter(g => norm(g.note).includes('obitelj')));
  pushGroup(all.filter(g => norm(g.side).includes('mladenka')));
  pushGroup(all.filter(g => norm(g.side).includes('mlado')));
  pushGroup(all.filter(g => !seen.has(g.id)));

  state.tables.forEach(t => t.guests = Array(t.seats).fill(null));
  let cursor = 0;
  const orderedTables = [
    ...state.tables.filter(t => t.type === 'mladenci'),
    ...state.tables.filter(t => t.type === 'kumovi'),
    ...state.tables.filter(t => t.type === 'obitelj'),
    ...state.tables.filter(t => t.type === 'standard'),
    ...state.tables.filter(t => t.type === 'bend'),
  ];
  orderedTables.forEach(t => {
    for (let i=0; i<t.seats; i++) {
      if (cursor < queue.length) t.guests[i] = queue[cursor++];
    }
  });
  saveState();
  render();
}
function exportJson() {
  const blob = new Blob([JSON.stringify(state, null, 2)], {type:'application/json'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'svatovi-planer-projekt-v3.json';
  a.click();
  URL.revokeObjectURL(a.href);
}
function exportCsv() {
  let rows = [['Stol','Tip stola','Mjesto','Ime','Strana','Napomena']];
  state.tables.forEach(t => t.guests.forEach((g, i) => {
    rows.push([t.name, tableTypeLabel(t.type), i+1, g?.name || '', g?.side || '', g?.note || '']);
  }));
  const csv = rows.map(r => r.map(v => '"' + String(v).replaceAll('"','""') + '"').join(',')).join('\n');
  const blob = new Blob([csv], {type:'text/csv;charset=utf-8'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'svatovi-planer-stolovi-v3.csv';
  a.click();
  URL.revokeObjectURL(a.href);
}
function remapAssignedGuestsToNewList(nextText) {
  const nextGuests = parseGuests(nextText);
  const byStableKey = new Map(nextGuests.map(g => [g.stableKey, g]));
  state.tables.forEach(t => {
    t.guests = t.guests.map(g => {
      if (!g) return null;
      const stableKey = g.stableKey || guestStableKeyFromName(g.name);
      return byStableKey.get(stableKey) || null;
    });
  });
  state.guestsText = nextText;
}
function importGuestsText(text) {
  remapAssignedGuestsToNewList(text.replaceAll(';', ','));
  saveState(); render();
}
function setSelectedGuest(id) {
  selectedGuestId = (selectedGuestId === id ? null : id);
  renderGuestList();
  const guest = getGuests().find(g => g.id === selectedGuestId);
  selectedInfo.textContent = guest ? `Odabran: ${guest.name} • ${guest.side || 'ostalo'}${guest.note ? ' • ' + guest.note : ''}` : 'Odaberi gosta ili povuci karticu na stol.';
}
function updateStats() {
  const all = getGuests();
  const capacity = state.tables.reduce((sum, t) => sum + t.seats, 0);
  const seated = state.tables.flatMap(t => t.guests.filter(Boolean)).length;
  document.getElementById('statGuests').textContent = all.length;
  document.getElementById('statCapacity').textContent = capacity;
  document.getElementById('statSeated').textContent = seated;
  document.getElementById('statUnseated').textContent = Math.max(all.length - seated, 0);
}
function renderGuestList() {
  const q = norm(searchInput.value);
  const filterSide = sideFilter.value;
  const list = unseatedGuests().filter(g => {
    const matchesSearch = !q || norm(g.name).includes(q) || norm(g.side).includes(q) || norm(g.note).includes(q);
    const matchesSide = filterSide === 'all' || norm(g.side).includes(norm(filterSide));
    return matchesSearch && matchesSide;
  });
  guestList.innerHTML = '';
  list.forEach(g => {
    const b = document.createElement('button');
    b.className = 'guest-pill pill-' + getSeatClass(g.side) + (selectedGuestId === g.id ? ' selected' : '');
    b.draggable = true;
    b.innerHTML = `<span>${g.name}</span><small>${g.note || g.side}</small>`;
    b.onclick = () => setSelectedGuest(g.id);
    b.ondragstart = () => draggingGuestId = g.id;
    guestList.appendChild(b);
  });
}
function updateHallZoom() {
  hall.style.transform = 'scale(' + hallZoom + ')';
  hall.style.transformOrigin = 'top left';
  hall.style.width = (100 / hallZoom) + '%';
  zoomLabel.textContent = Math.round(hallZoom * 100) + '%';
  localStorage.setItem(ZOOM_KEY, String(hallZoom));
}
function renderHall() {
  hall.innerHTML = '';
  const maxY = Math.max(...state.tables.map(t => t.y), 0) + 300;
  hall.style.minHeight = Math.max(maxY, 1600) + 'px';

  const danceFloor = document.createElement('div');
  danceFloor.className = 'room-zone dance-floor';
  danceFloor.innerHTML = '<div class="zone-title">Dance floor</div>';
  hall.appendChild(danceFloor);

  const headTableZone = document.createElement('div');
  headTableZone.className = 'room-zone head-table-zone';
  headTableZone.innerHTML = '<div class="zone-title">Mjesto za mladenački stol</div>';
  hall.appendChild(headTableZone);

  const djZone = document.createElement('div');
  djZone.className = 'room-zone dj-zone';
  djZone.innerHTML = '<div class="zone-title">DJ</div>';
  hall.appendChild(djZone);

  const entranceZone = document.createElement('div');
  entranceZone.className = 'room-zone entrance-zone';
  entranceZone.innerHTML = '<div class="zone-title">Ulaz u salu</div>';
  hall.appendChild(entranceZone);

  state.tables.forEach((table) => {
    const wrap = document.createElement('div');
    wrap.className = 'table';
    wrap.style.left = table.x + 'px';
    wrap.style.top = table.y + 'px';

    const moveBtn = document.createElement('button');
    moveBtn.className = 'handle move-handle print-hide';
    moveBtn.textContent = '↕️';
    moveBtn.title = 'Povuci stol';
    moveBtn.onmousedown = (e) => {
      draggingTableId = table.id;
      const rect = hall.getBoundingClientRect();
      dragOffset.x = e.clientX - rect.left - table.x;
      dragOffset.y = e.clientY - rect.top - table.y;
      e.preventDefault();
      e.stopPropagation();
    };
    wrap.appendChild(moveBtn);

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'handle delete-handle print-hide';
    deleteBtn.textContent = '✕';
    deleteBtn.title = 'Obriši stol';
    deleteBtn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (window.confirm(`Obrisati ${table.name}?`)) deleteTable(table.id);
    };
    wrap.appendChild(deleteBtn);

    const core = document.createElement('div');
    core.className = 'table-core';
    core.innerHTML = `<div class="name">${table.name}</div><div class="meta">${table.guests.filter(Boolean).length}/${table.seats}</div><div class="type">${tableTypeLabel(table.type)}</div>`;
    core.title = 'Klikni za promjenu tipa stola';
    core.onclick = () => cycleTableType(table.id);
    wrap.appendChild(core);

    const angleStep = 360 / table.seats;
    const radius = table.seats === 10 ? 88 : 78;
    table.guests.forEach((guest, index) => {
      const angle = (angleStep * index - 90) * Math.PI / 180;
      const x = 100 + radius * Math.cos(angle) - 40;
      const y = 100 + radius * Math.sin(angle) - 15;
      const seat = document.createElement('div');
      seat.className = 'seat ' + (guest ? getSeatClass(guest.side) : 'empty');
      seat.style.left = x + 'px';
      seat.style.top = y + 'px';
      seat.textContent = guest ? guest.name : 'Mj. ' + (index + 1);
      seat.title = guest ? `${guest.name}${guest.note ? ' — ' + guest.note : ''}` : 'Prazno mjesto';
      seat.draggable = !!guest;
      seat.onclick = () => {
        if (selectedGuestId) {
          assignGuestToSeat(selectedGuestId, table.id, index);
        } else if (guest) {
          setSelectedGuest(guest.id);
        }
      };
      seat.ondragover = (e) => e.preventDefault();
      seat.ondrop = (e) => {
        e.preventDefault();
        if (draggingGuestId) assignGuestToSeat(draggingGuestId, table.id, index);
      };
      seat.ondragstart = () => { if (guest) draggingGuestId = guest.id; };
      wrap.appendChild(seat);
    });

    hall.appendChild(wrap);
  });
}
function renderSummary() {
  summary.innerHTML = '';
  const sorted = [...state.tables].sort((a,b) => Number(a.name.replace(/\D+/g,'')) - Number(b.name.replace(/\D+/g,'')));
  sorted.forEach(t => {
    const card = document.createElement('div');
    card.className = 'summary-card';
    const assigned = t.guests.filter(Boolean);
    card.innerHTML = `<h3>${t.name}</h3><div class="subtitle">${tableTypeLabel(t.type)} • ${assigned.length}/${t.seats}</div>`;
    if (assigned.length) {
      const ol = document.createElement('ol');
      assigned.forEach(g => {
        const li = document.createElement('li');
        li.textContent = g.name + (g.note ? ' — ' + g.note : '');
        ol.appendChild(li);
      });
      card.appendChild(ol);
    } else {
      const p = document.createElement('div');
      p.className = 'subtitle';
      p.textContent = 'Nema raspoređenih gostiju.';
      card.appendChild(p);
    }
    summary.appendChild(card);
  });
}
function renderGuestCards() {
  guestCards.innerHTML = '';
  state.tables.forEach(t => t.guests.filter(Boolean).forEach(g => {
    const card = document.createElement('div');
    card.className = 'gcard';
    card.innerHTML = `<div class="n">${g.name}</div><div class="t">${t.name} • ${tableTypeLabel(t.type)}</div><div class="t">${g.side || 'ostalo'}${g.note ? ' • ' + g.note : ''}</div>`;
    guestCards.appendChild(card);
  }));
}
function render() {
  guestInput.value = state.guestsText;
  updateStats();
  renderGuestList();
  renderHall();
  updateHallZoom();
  renderSummary();
  renderGuestCards();
}

guestInput.addEventListener('input', () => {
  remapAssignedGuestsToNewList(guestInput.value);
  saveState();
  render();
});
searchInput.addEventListener('input', renderGuestList);
sideFilter.addEventListener('change', renderGuestList);

document.getElementById('autoArrangeBtn').onclick = autoArrange;
document.getElementById('saveBtn').onclick = () => { saveState(); alert('Spremljeno u browser.'); };
document.getElementById('exportBtn').onclick = exportJson;
document.getElementById('printBtn').onclick = () => window.print();
document.getElementById('add8Btn').onclick = () => addTable(8);
document.getElementById('add10Btn').onclick = () => addTable(10);
document.getElementById('removeTableBtn').onclick = removeLastTable;
document.getElementById('clearAllBtn').onclick = clearAllSeats;
document.getElementById('downloadCsvBtn').onclick = exportCsv;
document.getElementById('resetGuestsBtn').onclick = () => {
  state = structuredClone(DEFAULT_STATE);
  saveState();
  render();
};

document.getElementById('importGuestsFile').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const text = await file.text();
  importGuestsText(text);
  e.target.value = '';
});
document.getElementById('importProjectFile').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const text = await file.text();
  try {
    const parsed = JSON.parse(text);
    if (parsed.tables && parsed.guestsText) {
      state = parsed;
      saveState();
      render();
    } else {
      alert('Neispravan JSON projekt.');
    }
  } catch (err) {
    alert('Ne mogu učitati JSON projekt.');
  }
  e.target.value = '';
});

zoomInBtn.onclick = () => { hallZoom = Math.min(2, hallZoom + 0.1); updateHallZoom(); };
zoomOutBtn.onclick = () => { hallZoom = Math.max(0.5, hallZoom - 0.1); updateHallZoom(); };
zoomResetBtn.onclick = () => { hallZoom = 1; updateHallZoom(); };

window.addEventListener('mousemove', (e) => {
  if (!draggingTableId) return;
  const rect = hall.getBoundingClientRect();
  const t = state.tables.find(x => x.id === draggingTableId);
  if (!t) return;
  t.x = Math.max(0, e.clientX - rect.left - dragOffset.x);
  t.y = Math.max(0, e.clientY - rect.top - dragOffset.y);
  renderHall();
  updateHallZoom();
});
window.addEventListener('mouseup', () => {
  if (draggingTableId) {
    draggingTableId = null;
    saveState();
    render();
  }
});

render();
