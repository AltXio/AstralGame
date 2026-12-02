// Guía del jugador del Juego 1 (Astralquimium).
//
// Tiene dos partes:
//   1. Modal de instrucciones: se abre con el botón «Cómo jugar» y se cierra con la X, «Entendido»,
//      la tecla Escape o un clic fuera.
//   2. Guía interactiva: una tarjeta que acompaña al jugador en su primera partida, resalta lo que
//      debe tocar y avanza sola según lo que hace. Se puede saltar y repetir desde el modal.
//
// Los textos vienen de config/astralquimium.php (guia). El progreso se guarda en el navegador (localStorage),
// por usuario. Solo se muestra sola a quien aún no ha creado ningún planeta.

const TOTAL_PASOS = 4;

// Número de paso (de 4) de cada mensaje: 1 explorar, 2 descubrir, 3 mezclar, 4 crear
const PASO = {
    sistema_inicio: 1, sistema_elementos: 2, planeta_inicio: 2, lab_vacio: 2,
    sistema_lab: 3, planeta_lab: 3, lab_mezclar: 3, lab_crear: 4, fin: 4,
};

// Qué elemento de la pantalla se resalta en cada mensaje
const FOCO = {
    sistema_inicio: '#stage', sistema_elementos: '#stage', sistema_lab: '.tabs a:nth-child(2)',
    planeta_inicio: '#dial', planeta_lab: '.tabs a:nth-child(2)',
    lab_vacio: '.tabs a:nth-child(1)', lab_mezclar: '#mix', lab_crear: '#guardar', fin: '#creados',
};

export function iniciarGuia(raiz) {
    const vista = raiz.dataset.vista;
    const clave = `aq_guia_${raiz.dataset.usuario || '0'}`;
    const textos = JSON.parse(document.getElementById('aq-guia-tour')?.textContent || '{}');
    const modal = document.getElementById('aq-modal');

    /* ---------- progreso guardado ---------- */
    const leer = () => {
        try { return JSON.parse(localStorage.getItem(clave)); } catch (e) { return null; }
    };
    const guardar = (estado) => {
        try { localStorage.setItem(clave, JSON.stringify(estado)); } catch (e) { /* sin almacenamiento: la guía sigue, pero no recuerda */ }
    };

    let estado = leer();
    if (!estado) {
        // Primera vez en este navegador: quien ya ha creado planetas no necesita la guía
        estado = { hitos: {}, terminada: raiz.dataset.guiaNueva !== '1' };
        guardar(estado);
    }
    const enMemoria = {};          // hitos que solo valen para esta pantalla (no se guardan)
    let minimizada = false;
    let ultimaClave = null;

    /* ---------- modal de instrucciones ---------- */
    let ultimoFoco = null;

    const enfocables = () => [...modal.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])')]
        .filter((el) => !el.disabled && el.offsetParent !== null);

    function alTeclear(e) {
        if (e.key === 'Escape') {
            e.preventDefault();
            cerrar();
        } else if (e.key === 'Tab') {
            // el foco se queda dentro del modal mientras está abierto
            const lista = enfocables();
            if (!lista.length) return;
            const primero = lista[0];
            const ultimo = lista[lista.length - 1];
            if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
            else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
        }
    }

    function abrir() {
        if (!modal || !modal.hidden) return;
        ultimoFoco = document.activeElement;
        modal.hidden = false;
        document.body.classList.add('aq-sin-scroll');
        document.addEventListener('keydown', alTeclear);
        modal.querySelector('.aq-modal-caja').focus();
    }

    function cerrar() {
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        document.body.classList.remove('aq-sin-scroll');
        document.removeEventListener('keydown', alTeclear);
        ultimoFoco?.focus?.();
    }

    if (modal) {
        document.body.append(modal);   // fuera de <main> para que quede por encima de la cabecera
        modal.addEventListener('click', (e) => {
            if (e.target.closest('[data-cerrar]')) cerrar();
            if (e.target.closest('[data-repetir]')) repetir();
        });
    }
    raiz.addEventListener('click', (e) => {
        if (e.target.closest('[data-abrir-guia]')) abrir();
    });

    /* ---------- guía interactiva ---------- */
    const tarjeta = document.createElement('aside');
    tarjeta.className = 'aq-guia';
    tarjeta.setAttribute('role', 'region');
    tarjeta.setAttribute('aria-label', 'Guía del juego');
    tarjeta.hidden = true;
    document.body.append(tarjeta);

    /** Mensaje que toca según la pantalla y lo que el jugador ya ha hecho. */
    function mensajeActual() {
        const h = { ...estado.hitos, ...enMemoria };
        if (h.creado) return 'fin';
        if (vista === 'sistema') {
            if (!h.planeta) return 'sistema_inicio';
            return h.elemento ? 'sistema_lab' : 'sistema_elementos';
        }
        if (vista === 'planeta') return h.elemento ? 'planeta_lab' : 'planeta_inicio';
        if (vista === 'laboratorio') {
            if (!document.getElementById('lab')) return 'lab_vacio';
            return h.mezcla ? 'lab_crear' : 'lab_mezclar';
        }
        return null;
    }

    function resaltar(selector, cambio) {
        raiz.querySelectorAll('.aq-guia-foco').forEach((el) => el.classList.remove('aq-guia-foco'));
        const el = selector ? raiz.querySelector(selector) : null;
        if (!el) return;
        el.classList.add('aq-guia-foco');
        if (cambio) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }

    function pintar() {
        const mensaje = estado.terminada ? null : mensajeActual();
        if (!mensaje || !textos[mensaje]) {
            tarjeta.hidden = true;
            document.body.classList.remove('aq-con-guia');
            resaltar(null);
            return;
        }
        const cambio = mensaje !== ultimaClave;
        ultimaClave = mensaje;
        const paso = `Paso ${PASO[mensaje]} de ${TOTAL_PASOS}`;

        tarjeta.hidden = false;
        tarjeta.classList.toggle('aq-guia-min', minimizada);
        // mientras la tarjeta está desplegada se deja espacio al final de la página para poder ver todo el contenido
        document.body.classList.toggle('aq-con-guia', !minimizada);
        if (minimizada) {
            tarjeta.innerHTML = `<button type="button" class="aq-guia-abrir" data-guia-expandir aria-label="Mostrar la guía">Guía · ${paso}</button>`;
            resaltar(null);
            return;
        }

        const acciones = mensaje === 'fin'
            ? '<button type="button" class="aq-boton" data-guia-fin>Entendido</button>'
            : `<button type="button" class="aq-boton-suave" data-guia-instrucciones>Ver instrucciones</button>
               <button type="button" class="aq-boton-suave" data-guia-saltar>Saltar guía</button>`;
        tarjeta.innerHTML = `
            <div class="aq-guia-cabecera">
                <span class="aq-guia-paso">Guía · ${paso}</span>
                <button type="button" class="aq-guia-min-btn" data-guia-minimizar aria-label="Ocultar la guía">–</button>
            </div>
            <p class="aq-guia-texto" role="status" aria-live="polite"></p>
            <div class="aq-guia-acciones">${acciones}</div>`;
        tarjeta.querySelector('.aq-guia-texto').textContent = textos[mensaje];   // textContent: el texto no se interpreta como HTML
        resaltar(FOCO[mensaje], cambio);
    }

    tarjeta.addEventListener('click', (e) => {
        if (e.target.closest('[data-guia-instrucciones]')) abrir();
        else if (e.target.closest('[data-guia-saltar]') || e.target.closest('[data-guia-fin]')) terminar();
        else if (e.target.closest('[data-guia-minimizar]')) { minimizada = true; pintar(); }
        else if (e.target.closest('[data-guia-expandir]')) { minimizada = false; pintar(); }
    });

    function terminar() {
        estado.terminada = true;
        guardar(estado);
        pintar();
    }

    /** Vuelve a empezar la guía (botón «Repetir la guía» del modal). */
    function repetir() {
        estado = { hitos: {}, terminada: false };
        Object.keys(enMemoria).forEach((k) => delete enMemoria[k]);
        guardar(estado);
        minimizada = false;
        ultimaClave = null;
        cerrar();
        pintar();
    }

    /**
     * El juego avisa de lo que hace el jugador: 'planeta' (abrió una ficha), 'elemento' (tocó un elemento),
     * 'mezcla' (añadió partes; solo vale para esta pantalla) y 'creado' (creó un planeta).
     */
    function hito(nombre, guardarEnNavegador = true) {
        if (guardarEnNavegador) {
            if (estado.hitos[nombre]) return;
            estado.hitos[nombre] = true;
            guardar(estado);
        } else {
            if (enMemoria[nombre]) return;
            enMemoria[nombre] = true;
        }
        pintar();
    }

    pintar();
    return { hito };
}
