(function () {
    const luces = document.querySelectorAll('#semaforo .luz');
    const pad = document.getElementById('pad');
    const mensaje = document.getElementById('mensaje');
    const elUltimo = document.getElementById('ultimo');
    const elMejor = document.getElementById('mejor');
    const elPromedio = document.getElementById('promedio');

    const quien = () => (window.F1 && window.F1.perfil && window.F1.perfil.nombre) || '';
    const textoInicial = () => quien() ? quien() + ', toca aquí para empezar' : 'Toca aquí para empezar';
    let estado = 'reposo';   // reposo | cargando | listo | fin
    let timers = [];
    let t0 = 0;
    let mejor = null;
    let historial = [];

    const limpiar = () => { timers.forEach(clearTimeout); timers = []; };
    const apagar = () => luces.forEach(l => l.classList.remove('on'));
    const decir = (texto) => { mensaje.textContent = texto; };

    function iniciar() {
        limpiar(); apagar();
        pad.classList.remove('ya', 'falso');
        estado = 'cargando';
        decir(quien() ? quien() + ', ¡prepárate para las luces!' : 'Espera a que se apaguen…');
        luces.forEach((l, i) => timers.push(setTimeout(() => l.classList.add('on'), (i + 1) * 700)));
        const espera = luces.length * 700 + 1000 + Math.random() * 2500;
        timers.push(setTimeout(() => {
            apagar();
            pad.classList.add('ya');
            t0 = performance.now();
            estado = 'listo';
            decir('¡YA!');
        }, espera));
    }

    function valorarTiempo(ms) {
        if (ms < 250) return 'Nivel piloto de F1';
        if (ms < 350) return 'Buenos reflejos';
        return 'A entrenar un poco más';
    }

    function reaccionar() {
        if (estado === 'reposo' || estado === 'fin') { iniciar(); return; }
        if (estado === 'cargando') {
            limpiar(); apagar();
            pad.classList.add('falso');
            estado = 'fin';
            decir((quien() ? quien() + ': ' : '') + 'salida en falso. Toca para reintentar.');
            return;
        }
        if (estado === 'listo') {
            const ms = Math.round(performance.now() - t0);
            estado = 'fin';
            pad.classList.remove('ya');
            historial.push(ms);
            if (historial.length > 5) historial.shift();
            if (mejor === null || ms < mejor) mejor = ms;
            const prom = Math.round(historial.reduce((a, b) => a + b, 0) / historial.length);
            elUltimo.textContent = ms + ' ms';
            elMejor.textContent = mejor + ' ms';
            elPromedio.textContent = prom + ' ms';
            decir((quien() ? quien() + ': ' : '') + ms + ' ms. ' + valorarTiempo(ms) + '. Toca para repetir.');
        }
    }

    document.addEventListener('f1:perfil', () => { if (estado === 'reposo') decir(textoInicial()); });
    pad.addEventListener('pointerdown', (e) => { e.preventDefault(); reaccionar(); });
    pad.addEventListener('keydown', (e) => {
        if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); reaccionar(); }
    });
})();
