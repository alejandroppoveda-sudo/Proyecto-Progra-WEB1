'use strict';

/* ==========================================================
   1) DATOS LOCALES (respaldo)
   - trazado: vértices [x, y] del circuito en un lienzo de 600 x 400
   - puntos:  x, y deben coincidir con un vértice o caer sobre un tramo
   - tipo:    Frenada | Tracción | Velocidad punta | DRS | Adelantamiento | Curva rápida
   ========================================================== */
const DATOS_LOCALES = {
    monaco: {
        id: 'monaco', apiId: 'monaco', nombre: 'Mónaco',
        oficial: 'Circuit de Monaco', lugar: 'Monte Carlo, Mónaco', lat: 43.7347, lng: 7.4206,
        km: 3.337, vueltas: 78,
        nota: 'Se corre por las calles del principado, con muros a pocos centímetros de los coches.',
        trazado: [[90,310],[250,310],[290,280],[250,150],[270,100],[400,90],[440,130],[380,170],[480,200],[540,260],[520,300],[450,320],[380,350],[300,360],[180,350]],
        puntos: [
            { id: 'sainte-devote', nombre: 'Sainte Dévote', tipo: 'Frenada', x: 290, y: 280,
              dato: 'Primera curva del circuito: en la salida todo el pelotón llega junto y los incidentes son frecuentes.',
              consejo: 'Frena tarde pero en línea recta; una buena salida de aquí decide la posición en las calles estrechas.' },
            { id: 'casino', nombre: 'Casino', tipo: 'Tracción', x: 270, y: 100,
              dato: 'Curva junto al famoso Casino de Monte Carlo, con asfalto irregular y sin margen de error.',
              consejo: 'Mantén una línea limpia: un roce con el muro y la carrera se acaba.' },
            { id: 'horquilla', nombre: 'Horquilla Grand Hotel', tipo: 'Frenada', x: 380, y: 170,
              dato: 'Una de las curvas más lentas de todo el calendario.',
              consejo: 'Gira el volante casi a tope y busca tracción lo antes posible a la salida.' },
            { id: 'tunel', nombre: 'Túnel', tipo: 'Velocidad punta', x: 510, y: 230,
              dato: 'Tramo rápido donde los pilotos pasan de la luz del sol a la sombra en un instante.',
              consejo: 'La vista tarda en adaptarse: mira hacia la salida y confía en tu memoria de la pista.' },
            { id: 'rascasse', nombre: 'La Rascasse', tipo: 'Tracción', x: 300, y: 360,
              dato: 'Curva lenta que debe su nombre a un restaurante-bar situado junto a la pista.',
              consejo: 'Una buena salida de aquí aporta velocidad en la recta de meta.' }
        ]
    },
    monza: {
        id: 'monza', apiId: 'monza', nombre: 'Monza',
        oficial: 'Autodromo Nazionale di Monza', lugar: 'Monza, Italia', lat: 45.6156, lng: 9.2811,
        km: 5.793, vueltas: 53,
        nota: 'Conocido como el «Templo de la Velocidad»: casi todo el giro se hace a fondo.',
        trazado: [[100,320],[410,320],[440,298],[470,325],[545,250],[545,170],[500,130],[470,155],[400,100],[335,92],[250,150],[205,205],[235,235],[165,265],[95,275],[70,300]],
        puntos: [
            { id: 'recta', nombre: 'Recta principal', tipo: 'DRS', x: 255, y: 320,
              dato: 'Los coches superan los 300 km/h; es la zona perfecta para aprovechar el rebufo.',
              consejo: 'Pégate al coche de delante antes de la Prima Variante para activar el DRS.' },
            { id: 'prima', nombre: 'Prima Variante', tipo: 'Frenada', x: 440, y: 298,
              dato: 'Frenada brutal: se pasa de más de 300 km/h a menos de 100 km/h en muy pocos metros.',
              consejo: 'Es el mejor punto para adelantar: frena tarde, pero sin cruzar los pianos de más.' },
            { id: 'grande', nombre: 'Curva Grande', tipo: 'Curva rápida', x: 545, y: 210,
              dato: 'Larga curva a derechas que se toma casi a fondo.',
              consejo: 'Mantén el pie en el acelerador y deja que la aerodinámica ligera haga el trabajo.' },
            { id: 'ascari', nombre: 'Variante Ascari', tipo: 'Tracción', x: 235, y: 235,
              dato: 'Chicane izquierda–derecha–izquierda de alta velocidad; su salida condiciona toda la recta de atrás.',
              consejo: 'Pasa los pianos con suavidad y busca la mejor tracción en la última izquierda.' },
            { id: 'parabolica', nombre: 'Parabolica', tipo: 'Tracción', x: 70, y: 300,
              dato: 'Larga curva a derechas, rebautizada como curva Alboreto en honor al piloto italiano Michele Alboreto.',
              consejo: 'Entra amplio, cierra tarde el vértice y acelera pronto: de ahí depende la recta de meta.' }
        ]
    },
    spa: {
        id: 'spa', apiId: 'spa', nombre: 'Spa-Francorchamps',
        oficial: 'Circuit de Spa-Francorchamps', lugar: 'Stavelot, Bélgica', lat: 50.4372, lng: 5.9714,
        km: 7.004, vueltas: 44,
        nota: 'Es el circuito más largo del calendario y suele tener clima cambiante.',
        trazado: [[200,320],[120,320],[95,295],[125,270],[190,255],[215,225],[430,85],[455,105],[440,125],[500,160],[520,210],[470,260],[400,255],[350,290],[300,335],[240,335]],
        puntos: [
            { id: 'la-source', nombre: 'La Source', tipo: 'Frenada', x: 95, y: 295,
              dato: 'Horquilla lenta justo después de la salida; clásico punto de caos en la primera vuelta.',
              consejo: 'Frena tarde por el interior, pero cuida la salida cuesta abajo hacia Eau Rouge.' },
            { id: 'eau-rouge', nombre: 'Eau Rouge / Raidillon', tipo: 'Curva rápida', x: 190, y: 255,
              dato: 'Bajada y subida vertiginosas: uno de los tramos más míticos del automovilismo.',
              consejo: 'Llega a fondo y sin dudar; cualquier corrección se paga en la recta de Kemmel.' },
            { id: 'kemmel', nombre: 'Recta de Kemmel', tipo: 'DRS', x: 322.5, y: 155,
              dato: 'Larga recta cuesta arriba tras Eau Rouge, ideal para aprovechar el rebufo.',
              consejo: 'Sal pegado al coche de delante desde Raidillon y adelanta antes de Les Combes.' },
            { id: 'les-combes', nombre: 'Les Combes', tipo: 'Adelantamiento', x: 455, y: 105,
              dato: 'Chicane de frenada fuerte al final de Kemmel: el lugar clásico para adelantar.',
              consejo: 'Atácala por dentro, frena recto y prepara la salida hacia Malmedy.' },
            { id: 'pouhon', nombre: 'Pouhon', tipo: 'Curva rápida', x: 470, y: 260,
              dato: 'Doble curva a izquierdas rápida y comprimida, donde la carga aerodinámica manda.',
              consejo: 'Un buen apoyo en la entrada te da velocidad en todo el tramo siguiente.' }
        ]
    },
    interlagos: {
        id: 'interlagos', apiId: 'interlagos', nombre: 'Interlagos',
        oficial: 'Autódromo José Carlos Pace', lugar: 'São Paulo, Brasil', lat: -23.7036, lng: -46.6997,
        km: 4.309, vueltas: 71,
        nota: 'Se corre en sentido antihorario y a unos 800 m de altitud.',
        trazado: [[150,330],[420,330],[455,300],[430,278],[470,255],[520,215],[330,100],[280,115],[235,165],[255,205],[285,220],[230,255],[170,235],[115,275],[110,310]],
        puntos: [
            { id: 'senna-s', nombre: 'Senna S', tipo: 'Adelantamiento', x: 430, y: 278,
              dato: 'Se llama así en honor a Ayrton Senna y es el principal punto de adelantamiento tras la recta de meta.',
              consejo: 'Frena tarde al final de la recta y asegura la salida cuesta abajo.' },
            { id: 'reta-oposta', nombre: 'Reta Oposta', tipo: 'DRS', x: 425, y: 157.5,
              dato: 'Zona de DRS en la recta opuesta: la gran segunda oportunidad para adelantar.',
              consejo: 'Sal bien de la Curva do Sol para llegar con rebufo.' },
            { id: 'descida-lago', nombre: 'Descida do Lago', tipo: 'Frenada', x: 280, y: 115,
              dato: 'Frenada fuerte en bajada hacia la parte más lenta del trazado.',
              consejo: 'Frena en línea recta y aprovecha la pendiente para recuperar velocidad.' },
            { id: 'bico-pato', nombre: 'Bico de Pato', tipo: 'Tracción', x: 170, y: 235,
              dato: 'Su nombre significa «pico de pato» y es una curva cerrada que castiga la tracción.',
              consejo: 'Gira pronto y acelera de forma progresiva para no patinar.' },
            { id: 'juncao', nombre: 'Junção', tipo: 'Tracción', x: 110, y: 310,
              dato: 'Última curva antes de la recta de meta; su salida decide el rebufo para Senna S.',
              consejo: 'Acelera lo antes posible: cada km/h se nota en toda la recta.' }
        ]
    }
};

/* ==========================================================
   2) API PÚBLICA: Jolpica F1 (sucesora compatible de Ergast)
   Si falla (sin conexión, endpoint cambiado, respuesta rara),
   se usan los datos locales y la página sigue funcionando.
   ========================================================== */
const API_BASE = 'https://api.jolpi.ca/ergast/f1';
const cacheApi = {};

async function pedirInfoApi(c) {
    const ctl = new AbortController();
    const limite = setTimeout(() => ctl.abort(), 6000);
    try {
        const r = await fetch(`${API_BASE}/circuits/${encodeURIComponent(c.apiId)}.json`, { signal: ctl.signal });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const d = await r.json();
        const x = d && d.MRData && d.MRData.CircuitTable && d.MRData.CircuitTable.Circuits && d.MRData.CircuitTable.Circuits[0];
        if (!x || !x.circuitName) throw new Error('Respuesta inesperada');
        const loc = x.Location || {};
        return {
            enLinea: true, origen: 'Datos en vivo (API Jolpica F1)',
            nombre: x.circuitName,
            lugar: [loc.locality, loc.country].filter(Boolean).join(', ') || c.lugar,
            lat: parseFloat(loc.lat), lng: parseFloat(loc.long), url: x.url || null
        };
    } finally {
        clearTimeout(limite);
    }
}

async function obtenerInfo(c) {
    if (cacheApi[c.id]) return cacheApi[c.id];
    try {
        const info = await pedirInfoApi(c);
        cacheApi[c.id] = info;
        return info;
    } catch (err) {
        console.warn('API no disponible, se usan datos locales:', err.message);
        return { enLinea: false, origen: 'Datos locales (sin conexión con la API)',
                 nombre: c.oficial, lugar: c.lugar, lat: c.lat, lng: c.lng, url: null };
    }
}

/* ==========================================================
   3) ESTADO Y UTILIDADES
   ========================================================== */
const $ = (s) => document.querySelector(s);
const SVGNS = 'http://www.w3.org/2000/svg';
const ICONOS = {
    'Frenada': 'bi-sign-stop', 'Tracción': 'bi-arrow-up-right-circle', 'Velocidad punta': 'bi-speedometer2',
    'DRS': 'bi-wind', 'Adelantamiento': 'bi-arrow-left-right', 'Curva rápida': 'bi-arrow-repeat'
};
const CLAVE = 'f1-circuitos-exploradas';

function cargarExploradas() {
    try { return JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch (_) { return {}; }
}
function guardarExploradas() {
    try { localStorage.setItem(CLAVE, JSON.stringify(estado.exploradas)); } catch (_) {}
}

const estado = { circuito: 'monaco', punto: null, modo: 'explorar', quiz: null, exploradas: cargarExploradas() };
const circ = () => DATOS_LOCALES[estado.circuito];
const barajar = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function svgEl(tag, attrs, padre) {
    const n = document.createElementNS(SVGNS, tag);
    Object.keys(attrs || {}).forEach((k) => n.setAttribute(k, attrs[k]));
    if (padre) padre.appendChild(n);
    return n;
}

/* ==========================================================
   4) MAPA SVG
   ========================================================== */
function dibujarMapa() {
    const svg = $('#mapa');
    svg.replaceChildren();
    const c = circ();
    const d = 'M' + c.trazado.map((p) => p.join(' ')).join(' L') + ' Z';
    svgEl('path', { d: d, class: 'pista-borde' }, svg);
    svgEl('path', { d: d, class: 'pista' }, svg);
    svgEl('path', { d: d, class: 'pista-linea' }, svg);

    const sx = c.trazado[0][0], sy = c.trazado[0][1];
    svgEl('line', { x1: sx, y1: sy - 12, x2: sx, y2: sy + 12, class: 'meta' }, svg);
    svgEl('text', { x: sx, y: sy + 30, class: 'meta-texto', 'text-anchor': 'middle' }, svg).textContent = 'S/F';
    svgEl('text', { id: 'etiqueta', class: 'etiqueta', 'text-anchor': 'middle' }, svg);

    c.puntos.forEach((p, i) => {
        const g = svgEl('g', { class: 'punto', tabindex: 0, role: 'button', 'data-i': i, transform: 'translate(' + p.x + ' ' + p.y + ')' }, svg);
        svgEl('circle', { r: 15 }, g);
        svgEl('text', { class: 'punto-num', 'text-anchor': 'middle', dy: '.35em' }, g).textContent = i + 1;
        g.addEventListener('click', () => alTocarPunto(i));
        g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); alTocarPunto(i); } });
        g.addEventListener('mouseenter', () => ponerEtiqueta(i));
        g.addEventListener('focus', () => ponerEtiqueta(i));
        g.addEventListener('mouseleave', () => ponerEtiqueta(estado.punto));
        g.addEventListener('blur', () => ponerEtiqueta(estado.punto));
    });
    refrescarMarcas();
}

function ponerEtiqueta(i) {
    const t = $('#etiqueta');
    if (!t) return;
    if (i === null || estado.modo !== 'explorar') { t.textContent = ''; return; }
    const p = circ().puntos[i];
    t.textContent = p.nombre;
    t.setAttribute('x', Math.min(Math.max(p.x, 100), 500));
    t.setAttribute('y', p.y - 24);
}

function refrescarMarcas() {
    const c = circ();
    const hechas = estado.exploradas[c.id] || [];
    const q = estado.quiz;
    document.querySelectorAll('#mapa .punto').forEach((g) => {
        const i = +g.getAttribute('data-i');
        const p = c.puntos[i];
        g.classList.toggle('activo', estado.modo === 'explorar' && i === estado.punto);
        g.classList.toggle('explorado', estado.modo === 'explorar' && hechas.includes(p.id));
        g.classList.toggle('objetivo', estado.modo === 'quiz' && !!q && !q.fin && q.orden[q.pos] === i);
        g.setAttribute('aria-label', estado.modo === 'quiz' ? 'Punto ' + (i + 1) : 'Punto ' + (i + 1) + ': ' + p.nombre);
    });
    $('#mapa').classList.toggle('modo-quiz', estado.modo === 'quiz');
}

function alTocarPunto(i) {
    if (estado.modo === 'explorar') mostrarPunto(i);
}

/* ==========================================================
   5) MODO EXPLORAR
   ========================================================== */
function mostrarPunto(i) {
    const c = circ(), p = c.puntos[i];
    estado.punto = i;
    $('#infoVacia').hidden = true;
    $('#infoPunto').hidden = false;
    const tipo = $('#pTipo');
    tipo.replaceChildren();
    const icono = document.createElement('i');
    icono.className = 'bi ' + (ICONOS[p.tipo] || 'bi-flag');
    icono.setAttribute('aria-hidden', 'true');
    tipo.append(icono, ' ' + p.tipo);
    $('#pNumero').textContent = 'Punto ' + (i + 1) + ' de ' + c.puntos.length;
    $('#pNombre').textContent = p.nombre;
    $('#pDato').textContent = p.dato;
    $('#pConsejo').textContent = p.consejo;
    actualizarBotonExplorada();
    ponerEtiqueta(i);
    refrescarMarcas();
}

function actualizarBotonExplorada() {
    const c = circ();
    const hecha = (estado.exploradas[c.id] || []).includes(c.puntos[estado.punto].id);
    $('#btnExplorada').innerHTML = hecha
        ? '<i class="bi bi-check-circle-fill" aria-hidden="true"></i> Explorada'
        : '<i class="bi bi-flag" aria-hidden="true"></i> Marcar como explorada';
    $('#btnExplorada').setAttribute('aria-pressed', hecha);
}

function alternarExplorada() {
    if (estado.punto === null) return;
    const c = circ(), id = c.puntos[estado.punto].id;
    const lista = estado.exploradas[c.id] || (estado.exploradas[c.id] = []);
    const k = lista.indexOf(id);
    if (k >= 0) lista.splice(k, 1); else lista.push(id);
    guardarExploradas();
    actualizarBotonExplorada();
    actualizarProgreso();
    refrescarMarcas();
}

function siguientePunto() {
    if (estado.punto === null) return;
    mostrarPunto((estado.punto + 1) % circ().puntos.length);
}

function actualizarProgreso() {
    const c = circ();
    const hechas = (estado.exploradas[c.id] || []).filter((id) => c.puntos.some((p) => p.id === id)).length;
    const total = c.puntos.length;
    const pct = Math.round((hechas / total) * 100);
    $('#progTexto').textContent = hechas + ' / ' + total;
    $('#progRelleno').style.width = pct + '%';
    $('#progBarra').setAttribute('aria-valuenow', pct);
    $('#msgCompleto').hidden = hechas < total;
}

/* ==========================================================
   6) MODO RETO: ADIVINA LA ZONA
   ========================================================== */
function iniciarQuiz() {
    const c = circ();
    estado.quiz = { orden: barajar(c.puntos.map((_, i) => i)), pos: 0, aciertos: 0, respondida: false, fin: false };
    mostrarPregunta();
}

function mostrarPregunta() {
    const c = circ(), q = estado.quiz;
    $('#qFeedback').hidden = true;
    $('#qSiguiente').hidden = true;
    const cont = $('#qOpciones');
    cont.replaceChildren();
    $('#qMarcador').textContent = q.aciertos + ' / ' + c.puntos.length;

    if (q.pos >= q.orden.length) {
        q.fin = true;
        $('#qPregunta').textContent = '¡Reto terminado! Acertaste ' + q.aciertos + ' de ' + c.puntos.length + ' zonas de ' + c.nombre + '.';
        const otra = document.createElement('button');
        otra.type = 'button'; otra.className = 'btn btn-f1';
        otra.textContent = 'Jugar de nuevo';
        otra.addEventListener('click', iniciarQuiz);
        cont.appendChild(otra);
        refrescarMarcas();
        return;
    }

    const idx = q.orden[q.pos], correcta = c.puntos[idx];
    q.respondida = false;
    $('#qPregunta').textContent = 'Pregunta ' + (q.pos + 1) + ' de ' + c.puntos.length + ': ¿qué zona está parpadeando en el mapa? Pista: ' + correcta.tipo + '.';
    const distractores = barajar(c.puntos.filter((_, i) => i !== idx)).slice(0, 3);
    barajar([correcta].concat(distractores)).forEach((p) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'btn btn-opcion';
        b.textContent = p.nombre;
        b.addEventListener('click', () => responder(b, p === correcta, correcta));
        cont.appendChild(b);
    });
    refrescarMarcas();
}

function responder(boton, acierto, correcta) {
    const q = estado.quiz;
    if (q.respondida) return;
    q.respondida = true;
    if (acierto) q.aciertos++;
    document.querySelectorAll('#qOpciones .btn-opcion').forEach((b) => {
        b.disabled = true;
        if (b.textContent === correcta.nombre) b.classList.add('correcta');
    });
    if (!acierto) boton.classList.add('incorrecta');

    const fb = $('#qFeedback');
    fb.className = 'alert mt-3 mb-0 ' + (acierto ? 'alert-success' : 'alert-danger');
    fb.textContent = (acierto ? '¡Correcto! ' : 'Casi: era ' + correcta.nombre + '. ') + correcta.dato;
    fb.hidden = false;
    $('#qMarcador').textContent = q.aciertos + ' / ' + circ().puntos.length;
    const sig = $('#qSiguiente');
    sig.textContent = q.pos + 1 >= q.orden.length ? 'Ver resultado' : 'Siguiente';
    sig.hidden = false;
}

function siguientePregunta() {
    estado.quiz.pos++;
    mostrarPregunta();
}

/* ==========================================================
   7) CIRCUITO: selector, resumen y datos de la API
   ========================================================== */
function crearSelector() {
    const cont = $('#selectorCircuito');
    Object.keys(DATOS_LOCALES).forEach((id) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'btn btn-circuito';
        b.dataset.circuito = id;
        b.textContent = DATOS_LOCALES[id].nombre;
        b.addEventListener('click', () => elegirCircuito(id));
        cont.appendChild(b);
    });
}

function elegirCircuito(id) {
    estado.circuito = id;
    estado.punto = null;
    document.querySelectorAll('.btn-circuito').forEach((b) => {
        const activo = b.dataset.circuito === id;
        b.classList.toggle('active', activo);
        b.setAttribute('aria-pressed', activo);
    });
    $('#infoVacia').hidden = false;
    $('#infoPunto').hidden = true;
    const c = circ();
    $('#resKm').textContent = c.km.toFixed(3);
    $('#resVueltas').textContent = c.vueltas;
    $('#resNota').textContent = c.nota;
    if (estado.modo === 'quiz') iniciarQuiz(); else estado.quiz = null;
    dibujarMapa();
    actualizarProgreso();
    cargarDatosApi(c);
}

function cargarDatosApi(c) {
    $('#apiCargando').hidden = false;
    $('#apiDatos').hidden = true;
    $('#apiLink').hidden = true;
    $('#apiOrigen').textContent = '';
    obtenerInfo(c).then((info) => {
        if (estado.circuito !== c.id) return;   // el usuario ya cambió de circuito
        $('#apiCargando').hidden = true;
        $('#apiDatos').hidden = false;
        $('#apiNombre').textContent = info.nombre;
        $('#apiLugar').textContent = info.lugar;
        $('#apiCoords').textContent = isFinite(info.lat) && isFinite(info.lng) ? info.lat.toFixed(4) + ', ' + info.lng.toFixed(4) : 'No disponible';
        const origen = $('#apiOrigen');
        origen.textContent = info.origen;
        origen.className = 'badge ' + (info.enLinea ? 'text-bg-success' : 'text-bg-secondary');
        const link = $('#apiLink');
        if (info.url && /^https:\/\//.test(info.url)) { link.href = info.url; link.hidden = false; }
    }).catch((err) => console.warn('Error mostrando datos del circuito:', err));
}

/* ==========================================================
   8) ARRANQUE
   ========================================================== */
crearSelector();
$('#btnExplorada').addEventListener('click', alternarExplorada);
$('#btnSiguiente').addEventListener('click', siguientePunto);
$('#qSiguiente').addEventListener('click', siguientePregunta);
document.querySelectorAll('#modos [data-bs-toggle="tab"]').forEach((b) => {
    b.addEventListener('shown.bs.tab', (e) => {
        estado.modo = e.target.dataset.modo;
        if (estado.modo === 'quiz') iniciarQuiz(); else estado.quiz = null;
        ponerEtiqueta(estado.punto);
        refrescarMarcas();
    });
});
elegirCircuito(estado.circuito);
