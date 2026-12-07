// Tasvika Journeys trip planner.
// Builds a day-by-day schedule from the traveller's flights and stays.
// Drive and activity times are typical figures: review them against your own operations.
(function () {
'use strict';

class Base {
  setState(patch) { Object.assign(this.state, patch); render(); }
}

class Planner extends Base {
constructor() {
super();
this.state = { arrAir: 'VFA', arrDate: '2027-06-14', arrTime: '12:35', arrFlight: 'SA 40', depAir: 'VFA', depDate: '2027-06-19', depTime: '13:10', depFlight: 'SA 41', pace: 'bal', sent: false,
stays: [{ hotel: '', area: 'vicfalls', nights: 3 }, { hotel: '', area: 'hwange', nights: 2 }] };
this.AIR = { VFA: 'Victoria Falls Airport (VFA)', HRE: 'Harare, Robert Gabriel Mugabe Airport (HRE)', BUQ: 'Bulawayo, Joshua Mqabuko Nkomo Airport (BUQ)' };
this.AREA = { vicfalls: 'Victoria Falls', hwange: 'Hwange National Park', mana: 'Mana Pools', kariba: 'Lake Kariba', matobo: 'Matobo Hills', bulawayo: 'Bulawayo', greatzim: 'Great Zimbabwe (Masvingo)', eastern: 'Eastern Highlands (Nyanga)', gonarezhou: 'Gonarezhou', harare: 'Harare' };
this.TO = { vicfalls: { VFA: 0.4, BUQ: 5.5, HRE: 12 }, hwange: { VFA: 2.25, BUQ: 3.75, HRE: 9.5 }, mana: { VFA: 14, BUQ: 10.5, HRE: 6 }, kariba: { VFA: 12, BUQ: 9.5, HRE: 5 }, matobo: { VFA: 6, BUQ: 0.75, HRE: 6 }, bulawayo: { VFA: 5.5, BUQ: 0.4, HRE: 5.25 }, greatzim: { VFA: 9.5, BUQ: 4, HRE: 4.5 }, eastern: { VFA: 13, BUQ: 8.5, HRE: 3.5 }, gonarezhou: { VFA: 12, BUQ: 7, HRE: 8 }, harare: { VFA: 12, BUQ: 5.25, HRE: 0.4 } };
this.PAIR = { 'vicfalls|hwange': 2, 'vicfalls|bulawayo': 5.5, 'hwange|bulawayo': 3.75, 'hwange|matobo': 4.25, 'vicfalls|matobo': 6, 'bulawayo|matobo': 0.75, 'matobo|greatzim': 4.25, 'bulawayo|greatzim': 4, 'harare|kariba': 5, 'harare|mana': 6, 'kariba|mana': 4.5, 'harare|eastern': 3.5, 'harare|greatzim': 4.5, 'greatzim|gonarezhou': 4, 'greatzim|eastern': 4.5, 'harare|bulawayo': 5.25 };
const A = (t, s, e, d, rep) => ({ t, s, e, d, rep: !!rep });
const H = (h, m) => h * 60 + (m || 0);
this.ACT = {
vicfalls: [A('Guided tour of the falls', H(8), H(10, 30), 'Walk the rainforest trail with a guide. Bring a rain jacket: the spray is heaviest from March to June.'), A('Sunset cruise on the Zambezi', H(16), H(18, 30), 'Drinks upriver as hippos and elephants come down to the water.'), A('Helicopter flight over the falls', H(11), H(12), 'A short scenic flight, with hotel pick-up and drop-off.'), A('Victoria Falls Bridge and town', H(14), H(15, 30), 'Walk out to the bridge, then crafts and coffee in town.'), A('White-water rafting', H(7), H(15, 30), 'Full day on the Batoka Gorge rapids, lunch included. Best in low water, about August to December.'), A('Boma dinner and drumming', H(19), H(22), 'Traditional dinner with music and dancing.')],
hwange: [A('Morning game drive', H(6), H(10), 'Out at first light, when animals are most active. Coffee stop in the bush.', 1), A('Afternoon game drive', H(15, 30), H(18, 30), 'Round the waterholes as the day cools, back after sunset.', 1), A('Painted Dog Conservation Centre', H(11), H(12, 30), 'Learn about one of Africa’s most endangered predators, near Main Camp.'), A('Guided bush walk', H(6, 30), H(9, 30), 'Track on foot with an armed guide.')],
mana: [A('Canoe safari on the Zambezi', H(6, 30), H(11), 'Paddle past hippos and grazing elephants with a qualified guide.'), A('Afternoon game drive', H(15, 30), H(18, 30), 'Floodplains and albida woodland in the golden hour.', 1), A('Walking safari', H(6), H(10), 'Mana is one of the few parks where walking with a guide is the highlight.'), A('Morning game drive', H(6), H(10), 'Early drive along the river terraces.', 1)],
kariba: [A('Boat safari to Matusadona', H(7), H(12), 'Cross the lake to look for elephant, buffalo and lion along the shore.'), A('Sunset cruise on the lake', H(16, 30), H(18, 30), 'The sun goes down behind the drowned trees.'), A('Tiger fishing', H(6), H(10), 'Early start with a guide and boat. Catch and release.'), A('Kariba Dam wall', H(14), H(15, 30), 'See the dam that created the lake.')],
matobo: [A('Rhino tracking on foot', H(6, 30), H(12), 'Follow white rhino with rangers in Matobo National Park.'), A('Sunset at World’s View', H(16, 30), H(18, 30), 'A granite summit with views across the hills.'), A('Rock art caves', H(14), H(16), 'San paintings at Nswatugi and Pomongwe caves.'), A('Morning game drive', H(6), H(10), 'Drive the park’s game area.', 1)],
bulawayo: [A('Natural History Museum', H(9), H(11, 30), 'One of the largest museums in southern Africa.'), A('Khami Ruins', H(14), H(17), 'A UNESCO World Heritage Site just west of the city.'), A('City walk and craft market', H(12), H(13, 30), 'Wide colonial-era streets and local crafts.')],
greatzim: [A('Guided tour of Great Zimbabwe', H(7, 30), H(11, 30), 'The Hill Complex and the Great Enclosure with a local guide.'), A('Sunset at Lake Mutirikwi', H(16, 30), H(18, 30), 'Quiet views over the lake.'), A('Site museum', H(14), H(15, 30), 'See the soapstone birds found at the site.')],
eastern: [A('Mutarazi Falls and skywalk', H(9), H(13), 'Cliff-edge walkways beside one of Africa’s highest waterfalls.'), A('Trout fishing', H(15), H(17, 30), 'Fly fishing on the Nyanga dams.'), A('Hike Mount Nyangani', H(6, 30), H(13), 'Zimbabwe’s highest peak, a guided half-day climb.'), A('Tea estate visit', H(14), H(16), 'Tea and coffee estates in the Honde Valley.')],
gonarezhou: [A('Drive to the Chilojo Cliffs', H(6), H(12), 'Red sandstone cliffs above the Runde River.'), A('Afternoon game drive', H(15, 30), H(18, 30), 'Mopane woodland and the river at sunset.', 1), A('Morning game drive', H(6), H(10), 'Early drive in one of the country’s wildest parks.', 1)],
harare: [A('Mukuvisi Woodlands walk', H(9), H(11, 30), 'Walk among giraffe and zebra inside the city.'), A('National Gallery of Zimbabwe', H(12), H(13, 30), 'Contemporary art and Shona stone sculpture.'), A('Sunset at Domboshava', H(16), H(18, 30), 'Climb the granite dome just outside the city.')]
};
this.IC = { flight: 'M2 16l20-6-3-2-6 2-6-6-2 1 4 6-4 1-2-2-2 1z', car: 'M3 16h18v-4l-3-5H6l-3 5zM7 16v2M17 16v2M3 12h18', bed: 'M3 18V8M3 14h18v4M21 14v-3a3 3 0 00-3-3h-7v6', act: 'M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.2l5.9-.9z', meal: 'M7 3v8a2 2 0 002 2v8M11 3v8M17 3c-2 2-2 6 0 8v10', info: 'M12 8h.01M11 12h1v5h1M12 21a9 9 0 100-18 9 9 0 000 18z', free: 'M12 3v2M12 19v2M5 12H3M21 12h-2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M6.3 17.7l1.4-1.4M16.3 7.7l1.4-1.4M12 16a4 4 0 100-8 4 4 0 000 8z' };
}
d0(str) { const p = (str || '').split('-').map(Number); return p.length === 3 && p[0] ? Date.UTC(p[0], p[1] - 1, p[2]) : NaN; }
m0(str) { const p = (str || '').split(':').map(Number); return p.length >= 2 && !isNaN(p[0]) ? p[0] * 60 + p[1] : NaN; }
tm(m) { m = Math.round(m / 5) * 5; const day = Math.floor(m / 1440); m = ((m % 1440) + 1440) % 1440; const h = Math.floor(m / 60), mm = m % 60; return ((h % 12) || 12) + ':' + String(mm).padStart(2, '0') + (h < 12 ? ' AM' : ' PM') + (day > 0 ? ' +1' : day < 0 ? ' −1' : ''); }
dur(h) { const m = Math.round(h * 4) * 15; const hh = Math.floor(m / 60), mm = m % 60; return (hh ? hh + ' h' : '') + (mm ? (hh ? ' ' : '') + mm + ' min' : ''); }
drive(a, b) { if (a === b) return 0; const k = this.PAIR[a + '|' + b] ?? this.PAIR[b + '|' + a]; if (k != null) return k; let best = 99; ['VFA', 'BUQ', 'HRE'].forEach(h => { best = Math.min(best, this.TO[a][h] + this.TO[b][h]); }); return best; }
pick(area, used, from, to, limit, busy) {
const out = []; const taken = busy.slice();
for (const a of this.ACT[area]) { if (out.length >= limit) break; if (a.t === 'White-water rafting' && [2, 3, 4, 5, 6].indexOf(this.mon) > -1) continue; if (!a.rep && used[a.t]) continue; if (a.s < from || a.e > to) continue; if (taken.some(b => a.s < b[1] && a.e > b[0])) continue; out.push(a); taken.push([a.s, a.e]); if (!a.rep) used[a.t] = true; }
return out;
}
plan() {
const s = this.state; const warn = []; const pace = s.pace; this.mon = Number((s.arrDate || '').split('-')[1]) || 0;
const ad = this.d0(s.arrDate), dd = this.d0(s.depDate), at = this.m0(s.arrTime), dt = this.m0(s.depTime);
if ([ad, dd, at, dt].some(isNaN)) return { days: [], warn: ['Add both flight dates and times to see your schedule.'], nights: 0, driveH: 0 };
const total = Math.round((dd - ad) / 86400000);
if (total < 1) return { days: [], warn: ['Your departure needs to be at least one night after you arrive.'], nights: 0, driveH: 0 };
const stays = s.stays.map(x => Object.assign({}, x)); const sum = stays.reduce((a, x) => a + x.nights, 0);
if (sum > total) { warn.push('Your stays add up to ' + sum + ' nights, but your flights only allow ' + total + '. The schedule stops at your departure flight.'); let cut = sum - total; for (let i = stays.length - 1; i >= 0 && cut > 0; i--) { const n = Math.max(0, stays[i].nights - cut); cut -= stays[i].nights - n; stays[i].nights = n; } }
const planned = Math.min(sum, total); const open = total - planned;
const fdate = (ms) => { const x = new Date(ms); return ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][x.getUTCDay()] + ' ' + x.getUTCDate() + ' ' + ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][x.getUTCMonth()]; };
if (open > 0) warn.push('This schedule covers your ' + planned + (planned === 1 ? ' night' : ' nights') + ' of stays. Your flight home is on ' + fdate(dd) + ', so ' + open + (open === 1 ? ' night is' : ' nights are') + ' not planned here. Add another stay if you would like us to plan them too.');
const night = []; stays.forEach((x, i) => { for (let k = 0; k < x.nights; k++) night.push(i); });
const name = (i) => stays[i].hotel.trim() || 'your hotel in ' + this.AREA[stays[i].area].split(' (')[0];
const used = {}; const days = []; let driveH = 0;
const lim = { rel: [0, 1, 0, 0], bal: [1, 2, 1, 1], full: [2, 3, 1, 1] }[pace];
const E = (t, kind, title, detail) => ({ t, kind, title, detail });
const meals = (ev, hotel, after) => { const t = Math.max(H19, after || 0); if (!ev.some(e => e.t <= t && e.end > t)) ev.push(E(t, 'meal', 'Dinner', 'At ' + hotel + '.')); };
const H19 = 19 * 60;
for (let d = 0; d <= planned; d++) {
const ev = []; let label = '';
if (d === 0) {
const st = stays[night[0]]; const h = this.TO[st.area][s.arrAir]; driveH += h;
ev.push(E(at, 'flight', (s.arrFlight.trim() ? 'Flight ' + s.arrFlight.trim() + ' lands' : 'Your flight lands') + ' at ' + this.AIR[s.arrAir].split(',')[0], 'Visa, passport control and bags usually take about an hour.'));
const leave = at + 60; ev.push(E(leave, 'car', 'Your driver meets you in arrivals', 'Transfer to ' + this.AREA[st.area] + ', about ' + this.dur(h) + '.'));
if (h > 7) warn.push('Arriving at ' + s.arrAir + ' means a ' + this.dur(h) + ' drive to ' + this.AREA[st.area] + '. A domestic or charter flight is usually better; we will advise.');
const arr = leave + h * 60;
ev.push(E(arr, 'bed', 'Arrive at ' + name(night[0]), arr < 14 * 60 ? 'Rooms are usually ready from 2 PM; we can hold your bags and arrange lunch.' : 'Check in and settle in.'));
const busy = []; const acts = this.pick(st.area, used, Math.max(arr + 75, 14 * 60), 22 * 60, arr < 12 * 60 ? lim[2] + (pace === 'full' ? 1 : 0) : lim[2], busy);
acts.forEach(a => ev.push(Object.assign(E(a.s, 'act', a.t, a.d), { end: a.e })));
if (arr < 21 * 60) meals(ev, name(night[0]), arr + 30); label = 'Arrival · ' + this.AREA[st.area];
} else if (d === planned && open > 0) {
const last = night[planned - 1]; const st = stays[last];
ev.push(E(7 * 60 + 30, 'meal', 'Breakfast', 'At ' + name(last) + '.'));
ev.push(E(10 * 60, 'bed', 'Check out', 'From ' + name(last) + '.'));
ev.push(E(10 * 60 + 15, 'info', 'End of your planned stays', 'Your flight home is on ' + fdate(dd) + ' at ' + this.tm(dt) + '. Tell us where you go next and we can arrange the transfer.'));
label = 'Last day · ' + this.AREA[st.area].split(' (')[0];
} else if (d === total) {
const last = night[total - 1]; const st = stays[last]; const h = this.TO[st.area][s.depAir]; driveH += h;
const leave = dt - 150 - h * 60;
if (h > 7) warn.push('Your last stay is a ' + this.dur(h) + ' drive from ' + s.depAir + '. A domestic flight or a night nearer the airport is usually better.');
if (leave < 5 * 60) warn.push('Your departure means leaving your hotel at ' + this.tm(leave) + '. Consider a final night closer to the airport.');
if (leave >= 7 * 60 + 30) ev.push(E(Math.min(7 * 60, leave - 60), 'meal', 'Breakfast', 'At ' + name(last) + '.'));
const acts = this.pick(st.area, used, 6 * 60, leave - 60, lim[3] && leave - 6 * 60 >= 300 ? 1 : 0, []);
acts.forEach(a => ev.push(E(a.s, 'act', a.t, a.d)));
ev.push(E(leave - 15, 'bed', 'Check out', 'Settle any extras at ' + name(last) + '.'));
ev.push(E(leave, 'car', 'Transfer to ' + this.AIR[s.depAir].split(',')[0], 'About ' + this.dur(h) + '.'));
ev.push(E(dt - 150, 'info', 'Arrive at the airport', 'Check in and pass security.'));
ev.push(E(dt, 'flight', (s.depFlight.trim() ? 'Flight ' + s.depFlight.trim() : 'Your flight') + ' departs', 'Safe travels.'));
label = 'Departure';
} else {
const i = night[d], p = night[d - 1]; const st = stays[i];
if (i !== p) {
const h = this.drive(stays[p].area, st.area); driveH += h;
ev.push(E(7 * 60 + 30, 'meal', 'Breakfast', 'At ' + name(p) + '.'));
ev.push(E(9 * 60, 'bed', 'Check out', 'From ' + name(p) + '.'));
ev.push(E(9 * 60 + 30, 'car', 'Transfer to ' + this.AREA[st.area], 'About ' + this.dur(h) + ' by road with your driver.'));
if (h >= 3) ev.push(E(Math.max(12 * 60 + 30, 9 * 60 + 30 + 120), 'meal', 'Lunch stop on the way', 'A break to stretch your legs.'));
if (h > 7) warn.push('Day ' + (d + 1) + ': ' + this.AREA[stays[p].area] + ' to ' + this.AREA[st.area] + ' is about ' + this.dur(h) + ' by road. A charter flight or an overnight stop is usually better; we will advise.');
const arr = 9 * 60 + 30 + h * 60 + (h >= 3 ? 45 : 0);
ev.push(E(arr, 'bed', 'Arrive at ' + name(i), 'Check in and settle in.'));
const acts = this.pick(st.area, used, arr + 60, 22 * 60, lim[2], []);
acts.forEach(a => ev.push(Object.assign(E(a.s, 'act', a.t, a.d), { end: a.e })));
if (arr < 21 * 60) meals(ev, name(i), arr + 30); label = 'Travel day · ' + this.AREA[stays[p].area].split(' (')[0] + ' to ' + this.AREA[st.area].split(' (')[0];
} else {
const acts = this.pick(st.area, used, 0, 23 * 60, lim[1], []);
if (!acts.some(a => a.s < 8 * 60)) ev.push(E(7 * 60 + 30, 'meal', 'Breakfast', 'At ' + name(i) + '.'));
acts.forEach(a => ev.push(Object.assign(E(a.s, 'act', a.t, a.d), { end: a.e })));
if (!acts.some(a => a.s < 13 * 60 + 30 && a.e > 12 * 60 + 30)) ev.push(Object.assign(E(12 * 60 + 30, 'meal', 'Lunch', acts.some(a => a.s >= 13 * 60 + 30) ? 'At ' + name(i) + ', with a rest before the afternoon.' : 'Then a free afternoon: pool, spa or a nap.'), { end: 13 * 60 + 30 }));
if (!acts.some(a => a.s < 12 * 60)) ev.push(E(9 * 60, 'free', 'Free morning', 'Time to yourself. Ask us if you would like to add an activity.'));
meals(ev, name(i)); label = this.AREA[st.area];
}
}
ev.sort((a, b) => a.t - b.t);
days.push({ d, ms: ad + d * 86400000, label, ev });
}
return { days, warn, nights: total, planned, driveH };
}
renderVals() {
const s = this.state; const set = (o) => this.setState(o);
const K = { flight: ['#e8f0fb', '#1d4f91'], car: ['#fbf1dc', '#7a5208'], bed: ['#eef0ec', '#3d4740'], act: ['#e6f2ea', '#1f5a32'], meal: ['#f5eee9', '#7a4b2b'], info: ['#eef0ec', '#3d4740'], free: ['#eef0ec', '#3d4740'] };
const P = this.plan();
const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MO = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fd = (ms) => { const x = new Date(ms); return WD[x.getUTCDay()] + ' ' + x.getUTCDate() + ' ' + MO[x.getUTCMonth()]; };
const days = P.days.map(d => ({ n: d.d + 1, date: fd(d.ms), label: d.label, events: d.ev.map(e => ({ time: this.tm(e.t), title: e.title, detail: e.detail, icon: this.IC[e.kind], bg: K[e.kind][0], fg: K[e.kind][1] })) }));
const updStay = (i, patch) => set({ stays: s.stays.map((x, j) => j === i ? Object.assign({}, x, patch) : x) });
const sum = s.stays.reduce((a, x) => a + x.nights, 0);
const actCount = P.days.reduce((a, d) => a + d.ev.filter(e => e.kind === 'act').length, 0);
return {
airports: Object.keys(this.AIR).map(k => ({ k, t: this.AIR[k] })),
areaOpts: Object.keys(this.AREA).map(k => ({ k, t: this.AREA[k] })),
arrAir: s.arrAir, arrDate: s.arrDate, arrTime: s.arrTime, arrFlight: s.arrFlight, depAir: s.depAir, depDate: s.depDate, depTime: s.depTime, depFlight: s.depFlight,
onArrAir: (e) => set({ arrAir: e.target.value }), onArrDate: (e) => set({ arrDate: e.target.value }), onArrTime: (e) => set({ arrTime: e.target.value }), onArrFlight: (e) => set({ arrFlight: e.target.value }),
onDepAir: (e) => set({ depAir: e.target.value }), onDepDate: (e) => set({ depDate: e.target.value }), onDepTime: (e) => set({ depTime: e.target.value }), onDepFlight: (e) => set({ depFlight: e.target.value }),
stays: s.stays.map((x, i) => ({ n: i + 1, hotel: x.hotel, area: x.area, nights: x.nights, canRemove: s.stays.length > 1, onHotel: (e) => updStay(i, { hotel: e.target.value }), onArea: (e) => updStay(i, { area: e.target.value }), minus: () => updStay(i, { nights: Math.max(1, x.nights - 1) }), plus: () => updStay(i, { nights: Math.min(30, x.nights + 1) }), remove: () => set({ stays: s.stays.filter((_, j) => j !== i) }) })),
canAdd: s.stays.length < 4, addStay: () => set({ stays: s.stays.concat([{ hotel: '', area: 'matobo', nights: 2 }]) }),
nightsLine: P.nights ? sum + (sum === 1 ? ' night' : ' nights') + ' of stays · ' + P.nights + ' nights between your flights' : '', nightsColor: sum > P.nights && P.nights ? '#8a5a00' : '#5b665e',
paces: [['rel', 'Relaxed'], ['bal', 'Balanced'], ['full', 'Full']].map(([k, t]) => ({ t, sel: s.pace === k ? 'true' : 'false', bg: s.pace === k ? '#ffffff' : 'transparent', fg: s.pace === k ? '#16201a' : '#5b665e', sh: s.pace === k ? '0 1px 3px rgba(0,0,0,0.12)' : 'none', pick: () => set({ pace: k }) })),
paceNote: { rel: 'One activity a day, with long afternoons free.', bal: 'A morning and an afternoon activity, with a rest in between.', full: 'Up to three activities a day for travellers who want to see it all.' }[s.pace],
rangeLine: P.days.length ? fd(P.days[0].ms) + ' to ' + fd(P.days[P.days.length - 1].ms) + (P.planned < P.nights ? ' · your stays only' : '') : 'Add your flights to begin',
chips: P.nights ? [P.planned + (P.planned === 1 ? ' night' : ' nights') + ' planned', actCount + (actCount === 1 ? ' activity' : ' activities'), 'About ' + this.dur(P.driveH) + ' on the road'] : [],
warnings: P.warn, days,
noSubmit: (e) => e.preventDefault(),
sent: s.sent, notSent: !s.sent, send: (e) => { e.preventDefault(); set({ sent: true }); }
};
}
}

const app = new Planner();
const $ = (id) => document.getElementById(id);
const el = (tag, attrs, kids) => {
  const n = document.createElement(tag);
  Object.entries(attrs || {}).forEach(([k, v]) => {
    if (k === 'text') n.textContent = v;
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v);
  });
  (kids || []).forEach((c) => n.append(c));
  return n;
};
const svg = (d, w) => {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('width', w || 15); s.setAttribute('height', w || 15); s.setAttribute('viewBox', '0 0 24 24');
  s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor'); s.setAttribute('stroke-width', '2');
  s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round'); s.setAttribute('aria-hidden', 'true');
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d); s.append(p);
  return s;
};
const KIND = {};
Object.keys(app.IC).forEach((k) => { KIND[app.IC[k]] = k; });

// Flight fields: fill once, then listen.
const flightFields = { arrAir: 'onArrAir', arrDate: 'onArrDate', arrTime: 'onArrTime', arrFlight: 'onArrFlight', depAir: 'onDepAir', depDate: 'onDepDate', depTime: 'onDepTime', depFlight: 'onDepFlight' };
function setup() {
  const v = app.renderVals();
  ['arrAir', 'depAir'].forEach((id) => { v.airports.forEach((a) => $(id).append(el('option', { value: a.k, text: a.t }))); });
  Object.keys(flightFields).forEach((id) => {
    $(id).value = app.state[id];
    $(id).addEventListener('change', (e) => app.renderVals()[flightFields[id]](e));
  });
  $('add-stay').addEventListener('click', () => app.renderVals().addStay());
  $('send-form').addEventListener('submit', (e) => app.renderVals().send(e));
  render();
}

function render() {
  const v = app.renderVals();

  // Stays
  const stays = $('stays'); stays.replaceChildren();
  v.stays.forEach((s) => {
    const area = el('select', { onchange: s.onArea }, v.areaOpts.map((o) => el('option', { value: o.k, text: o.t })));
    area.value = s.area;
    const hotel = el('input', { type: 'text', placeholder: 'Hotel name', onchange: s.onHotel }); hotel.value = s.hotel;
    const row = el('div', { class: 'stay' }, [
      el('label', { class: 'fld' }, [el('span', { text: 'Stay ' + s.n + ' · Hotel or lodge' }), hotel]),
      el('label', { class: 'fld' }, [el('span', { text: 'Area' }), area]),
      el('div', { class: 'counter' }, [el('span', { text: 'Nights' }), el('div', {}, [
        el('button', { type: 'button', class: 'sm', 'aria-label': 'One night fewer at stay ' + s.n, onclick: s.minus }, [svg('M5 12h14', 12)]),
        el('output', { text: String(s.nights) }),
        el('button', { type: 'button', class: 'sm', 'aria-label': 'One more night at stay ' + s.n, onclick: s.plus }, [svg('M5 12h14M12 5v14', 12)])
      ])])
    ]);
    if (s.canRemove) row.append(el('button', { type: 'button', class: 'remove', text: 'Remove', onclick: s.remove }));
    stays.append(row);
  });
  $('add-stay').hidden = !v.canAdd;
  $('nights-line').textContent = v.nightsLine;
  $('nights-line').classList.toggle('over', v.nightsColor !== '#5b665e');

  // Pace
  const pace = $('pace'); pace.replaceChildren();
  v.paces.forEach((p) => pace.append(el('button', { type: 'button', 'aria-pressed': p.sel, text: p.t, onclick: p.pick })));
  $('pace-note').textContent = v.paceNote;

  // Schedule
  $('range').textContent = v.rangeLine;
  $('chips').replaceChildren(...v.chips.map((c) => el('span', { text: c })));
  $('warnings').replaceChildren(...v.warnings.map((w) => el('div', { class: 'warn', role: 'note', text: w })));
  $('days').replaceChildren(...v.days.map((d) => el('li', { class: 'day' }, [
    el('div', { class: 'day-head' }, [el('h3', { text: 'Day ' + d.n + ' · ' + d.date }), el('span', { text: d.label })]),
    el('ol', { class: 'events' }, d.events.map((e) => el('li', { class: 'event' }, [
      el('time', { text: e.time }),
      el('span', { class: 'ic k-' + (KIND[e.icon] || 'info') }, [svg(e.icon)]),
      el('div', {}, [el('b', { text: e.title }), el('small', { text: e.detail })])
    ])))
  ])));

  $('send-form').hidden = v.sent;
  $('send-thanks').hidden = !v.sent;
}

setup();
})();
