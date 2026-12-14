/* Se pega en la consola del navegador (o se ejecuta con la herramienta de navegador de
   Claude Code) estando en https://www.femebal.com/tournament-tracker/ .
   El tablero es una app React (LarrySport) con una API cifrada, así que se navega por la
   interfaz y se lee el DOM. Cada ejecución del navegador de Claude tiene 45 s: por eso
   las funciones se llaman de a un torneo por vez.

   Torneos donde juega el Bosco (Clausura 2026). El índice es la posición de la tarjeta
   "div.bg-white-h100" con el filtro aplicado; conviene listarlos con idx = null antes:
     __paso('Femenino','Mayores', 8)    → 1º División Clausura  (Primera damas)
     __paso('Femenino','Mayores', 15)   → 3º División Clausura Ascenso (Tercera damas)
     __paso('Femenino','Infantiles'|'Menores'|'Cadetes'|'Juveniles'|'Junior', <3er "Clausura">) → División C
     __paso('Masculino','Mayores', 21)  → 4º División Clausura Permanencia (Cuarta caballeros)

   Lo que devuelve:
     window.__pares   nombre FeMeBal → URL del escudo (CDN cloudfront)
     window.__fix     título del torneo → partidos del Bosco (texto de la fila, local, visita)
     window.__tablas  título del torneo → filas de la tabla de posiciones
   Después: JSON.stringify({pares: __pares, fix: __fix, tablas: __tablas}) y se guarda en
   herramientas/femebal-datos-<fecha>.json (mismo formato que el del 18/09/2026) para
   correr femebal-fixture.js, femebal-tablas.js y femebal-escudos.js. */

window.__pares = window.__pares || {}; window.__fix = window.__fix || {}; window.__tablas = window.__tablas || {};

// El tablero es React y tarda lo que quiere: en vez de esperar un rato fijo, se espera a que
// aparezca lo que viene después. Antes había esperas de dos segundos y algunos días no alcanzaban.
window.__hasta = async function(cond, ms){
  const t0 = Date.now();
  while (Date.now() - t0 < (ms || 25000)){
    try { if (cond()) return true; } catch {}
    await new Promise(r => setTimeout(r, 300));
  }
  return false;
};
// Deja la pantalla en el torneo pedido. Devuelve el título ("Torneo ... | Categoría ...").
window.__abrir = async function(rama, categoria, idx){
  const combos = () => [...document.querySelectorAll('[role=combobox]')];
  const clickTexto = (sel, re) => { const e = [...document.querySelectorAll(sel)].find(x => re.test(x.textContent.trim())); if (e) e.click(); return !!e; };
  /* Elegir en un desplegable de este tablero falla de varias formas, y todas eran mudas:
     el click se pierde si React todavía no le enganchó el handler (el combo ya está en el
     DOM, así que esperarlo no sirve), al abrir el segundo siguen un rato en pantalla las
     opciones del primero, y a veces el click en la opción no fija nada. Por eso la única
     condición de éxito es el valor que queda escrito en el propio desplegable, y se insiste
     hasta leerlo. Antes cada espera devolvía false sin avisar y la función seguía igual:
     terminaba devolviendo la pantalla de bienvenida como si fuera el listado de torneos. */
  const fijar = async (indice, re) => {
    const puesto = () => { const c = combos()[indice]; return !!c && re.test(c.textContent); };
    for (let i = 0; i < 6 && !puesto(); i++){
      const c = combos()[indice];
      if (c){
        c.click();
        const hay = () => [...document.querySelectorAll('[role=option]')].some(o => re.test(o.textContent.trim()));
        if (await window.__hasta(hay, 2500)) clickTexto('[role=option]', re);
      }
      await window.__hasta(puesto, 4000);
    }
    return puesto();
  };
  // Si no se pudo elegir, el error cuenta qué había en pantalla: sin eso, "no pude elegir la
  // rama" no dice si el desplegable no abrió, si no estaba la opción o si no quedó fijada.
  const foto = () => 'combos=' + JSON.stringify(combos().map(c => c.textContent))
    + ' opciones=' + JSON.stringify([...document.querySelectorAll('[role=option]')].map(o => o.textContent))
    + ' tarjetas=' + document.querySelectorAll('div.bg-white-h100').length;
  /* Volver al menú desde adentro de un torneo. Esto estaba roto de la peor manera: se
     clickeaba una vez y se esperaba a que hubiera "algún combobox", condición que ya se
     cumplía porque el selector de Fecha del torneo también es un combobox. Daba verdadero
     al instante sin haber vuelto a ningún lado, y de ahí en más el script intentaba elegir
     la rama en el desplegable de Fecha. Lo que dice que se volvió es que el botón ya no
     esté, y el click hay que reintentarlo como todos los demás de este tablero. */
  const enTorneo = () => [...document.querySelectorAll('button')].some(b => /Volver al menú/.test(b.textContent));
  for (let i = 0; i < 8 && enTorneo(); i++){
    clickTexto('button', /Volver al menú/);
    await window.__hasta(() => !enTorneo(), 3000);
  }
  if (enTorneo()) throw new Error('no pude volver al menú de torneos');
  await window.__hasta(() => combos().length > 0);
  if (!await fijar(0, new RegExp('^' + rama))) throw new Error('no pude elegir la rama ' + rama + ' · ' + foto());
  // El desplegable de categoría no existe hasta que se elige la rama: recién ahí se agrega.
  await window.__hasta(() => combos().length > 1);
  if (!await fijar(1, new RegExp('^' + categoria))) throw new Error('no pude elegir la categoría ' + categoria + ' · ' + foto());
  // Las tres primeras tarjetas son el encabezado del tablero y están siempre: los torneos
  // empiezan en la cuarta. Esperar "más de cero" era esperar algo que ya se cumplía.
  if (!await window.__hasta(() => document.querySelectorAll('div.bg-white-h100').length > 3))
    throw new Error('no aparecieron los torneos de ' + rama + '/' + categoria);
  if (idx == null) return [...document.querySelectorAll('div.bg-white-h100')].map((c, i) => i + ': ' + c.textContent.trim().replace(/\s+/g, ' ').slice(0, 70));
  /* El click sobre la tarjeta también se pierde: el primero después de volver al menú no
     abre nada (se abría una tarjeta sí y una no). Lo que dice que abrió es que aparezca la
     línea del título, que lleva una barra; antes se esperaba eso una sola vez y, si no
     llegaba, la función seguía y devolvía el título vacío. */
  const abierto = () => /\|/.test(document.body.innerText);
  for (let i = 0; i < 6 && !abierto(); i++){
    const t = [...document.querySelectorAll('div.bg-white-h100')][idx];
    if (!t) throw new Error('no existe la tarjeta ' + idx + ' (hay ' + document.querySelectorAll('div.bg-white-h100').length + ')');
    t.click();
    await window.__hasta(abierto, 4000);
  }
  if (!abierto()) throw new Error('no abrió la tarjeta ' + idx);
  // Acá termina: el torneo queda abierto en su pantalla de arranque. "Todas las fechas"
  // lo toca quien lo necesita (__paso), porque a quien recorre las fechas una por una
  // le deja la pantalla en otro estado y le desordena la primera.
  await window.__hasta(() => document.querySelectorAll('.ms-Grid-col.ms-sm12.mt-1').length > 0);
  return (document.body.innerText.split('\n').find(l => /\|/.test(l)) || '').trim();
};

// Navega al menú, aplica rama y categoría, y (si idx no es null) abre ese torneo y junta nombre → escudo.
window.__paso = async function(rama, categoria, idx){
  const esperar = ms => new Promise(r => setTimeout(r, ms));
  const clickTexto = (sel, re) => { const e = [...document.querySelectorAll(sel)].find(x => re.test(x.textContent.trim())); if (e) e.click(); return !!e; };
  // La navegación la hace __abrir, igual que en las demás.
  if (idx == null) return (await window.__abrir(rama, categoria, null))
    .filter(t => /Clausura/.test(t) && !/Copa|Super/.test(t) && t.length < 80);
  const titulo = await window.__abrir(rama, categoria, idx);
  clickTexto('button', /Todas las fechas/) || clickTexto('span, div', /^Todas las fechas$/);
  await esperar(2500);
  const pares = {}; document.querySelectorAll('.ms-sm3.text-overflow').forEach(c => { const im = c.querySelector('img'); const n = c.textContent.trim().replace(/\s+/g, ' '); if (im && n) pares[n] = im.currentSrc || im.src; });
  const conADB = Object.keys(pares).some(n => /Ateneo Don Bosco/i.test(n));
  if (conADB) Object.assign(window.__pares, pares);
  return { titulo, conADB, equipos: Object.keys(pares).length };
};

// Abre un torneo y recorre los botones "1".."15": partidos del Bosco con fecha, hora, equipos y resultado.
window.__todas = async function(rama, categoria, idx){
  const esperar = ms => new Promise(r => setTimeout(r, ms));
  const clickTexto = (sel, re) => { const e = [...document.querySelectorAll(sel)].find(x => re.test(x.textContent.trim())); if (e) e.click(); return !!e; };
  // La navegación (volver al menú, fijar rama y categoría, abrir la tarjeta) la hace
  // __abrir, que verifica cada paso y reintenta. Antes cada función tenía su propia
  // copia con esperas fijas, y cuando el tablero cambiaba había que arreglar cinco.
  const titulo = await window.__abrir(rama, categoria, idx);
  /* Recorrer las fechas por los botones 1..15. Al abrir el fixture la liga muestra la
     ÚLTIMA fecha, no la primera, así que si el click en "1" se pierde —y en este tablero
     se pierde seguido— lo que se lee es la fecha 15 guardada como fecha 1. Pasó: el
     primer partido del año quedó siendo el último. El botón de la fecha abierta lleva
     la clase ms-Button--primary: esa es la única señal de que se está en la fecha que
     se pidió. Y se marca antes de que la fila termine de pintarse, así que después hay
     que esperar a que el texto quede quieto, o el partido se lee sin su resultado. */
  const botonFecha = f => [...document.querySelectorAll('button')].find(x => x.textContent.trim() === String(f));
  const enFecha = f => { const b = botonFecha(f); return !!b && /ms-Button--primary/.test(b.className); };
  const filasTxt = () => [...document.querySelectorAll('.ms-Grid-col.ms-sm12.mt-1')].map(x => x.innerText).join('|');
  const irAFecha = async f => {
    for (let i = 0; i < 5 && !enFecha(f); i++){ botonFecha(f).click(); await window.__hasta(() => enFecha(f), 3000); }
    if (!enFecha(f)) throw new Error('no pude abrir la fecha ' + f);
    let antes = null, ahora = filasTxt();
    for (let i = 0; i < 16 && antes !== ahora; i++){ antes = ahora; await esperar(250); ahora = filasTxt(); }
  };
  const out = [];
  for (let f = 1; f <= 15; f++){
    if (!botonFecha(f)) break;
    await irAFecha(f);
    document.querySelectorAll('.ms-Grid-col.ms-sm12.mt-1').forEach(fila => { if (!/Ateneo Don Bosco/.test(fila.textContent)) return;
      const eq = [...fila.querySelectorAll('.ms-sm3.text-overflow')].map(c => c.textContent.trim().replace(/\s+/g, ' ')); if (eq.length < 2) return;
      // texto: "sáb 08 agosto 19:45C.A. Talleres 30 18Ateneo Don Bosco" (jugado) o "... VsAteneo Don Bosco" (pendiente)
      out.push({ f, texto: fila.innerText.replace(/\s+/g, ' ').trim(), local: eq[0], visita: eq[1] }); });
  }
  window.__fix[titulo] = out;
  return { titulo, n: out.length };
};

// Abre un torneo y lee "Tabla posiciones". El texto viene como "1 S.A.G. Polvorines 21 7 7 0 0 0 213 186 27 2 ..."
// (# Club PTS PJ PG PE PP CP GF GC DF). Se cortan las tablas anuales y se limpian "(*)" y glifos raros.
window.__tabla = async function(rama, categoria, idx){
  const esperar = ms => new Promise(r => setTimeout(r, ms));
  const clickTexto = (sel, re) => { const e = [...document.querySelectorAll(sel)].find(x => re.test(x.textContent.trim())); if (e) e.click(); return !!e; };
  // La navegación (volver al menú, fijar rama y categoría, abrir la tarjeta) la hace
  // __abrir, que verifica cada paso y reintenta. Antes cada función tenía su propia
  // copia con esperas fijas, y cuando el tablero cambiaba había que arreglar cinco.
  const titulo = await window.__abrir(rama, categoria, idx);
  // El click en la pestaña también se pierde a veces, y la espera fija de 2,5 s dejaba
  // leer la pantalla del fixture como si fuera la tabla (salía "la tabla vino con 1
  // equipos"). Lo que dice que llegó es el encabezado de la tabla.
  // Ojo: en la pantalla el encabezado viene partido en varias líneas, así que hay que
  // juntar los espacios antes de buscarlo, igual que hace el parser de abajo.
  const hayTabla = () => document.body.innerText.replace(/\s+/g, ' ').includes('# Club PTS');
  for (let i = 0; i < 6 && !hayTabla(); i++){
    clickTexto('button', /Tabla posiciones/);
    await window.__hasta(hayTabla, 3000);
  }
  if (!hayTabla()) throw new Error('no apareció la tabla de posiciones');
  let t = document.body.innerText.replace(/\(\*\)/g, ' ').replace(/[^\x20-\x7EÀ-ſ]/g, ' ').replace(/\s+/g, ' ');
  const ini = t.indexOf('# Club PTS'); const mf = t.slice(ini).search(/Suma de Puntos|Tabla General|Tabla Anual/);
  t = t.slice(ini + '# Club PTS PJ PG PE PP CP GF GC DF'.length, mf > 0 ? ini + mf : undefined).trim();
  const filas = []; const re = /(\d+) (.+?) (\d+) (\d+) (\d+) (\d+) (\d+) (\d+) (\d+) (\d+) (-?\d+)(?= \d+ |$)/g; let m;
  while ((m = re.exec(t))) filas.push({ pos: +m[1], equipo: m[2], pts: +m[3], pj: +m[4], pg: +m[5], pe: +m[6], pp: +m[7], gf: +m[9], gc: +m[10], df: +m[11] });
  window.__tablas[titulo] = filas.filter(x => !/Fe\.Me\.Bal/.test(x.equipo));   // "Fe.Me.Bal Libre" son fechas libres, no equipos
  return { titulo, n: window.__tablas[titulo].length };
};

// Abre un torneo y, en cada fecha jugada, toma la URL del PDF "Ver planilla" del partido del Bosco
// (la app lo abre con window.open; acá se intercepta). Sirve para femebal-dorsales.js.
// Después: JSON.stringify(__planillas) → herramientas/femebal-planillas-<fecha>.json
window.__planillas = window.__planillas || {};
window.__hojas = async function(rama, categoria, idx){
  const esperar = ms => new Promise(r => setTimeout(r, ms));
  const clickTexto = (sel, re) => { const e = [...document.querySelectorAll(sel)].find(x => re.test(x.textContent.trim())); if (e) e.click(); return !!e; };
  // La navegación (volver al menú, fijar rama y categoría, abrir la tarjeta) la hace
  // __abrir, que verifica cada paso y reintenta. Antes cada función tenía su propia
  // copia con esperas fijas, y cuando el tablero cambiaba había que arreglar cinco.
  const titulo = await window.__abrir(rama, categoria, idx);
  /* Recorrer las fechas por los botones 1..15. Al abrir el fixture la liga muestra la
     ÚLTIMA fecha, no la primera, así que si el click en "1" se pierde —y en este tablero
     se pierde seguido— lo que se lee es la fecha 15 guardada como fecha 1. Pasó: el
     primer partido del año quedó siendo el último. El botón de la fecha abierta lleva
     la clase ms-Button--primary: esa es la única señal de que se está en la fecha que
     se pidió. Y se marca antes de que la fila termine de pintarse, así que después hay
     que esperar a que el texto quede quieto, o el partido se lee sin su resultado. */
  const botonFecha = f => [...document.querySelectorAll('button')].find(x => x.textContent.trim() === String(f));
  const enFecha = f => { const b = botonFecha(f); return !!b && /ms-Button--primary/.test(b.className); };
  const filasTxt = () => [...document.querySelectorAll('.ms-Grid-col.ms-sm12.mt-1')].map(x => x.innerText).join('|');
  const irAFecha = async f => {
    for (let i = 0; i < 5 && !enFecha(f); i++){ botonFecha(f).click(); await window.__hasta(() => enFecha(f), 3000); }
    if (!enFecha(f)) throw new Error('no pude abrir la fecha ' + f);
    let antes = null, ahora = filasTxt();
    for (let i = 0; i < 16 && antes !== ahora; i++){ antes = ahora; await esperar(250); ahora = filasTxt(); }
  };
  const out = []; const orig = window.open;
  for (let f = 1; f <= 15; f++){
    if (!botonFecha(f)) break;
    await irAFecha(f);
    const fila = [...document.querySelectorAll('.ms-Grid-col.ms-sm12.mt-1')].find(x => /Ateneo Don Bosco/.test(x.textContent)); if (!fila) continue;
    // El desempate entre paréntesis de los empates ("21(0) 21(0)") rompe el "número espacio
    // número": sin sacarlo, los empates se toman como no jugados y su planilla no se baja.
    const marcador = fila.innerText.replace(/\s+/g, ' ').replace(/^\S+ \d\d \S+ \d\d:\d\d/, '').replace(/\((\d+)\)/g, '');
    if (!/\d+\s+\d+/.test(marcador)) continue;
    const bp = [...fila.querySelectorAll('button')].find(x => x.title === 'Ver planilla'); if (!bp) continue;
    // La app abre el PDF con window.open, que puede tardar: esperarlo en vez de un rato fijo.
    let url = null; window.open = u => { url = u; return null; };
    bp.click(); await window.__hasta(() => !!url, 4000); window.open = orig;
    if (url) out.push({ f, url });
  }
  window.open = orig; window.__planillas[titulo] = out;
  return { titulo, n: out.length };
};

// Dónde se juega cada partido del Bosco. El fixture no muestra la cancha, pero cada fila tiene
// un botón "Ver estadio" que abre un globito con el nombre: se lo toca uno por uno y se lee.
// Sirve para saber qué fechas caen en la Casa del Handball (el estadio de FeMeBal, el que a
// veces transmite FemebalTV) y cargarlas en femebal-correcciones.json. A diferencia de las
// planillas, esto también sabe la sede de los partidos que todavía no se jugaron.
// Después: JSON.stringify(__sedes)
window.__sedes = window.__sedes || {};
window.__estadios = async function(rama, categoria, idx){
  const esperar = ms => new Promise(r => setTimeout(r, ms));
  const clickTexto = (sel, re) => { const e = [...document.querySelectorAll(sel)].find(x => re.test(x.textContent.trim())); if (e) e.click(); return !!e; };
  // La navegación (volver al menú, fijar rama y categoría, abrir la tarjeta) la hace
  // __abrir, que verifica cada paso y reintenta. Antes cada función tenía su propia
  // copia con esperas fijas, y cuando el tablero cambiaba había que arreglar cinco.
  const titulo = await window.__abrir(rama, categoria, idx);
  clickTexto('button', /Todas las fechas/) || clickTexto('span, div', /^Todas las fechas$/); await esperar(2600);
  const out = [];
  for (const fila of [...document.querySelectorAll('.ms-Grid-col.ms-sm12.mt-1')].filter(f => /Ateneo Don Bosco/.test(f.textContent))){
    const b = [...fila.querySelectorAll('button')].find(x => x.title === 'Ver estadio');
    let sede = "";
    if (b){
      b.click(); await esperar(650);
      const cajas = [...document.querySelectorAll('[role=dialog], .ms-Callout')].map(x => (x.innerText || '').trim()).filter(Boolean);
      sede = (cajas.pop() || '').replace(/\s*Ver direcci[oó]n\s*$/i, '').replace(/\s+/g, ' ').trim();
      document.body.click(); await esperar(250);   // cerrar el globito antes del siguiente
    }
    out.push({ texto: fila.innerText.replace(/\s+/g, ' ').trim(), sede });
  }
  window.__sedes[titulo] = out;
  return { titulo, n: out.length, casa: out.filter(o => /casa del handball/i.test(o.sede) && !/Libre/.test(o.texto)).length };
};
