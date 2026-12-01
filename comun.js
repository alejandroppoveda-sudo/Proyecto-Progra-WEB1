/* ==========================================================
   comun.js — se carga en TODAS las páginas.
   - Inyecta el menú (navbar) y el pie de página.
   - Pase de acceso / registro de piloto (modal) y saludo.
   - Color de acento según la escudería elegida.
   Para cambiar el menú, edita ENLACES más abajo (una sola vez).
   ========================================================== */
(function () {
    'use strict';
    const MOSTRAR_EN_TODAS = false;   // true = abrir el pase en todas las páginas; false = solo en Inicio
    const PAGINA = document.body.dataset.pagina || '';
    const KEY = 'f1-perfil';
    const ENLACES = [
        ['inicio', 'index.html', 'Inicio'],
        ['autos', 'autos.html', 'Autos'],
        ['pilotos', 'pilotos.html', 'Pilotos'],
        ['escuderias', 'escuderias.html', 'Escuderías'],
        ['trofeos', 'trofeos.html', 'Trofeos'],
        ['circuitos', 'circuitos.html', 'Circuitos'],
        ['juego', 'juego.html', 'Juego']
    ];
    const INTEGRANTES = [['Ale', 'ale'], ['Jasmin', 'jasmin'], ['Camila', 'camila']];

    const EQUIPOS = {
        ferrari:  { nombre: 'Ferrari',  color: '#FF2800', contraste: '#FFFFFF',
                    mensaje: 'Copy, todo el garaje está contigo. Mantén el ritmo, cuida las gomas y a por la vuelta rápida. ¡Forza Ferrari!' },
        redbull:  { nombre: 'Red Bull', color: '#3671C6', contraste: '#FFFFFF',
                    mensaje: 'Copy. Estás en modo ataque: empuja en las curvas rápidas y no cedas ni un metro. ¡Vamos, toros!' },
        mercedes: { nombre: 'Mercedes', color: '#27F4D2', contraste: '#0B0B0E',
                    mensaje: 'Copy. Sectores en morado, ritmo perfecto. Calma y precisión, las Flechas de Plata van a por todo.' },
        mclaren:  { nombre: 'McLaren',  color: '#FF8000', contraste: '#0B0B0E',
                    mensaje: 'Buen trabajo, el coche está volando. Ataca sin miedo en el último sector. ¡Papaya al frente!' }
    };
    const ROLES = { novato: 'Fan novato', aficionado: 'Aficionado', experto: 'Experto en estrategia', sofa: 'Ingeniero de sofá' };
    const $ = (id) => document.getElementById(id);
    const F1 = window.F1 = window.F1 || {};
    F1.EQUIPOS = EQUIPOS;

    function aplicarEquipo(clave) {
        const e = EQUIPOS[clave];
        if (!e) return;
        const r = document.documentElement;
        r.style.setProperty('--accent-color', e.color);
        r.style.setProperty('--accent-contrast', e.contraste);
        r.dataset.escuderia = clave;
    }
    F1.aplicarEquipo = aplicarEquipo;

    function cargar() {
        try {
            const p = JSON.parse(localStorage.getItem(KEY));
            if (p && typeof p.nombre === 'string' && p.nombre && Number.isInteger(p.numero) &&
                p.numero >= 1 && p.numero <= 99 && EQUIPOS[p.equipo] && ROLES[p.rol]) return p;
        } catch (_) {}
        return null;
    }
    function guardar() { try { localStorage.setItem(KEY, JSON.stringify(F1.perfil)); } catch (_) {} }

    F1.perfil = cargar();
    if (F1.perfil) aplicarEquipo(F1.perfil.equipo);   // color de acento lo antes posible

    /* ---------- Menú y pie de página ---------- */
    const itemsMenu = ENLACES.map(([k, href, txt]) =>
        '<li class="nav-item"><a class="nav-link' + (PAGINA === k ? ' active" aria-current="page' : '') + '" href="' + href + '">' + txt + '</a></li>'
    ).join('');
    const itemsInt = INTEGRANTES.map(([n, id]) =>
        '<li><a class="dropdown-item" href="integrantes.html#' + id + '">' + n + '</a></li>'
    ).join('');
    const navHTML =
        '<nav class="navbar navbar-expand-xl navbar-dark sticky-top"><div class="container">' +
        '<a class="navbar-brand marca-logo" href="index.html" aria-label="Fórmula 1, inicio"><img src="logo.png" alt="Logo de Fórmula 1"></a>' +
        '<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu" aria-controls="menu" aria-expanded="false" aria-label="Abrir menú"><span class="navbar-toggler-icon"></span></button>' +
        '<div class="collapse navbar-collapse" id="menu"><ul class="navbar-nav ms-auto">' + itemsMenu +
        '<li class="nav-item dropdown"><a class="nav-link dropdown-toggle' + (PAGINA === 'integrantes' ? ' active' : '') + '" href="integrantes.html" role="button" data-bs-toggle="dropdown" aria-expanded="false">Integrantes</a>' +
        '<ul class="dropdown-menu dropdown-menu-dark dropdown-menu-end">' + itemsInt + '</ul></li>' +
        '<li class="nav-item ms-xl-3 mt-2 mt-xl-0"><button type="button" class="perfil-btn" id="btnPerfil" aria-label="Abrir o cambiar mis datos de piloto">' +
        '<i class="bi bi-person-badge" aria-hidden="true"></i> <span id="badgeTexto">Registrarme</span> <i class="bi bi-pencil-square" aria-hidden="true"></i></button></li>' +
        '</ul></div></div></nav>';
    const pieHTML = '<footer class="py-4 text-center"><div class="container">Proyecto de Ale, Jasmin y Camila</div></footer>';

    const marcaNav = $('nav'), marcaPie = $('pie');
    if (marcaNav) marcaNav.outerHTML = navHTML;
    if (marcaPie) marcaPie.outerHTML = pieHTML;

    /* ---------- Pase de acceso (modal + aviso de radio) ---------- */
    document.body.insertAdjacentHTML('beforeend', `<!-- ===== Aviso de radio de equipo ===== -->
<div class="radio-banner" id="radioBanner" role="status" aria-live="polite">
    <i class="bi bi-broadcast" aria-hidden="true"></i>
    <span id="radioBannerTexto"></span>
</div>

<!-- ===== Pase de acceso al paddock / registro de piloto ===== -->
<div class="modal fade" id="modalPase" tabindex="-1" aria-labelledby="paseTitulo" aria-hidden="true" data-bs-backdrop="static">
    <div class="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable">
        <div class="modal-content pase-modal" data-bs-theme="dark">
            <div class="modal-body p-4">
                <div class="row g-4 align-items-center">
                    <div class="col-md-6 order-md-2">
                        <div class="credencial" id="credencial" aria-label="Vista previa de tu credencial">
                            <div class="cred-banda"><span>Paddock</span><span>Acceso VIP</span></div>
                            <div class="cred-foto" aria-hidden="true"><i class="bi bi-person-fill"></i></div>
                            <div class="cred-numero" id="pvNumero">#--</div>
                            <div class="cred-nombre" id="pvNombre">Tu nombre</div>
                            <div class="cred-rol" id="pvRol">Aficionado</div>
                            <div class="cred-equipo" id="pvEquipo">Sin escudería</div>
                            <div class="cred-codigo" aria-hidden="true"></div>
                        </div>
                    </div>
                    <div class="col-md-6 order-md-1">
                        <h2 id="paseTitulo" class="mb-1">Registro de piloto</h2>
                        <p class="text-secondary">Completa tu pase y entra a pista.</p>
                        <form id="formPase" novalidate>
                            <div class="mb-3">
                                <label for="inNombre" class="form-label"><i class="bi bi-person" aria-hidden="true"></i> Nombre o apodo</label>
                                <input type="text" class="form-control" id="inNombre" maxlength="20" required autocomplete="nickname" placeholder="Ej. Ale Apex">
                                <div class="invalid-feedback">Escribe tu nombre o apodo.</div>
                            </div>
                            <div class="row g-3 mb-3">
                                <div class="col-5">
                                    <label for="inNumero" class="form-label"><i class="bi bi-hash" aria-hidden="true"></i> Auto</label>
                                    <input type="number" class="form-control" id="inNumero" min="1" max="99" required inputmode="numeric" placeholder="1–99">
                                    <div class="invalid-feedback">Del 1 al 99.</div>
                                </div>
                                <div class="col-7">
                                    <label for="selRol" class="form-label"><i class="bi bi-speedometer2" aria-hidden="true"></i> Nivel de fan</label>
                                    <select class="form-select" id="selRol">
                                        <option value="novato">Fan novato</option>
                                        <option value="aficionado" selected>Aficionado</option>
                                        <option value="experto">Experto en estrategia</option>
                                        <option value="sofa">Ingeniero de sofá</option>
                                    </select>
                                </div>
                            </div>
                            <fieldset class="equipos mb-1">
                                <legend><i class="bi bi-flag" aria-hidden="true"></i> Escudería favorita</legend>
                                <div><input type="radio" class="btn-check" name="paseEquipo" id="pase-ferrari" value="ferrari" autocomplete="off"><label class="btn btn-equipo w-100" for="pase-ferrari" style="--c:#FF2800">Ferrari</label></div>
                                <div><input type="radio" class="btn-check" name="paseEquipo" id="pase-redbull" value="redbull" autocomplete="off"><label class="btn btn-equipo w-100" for="pase-redbull" style="--c:#3671C6">Red Bull</label></div>
                                <div><input type="radio" class="btn-check" name="paseEquipo" id="pase-mercedes" value="mercedes" autocomplete="off"><label class="btn btn-equipo w-100" for="pase-mercedes" style="--c:#27F4D2">Mercedes</label></div>
                                <div><input type="radio" class="btn-check" name="paseEquipo" id="pase-mclaren" value="mclaren" autocomplete="off"><label class="btn btn-equipo w-100" for="pase-mclaren" style="--c:#FF8000">McLaren</label></div>
                            </fieldset>
                            <div class="text-danger small mb-2" id="errEquipo" hidden>Elige una escudería.</div>
                            <div class="d-flex gap-2 align-items-center mt-3">
                                <button type="submit" class="btn btn-f1 flex-grow-1">Entrar a pista</button>
                                <button type="button" class="btn btn-link text-secondary" id="btnOmitir" data-bs-dismiss="modal">Omitir por ahora</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>`);

    const modalEl = $('modalPase'), modal = new bootstrap.Modal(modalEl);
    const form = $('formPase'), inNombre = $('inNombre'), inNumero = $('inNumero'), selRol = $('selRol');
    const errEquipo = $('errEquipo'), btnOmitir = $('btnOmitir'), credencial = $('credencial');
    const saludo = $('saludo'), saludoTexto = $('saludoTexto'), saludoSub = $('saludoSub');
    const badgeTexto = $('badgeTexto'), banner = $('radioBanner'), bannerTexto = $('radioBannerTexto');
    let bannerTimer = null, mostrarAlCerrar = false;

    const limpiarNombre = (v) => v.replace(/\s+/g, ' ').trim().slice(0, 20);
    const equipoElegido = () => { const r = form.querySelector('input[name="paseEquipo"]:checked'); return r ? r.value : ''; };

    function vistaPrevia() {
        const nombre = limpiarNombre(inNombre.value);
        const n = parseInt(inNumero.value, 10);
        const eq = EQUIPOS[equipoElegido()];
        $('pvNombre').textContent = nombre || 'Tu nombre';
        $('pvNumero').textContent = (n >= 1 && n <= 99) ? '#' + n : '#--';
        $('pvRol').textContent = ROLES[selRol.value];
        $('pvEquipo').textContent = eq ? eq.nombre : 'Sin escudería';
        credencial.style.setProperty('--c', eq ? eq.color : 'var(--accent-color)');
        credencial.style.setProperty('--cc', eq ? eq.contraste : 'var(--accent-contrast)');
    }
    [inNombre, inNumero, selRol].forEach((el) => el.addEventListener('input', vistaPrevia));
    form.querySelectorAll('input[name="paseEquipo"]').forEach((r) => r.addEventListener('change', () => {
        errEquipo.hidden = true; vistaPrevia();
    }));

    function pintarPerfil(animar) {
        const p = F1.perfil;
        if (!p) { if (saludo) saludo.hidden = true; badgeTexto.textContent = 'Registrarme'; return; }
        badgeTexto.textContent = '#' + p.numero + ' ' + p.nombre;
        if (!saludo) return;   // solo la página de Inicio tiene saludo
        saludoTexto.textContent = '¡Bienvenido al Paddock, ' + p.nombre + '! Auto #' + p.numero + ' listo en parrilla.';
        saludoSub.textContent = ROLES[p.rol] + ' · ' + EQUIPOS[p.equipo].nombre;
        saludo.hidden = false;
        if (animar) { saludo.classList.remove('entra'); void saludo.offsetWidth; saludo.classList.add('entra'); }
    }

    function avisoRadio() {
        const p = F1.perfil; if (!p) return;
        const eq = EQUIPOS[p.equipo];
        bannerTexto.textContent = 'Radio de ' + eq.nombre + ' para ' + p.nombre + ': «' + eq.mensaje + '»';
        banner.classList.add('visible');
        clearTimeout(bannerTimer);
        bannerTimer = setTimeout(() => banner.classList.remove('visible'), 8000);
    }
    banner.addEventListener('click', () => banner.classList.remove('visible'));

    function abrir() {
        const p = F1.perfil;
        form.classList.remove('was-validated');
        errEquipo.hidden = true;
        inNombre.setCustomValidity('');
        inNombre.value = p ? p.nombre : '';
        inNumero.value = p ? p.numero : '';
        selRol.value = p ? p.rol : 'aficionado';
        const sel = p ? p.equipo : (document.documentElement.dataset.escuderia || '');
        form.querySelectorAll('input[name="paseEquipo"]').forEach((r) => { r.checked = (r.value === sel); });
        btnOmitir.textContent = p ? 'Seguir con mis datos' : 'Omitir por ahora';
        vistaPrevia();
        modal.show();
    }
    modalEl.addEventListener('shown.bs.modal', () => inNombre.focus());
    modalEl.addEventListener('hidden.bs.modal', () => {
        if (mostrarAlCerrar) {
            mostrarAlCerrar = false;
            pintarPerfil(true);
            avisoRadio();
            const ini = $('inicio');
            if (ini) ini.scrollIntoView({ behavior: 'smooth' });
        }
    });
    $('btnPerfil').addEventListener('click', abrir);
    const btnHero = $('btnCambiarHero');
    if (btnHero) btnHero.addEventListener('click', abrir);

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nombre = limpiarNombre(inNombre.value);
        const equipo = equipoElegido();
        inNombre.setCustomValidity(nombre ? '' : 'vacío');
        errEquipo.hidden = !!equipo;
        form.classList.add('was-validated');
        if (!form.checkValidity() || !equipo) return;
        F1.perfil = { nombre: nombre, numero: parseInt(inNumero.value, 10), rol: selRol.value, equipo: equipo };
        guardar();
        aplicarEquipo(equipo);
        document.dispatchEvent(new CustomEvent('f1:perfil'));
        mostrarAlCerrar = true;
        modal.hide();
    });

    /* ---------- Arranque ---------- */
    pintarPerfil(true);
    if (F1.perfil) document.dispatchEvent(new CustomEvent('f1:perfil'));
    if (PAGINA === 'inicio' || MOSTRAR_EN_TODAS) abrir();   // el pase aparece en cada carga
})();
