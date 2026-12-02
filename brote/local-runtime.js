/*
 * Brote · modo de prueba (GitHub Pages)
 *
 * En claude.ai la app guarda todo en la nube a través de window.claude.
 * Fuera de claude.ai ese objeto no existe, así que este archivo lo imita
 * dentro del navegador: los datos (plantas, publicaciones y fotos) se guardan
 * en IndexedDB y solo los ve quien usa ese navegador.
 *
 * Cuando la app se conecte a un servidor real, basta con cambiar este archivo.
 */
(function () {
  'use strict';
  if (window.claude && typeof window.claude.use === 'function') return;

  const DB_NAME = 'brote-prueba', STORE = 'docs', ID_KEY = 'brote-prueba-id';

  const CATALOG = [
    { id: 'monstera-deliciosa', comun: 'Costilla de Adán', cientifico: 'Monstera deliciosa', familia: 'Araceae', origen: 'Selvas del sur de México y Centroamérica', descripcion: 'Trepadora de hojas grandes, brillantes y con cortes y agujeros que aparecen cuando la planta madura. Echa raíces aéreas para sujetarse a troncos y tutores.', riegoDias: 7, luz: 'Luz indirecta brillante', cuidados: ['Riega cuando los primeros 3–5 cm de tierra estén secos.', 'Dale un tutor de musgo o fibra para que trepe y saque hojas más grandes.', 'Limpia las hojas con un paño húmedo para que respiren mejor.'], toxica: 'Tóxica para perros y gatos: irrita la boca y el estómago si la muerden.', curiosidad: 'Las hojas jóvenes salen enteras; los agujeros aparecen cuando la planta ya recibe buena luz.' },
    { id: 'epipremnum-aureum', comun: 'Potus', cientifico: 'Epipremnum aureum', familia: 'Araceae', origen: "Mo'orea, Polinesia Francesa", descripcion: 'Enredadera de hojas en forma de corazón, verdes con vetas amarillas o blancas. Cuelga o trepa y es de las plantas de interior más resistentes.', riegoDias: 7, luz: 'Luz indirecta brillante', cuidados: ['Deja secar la mitad superior de la tierra entre riegos.', 'Si las hojas pierden el jaspeado, necesita más luz.', 'Se reproduce fácil: un esqueje con un nudo enraíza en un vaso de agua.'], toxica: 'Tóxica para perros y gatos: irrita la boca y puede provocar vómitos.', curiosidad: 'En la naturaleza sus hojas pueden superar el metro de largo; en maceta se quedan pequeñas.' },
    { id: 'dracaena-trifasciata', comun: 'Lengua de suegra', cientifico: 'Dracaena trifasciata', familia: 'Asparagaceae', origen: 'África occidental tropical', descripcion: 'Hojas rígidas y verticales con franjas verde oscuro, a veces con borde amarillo. Aguanta poca luz y olvidos de riego.', riegoDias: 14, luz: 'Luz indirecta brillante', cuidados: ['Riega solo cuando la tierra esté completamente seca; en invierno, aún menos.', 'El exceso de agua pudre la base: usa maceta con agujero.', 'Tolera rincones con poca luz, pero crece más rápido con luz brillante.'], toxica: 'Levemente tóxica para perros y gatos: puede causar náuseas si la comen.', curiosidad: 'Antes se llamaba Sansevieria trifasciata; los botánicos la pasaron al género Dracaena en 2017.' },
    { id: 'lavandula-angustifolia', comun: 'Lavanda', cientifico: 'Lavandula angustifolia', familia: 'Lamiaceae', origen: 'Montañas del Mediterráneo occidental', descripcion: 'Arbusto pequeño de hojas grises y estrechas con espigas de flores moradas muy perfumadas. Atrae abejas y mariposas.', riegoDias: 7, luz: 'Sol directo', cuidados: ['Necesita al menos 6 horas de sol al día.', 'Prefiere tierra que drene muy bien; no le gusta el encharcamiento.', 'Pódala después de la floración para que no se vuelva leñosa.'], toxica: 'Puede causar malestar de estómago a perros y gatos si comen mucha.', curiosidad: 'Su nombre viene del latín lavare, lavar: los romanos la usaban para perfumar el agua del baño.' },
    { id: 'helianthus-annuus', comun: 'Girasol', cientifico: 'Helianthus annuus', familia: 'Asteraceae', origen: 'Norteamérica', descripcion: 'Planta anual de tallo alto y grandes cabezas amarillas. Lo que parece una flor es en realidad cientos de flores pequeñas juntas.', riegoDias: 3, luz: 'Sol directo', cuidados: ['Siémbralo en el lugar más soleado que tengas.', 'Riega a fondo pero sin encharcar, sobre todo cuando está formando la flor.', 'Las variedades altas necesitan un tutor para no doblarse con el viento.'], toxica: 'No es tóxico para personas ni mascotas.', curiosidad: 'Los botones jóvenes siguen al sol durante el día; las flores ya abiertas se quedan mirando al este.' },
    { id: 'echeveria-elegans', comun: 'Echeveria', cientifico: 'Echeveria elegans', familia: 'Crassulaceae', origen: 'Centro de México', descripcion: 'Suculenta en forma de roseta, de hojas carnosas azul plateado. Da tallos con flores rosadas y amarillas en forma de campana.', riegoDias: 14, luz: 'Sol directo', cuidados: ['Riega solo con la tierra totalmente seca y sin mojar el centro de la roseta.', 'Si se estira y pierde forma, le falta sol.', 'Usa sustrato para cactus y maceta con buen drenaje.'], toxica: 'No se considera tóxica para perros ni gatos.', curiosidad: 'Una sola hoja caída puede echar raíces y formar una planta nueva.' },
    { id: 'bougainvillea-spectabilis', comun: 'Buganvilla', cientifico: 'Bougainvillea spectabilis', familia: 'Nyctaginaceae', origen: 'Brasil', descripcion: 'Arbusto trepador con espinas que cubre muros y rejas de color fucsia, morado o naranja. Muy común en calles y jardines de clima cálido.', riegoDias: 5, luz: 'Sol directo', cuidados: ['Florece más cuanto más sol recibe.', 'Riega poco una vez establecida: un poco de sequía la anima a florecer.', 'Pódala después de cada floración para mantener la forma.'], toxica: 'Poco tóxica; sus espinas y su savia pueden irritar la piel.', curiosidad: 'Lo que parecen pétalos de colores son brácteas, hojas modificadas. Las flores verdaderas son pequeñas y blancas, en el centro.' },
    { id: 'jacaranda-mimosifolia', comun: 'Jacarandá', cientifico: 'Jacaranda mimosifolia', familia: 'Bignoniaceae', origen: 'Sur de Bolivia y noroeste de Argentina', descripcion: 'Árbol de hojas finas como plumas que en primavera se cubre de flores lilas en forma de trompeta. Se planta mucho en calles y plazas.', riegoDias: 7, luz: 'Sol directo', cuidados: ['Necesita sol pleno y espacio: de adulto supera los 10 metros.', 'Riega con regularidad los primeros años; después aguanta bastante sequía.', 'Es sensible a las heladas cuando es joven.'], toxica: 'No se considera peligroso, pero no conviene que niños o mascotas coman sus frutos o semillas.', curiosidad: 'Sus frutos secos, redondos y planos, parecen castañuelas.' },
    { id: 'ficus-lyrata', comun: 'Ficus lira', cientifico: 'Ficus lyrata', familia: 'Moraceae', origen: 'Selvas de África occidental', descripcion: 'Árbol de hojas enormes, duras y onduladas con forma de violín. En interior crece como un arbolito de tronco recto.', riegoDias: 7, luz: 'Luz indirecta brillante', cuidados: ['Ponlo cerca de una ventana luminosa y no lo cambies de sitio: los cambios le hacen perder hojas.', 'Riega cuando los primeros 5 cm de tierra estén secos.', 'Evita corrientes de aire frío y calefacción directa.'], toxica: 'Su savia blanca irrita la piel; es levemente tóxico para perros y gatos.', curiosidad: 'Su nombre, lyrata, significa con forma de lira, por la silueta de sus hojas.' },
    { id: 'chlorophytum-comosum', comun: 'Cinta', cientifico: 'Chlorophytum comosum', familia: 'Asparagaceae', origen: 'Sudáfrica', descripcion: 'Mata de hojas largas y arqueadas, verdes con rayas blancas. Echa tallos colgantes con plantitas hijas en la punta.', riegoDias: 5, luz: 'Luz indirecta brillante', cuidados: ['Mantén la tierra algo húmeda, sin encharcar.', 'Las puntas marrones suelen venir del agua con mucho cloro o sal: usa agua reposada.', 'Planta los hijuelos en otra maceta para tener plantas nuevas.'], toxica: 'No es tóxica para perros ni gatos, aunque a los gatos les encanta mordisquearla.', curiosidad: 'También se la llama mala madre porque suelta a sus hijos colgando lejos de la planta.' },
    { id: 'spathiphyllum-wallisii', comun: 'Espatifilo', cientifico: 'Spathiphyllum wallisii', familia: 'Araceae', origen: 'Selvas de Colombia y Venezuela', descripcion: 'Planta de hojas verde oscuro brillante y flores blancas en forma de vela. Florece incluso en interiores con poca luz.', riegoDias: 5, luz: 'Media sombra', cuidados: ['Avisa cuando tiene sed: las hojas se caen, y se recuperan horas después de regarla.', 'Evita el sol directo, que le quema las hojas.', 'Le gusta la humedad: pulveriza las hojas en épocas secas.'], toxica: 'Tóxica para perros y gatos: irrita la boca y la garganta.', curiosidad: 'La parte blanca no es un pétalo sino una espata, una hoja modificada que rodea la espiga de flores diminutas.' },
    { id: 'aloe-vera', comun: 'Sábila', cientifico: 'Aloe vera', familia: 'Asphodelaceae', origen: 'Península arábiga', descripcion: 'Suculenta de hojas gruesas, verdes y con bordes dentados, llenas de un gel transparente. Muy usada en casa por ese gel.', riegoDias: 14, luz: 'Sol directo', cuidados: ['Riega a fondo y espera a que la tierra se seque del todo.', 'Usa sustrato para cactus y una maceta que drene bien.', 'Si las hojas se ponen marrones o rojizas, puede estar recibiendo demasiado sol fuerte.'], toxica: 'Tóxica para perros y gatos si comen sus hojas: puede causar vómitos y diarrea.', curiosidad: 'Sus hojas guardan tanta agua que la planta puede pasar semanas sin riego.' }
  ];

  /* ---------- Almacén en IndexedDB con copia en memoria ---------- */
  const mem = new Map();
  let idb = null;
  const freeze = v => { if (v && typeof v === 'object') { Object.values(v).forEach(freeze); Object.freeze(v); } return v; };
  const copy = v => JSON.parse(JSON.stringify(v));

  function openIdb() {
    return new Promise(res => {
      try {
        const rq = indexedDB.open(DB_NAME, 1);
        rq.onupgradeneeded = () => rq.result.createObjectStore(STORE);
        rq.onsuccess = () => res(rq.result);
        rq.onerror = () => res(null);
        rq.onblocked = () => res(null);
      } catch (e) { res(null); }
    });
  }
  function idbAll(db) {
    return new Promise(res => {
      const out = [];
      try {
        const rq = db.transaction(STORE, 'readonly').objectStore(STORE).openCursor();
        rq.onsuccess = () => { const c = rq.result; if (c) { out.push([c.key, c.value]); c.continue(); } else res(out); };
        rq.onerror = () => res(out);
      } catch (e) { res(out); }
    });
  }
  function idbWrite(path, val) {
    if (!idb) return;
    try { const st = idb.transaction(STORE, 'readwrite').objectStore(STORE); if (val === undefined) st.delete(path); else st.put(val, path); } catch (e) { /* queda en memoria */ }
  }
  const ready = (async () => {
    idb = await openIdb();
    if (idb) for (const [k, v] of await idbAll(idb)) mem.set(k, freeze(v));
    if (![...mem.keys()].some(k => k.startsWith('species/'))) {
      CATALOG.forEach((s, i) => {
        const { id, ...rest } = s;
        const v = { ...rest, fuente: 'catalogo', createdAt: 1764633600001 + i };
        mem.set('species/' + id, freeze(copy(v))); idbWrite('species/' + id, v);
      });
    }
  })();

  const listeners = new Set();
  let queued = false;
  function notify() {
    if (queued) return; queued = true;
    setTimeout(() => { queued = false; listeners.forEach(l => { try { l.fire(); } catch (e) { console.error(e); } }); }, 0);
  }
  function write(path, val) {
    if (val === undefined) mem.delete(path); else mem.set(path, freeze(copy(val)));
    idbWrite(path, val === undefined ? undefined : copy(val));
    notify();
  }

  /* ---------- API compatible con la que usa la app ---------- */
  const SEG = /^[A-Za-z0-9_\-.~:@+]{1,200}$/;
  const segs = p => p.split('/');
  function checkPath(p, isDoc) {
    const s = segs(String(p));
    if (s.some(x => !SEG.test(x) || x === '.' || x === '..') || (s.length % 2 === 0) !== isDoc) throw new TypeError('Ruta no válida: ' + p);
  }
  const META = Object.freeze({ fromCache: false, hasPendingWrites: false });
  const snap = path => { const v = mem.get(path); return { id: path.split('/').pop(), exists: v !== undefined, data: () => v, metadata: META }; };
  const rid = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), b => 'abcdefghijklmnopqrstuvwxyz0123456789'[b % 36]).join('');
  function merge(a, b) {
    const out = { ...(a || {}) };
    for (const [k, v] of Object.entries(b || {})) {
      if (v && typeof v === 'object' && !Array.isArray(v) && out[k] && typeof out[k] === 'object' && !Array.isArray(out[k])) out[k] = merge(out[k], v);
      else out[k] = v;
    }
    return out;
  }
  function subscribe(fire) {
    const l = { fire };
    listeners.add(l);
    ready.then(() => { if (listeners.has(l)) l.fire(); });
    return () => { listeners.delete(l); };
  }
  function docRef(path) {
    checkPath(path, true);
    return {
      id: path.split('/').pop(), path,
      async get() { await ready; return snap(path); },
      async set(data) { await ready; write(path, data); },
      async update(data) {
        await ready;
        if (!mem.has(path)) throw { code: 'invalid_argument', message: 'Ese documento no existe.' };
        write(path, merge(mem.get(path), data));
      },
      async delete() { await ready; write(path, undefined); },
      async acquire() { return { acquired: true }; },
      onSnapshot(next) { return subscribe(() => next(snap(path))); },
      collection(sub) { return colRef(path + '/' + sub); }
    };
  }
  function runQuery(path, q) {
    const depth = segs(path).length + 1, pre = path + '/';
    let keys = [...mem.keys()].filter(k => k.startsWith(pre) && segs(k).length === depth).sort();
    const val = (k, f) => { const v = mem.get(k); return v ? v[f] : undefined; };
    for (const [f, op, v] of q.where || []) keys = keys.filter(k => {
      const x = val(k, f);
      switch (op) {
        case '==': return x === v; case '!=': return x !== v;
        case '<': return x < v; case '<=': return x <= v; case '>': return x > v; case '>=': return x >= v;
        case 'in': return Array.isArray(v) && v.includes(x); case 'not-in': return Array.isArray(v) && !v.includes(x);
        case 'array-contains': return Array.isArray(x) && x.includes(v);
        default: return true;
      }
    });
    if (q.order) {
      const [f, dir] = q.order, s = dir === 'desc' ? -1 : 1;
      keys.sort((a, b) => { const x = val(a, f), y = val(b, f); if (x === y) return 0; if (x === undefined) return 1; if (y === undefined) return -1; return x < y ? -s : s; });
    }
    if (q.limit) keys = keys.slice(0, q.limit);
    const docs = keys.map(snap);
    return { docs, size: docs.length, empty: !docs.length, metadata: META, docChanges: () => [] };
  }
  function query(path, q) {
    return {
      where(f, op, v) { return query(path, { ...q, where: [...(q.where || []), [f, op, v]] }); },
      orderBy(f, dir) { return query(path, { ...q, order: [f, dir || 'asc'] }); },
      limit(n) { return query(path, { ...q, limit: n }); },
      async get() { await ready; return runQuery(path, q); },
      onSnapshot(next) { return subscribe(() => next(runQuery(path, q))); }
    };
  }
  function colRef(path) {
    checkPath(path, false);
    return Object.assign(query(path, {}), {
      path,
      doc(id) { return docRef(path + '/' + (id || rid())); },
      async add(data) { const r = docRef(path + '/' + rid()); await r.set(data); return r; }
    });
  }
  const db = { doc: docRef, collection: colRef };

  /* ---------- Persona: una por navegador ---------- */
  let uid = null;
  try { uid = localStorage.getItem(ID_KEY); } catch (e) { /* sin almacenamiento */ }
  if (!uid) { uid = 'u_prueba_' + rid(); try { localStorage.setItem(ID_KEY, uid); } catch (e) { /* solo esta visita */ } }
  const profile = id => ({ id, name: '', avatarUrl: '', color: '#2C7046', email: null, isMe: id === uid, guest: false, roles: null });
  const user = {
    async id() { return uid; },
    async can() { return true; },
    async isOwner() { return true; },
    async canEdit() { return true; },
    async me() { return { id: uid, name: '', avatarUrl: '', color: '#2C7046', email: null, isOwner: true, canEdit: true }; },
    async profiles(ids) { const out = {}; for (const id of [].concat(ids)) out[id] = profile(id); return out; },
    async search() { return []; },
    async name() { return ''; }
  };

  window.claude = Object.freeze({
    __local: true,
    async use(name) { return name === 'db' ? db : name === 'user' ? user : null; },
    async __reset() {
      try { if (idb) idb.close(); } catch (e) { /* nada */ }
      await new Promise(r => { try { const rq = indexedDB.deleteDatabase(DB_NAME); rq.onsuccess = rq.onerror = rq.onblocked = () => r(); } catch (e) { r(); } });
      try { localStorage.removeItem(ID_KEY); } catch (e) { /* nada */ }
    }
  });
})();
