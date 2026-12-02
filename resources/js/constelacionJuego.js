
const coordenadasConstelacion = [
    {
        nombre: "Orión",
        posicion: [5.588, -5.39],
        lineas: [
            [7, 0], [7, 1],                    // cabeza -> hombros
            [0, 4], [1, 2],                    // hombros -> cinturón
            [2, 3], [3, 4],                    // cinturón
            [4, 5], [2, 6], [5, 6],            // piernas
            [3, 15],                           // espada (Hatysa)
            [1, 8], [8, 9], [9, 10], [10, 11], // escudo
            [0, 12], [12, 13], [13, 14]        // brazo con el garrote
        ]
    },
    {
        nombre: "Osa Mayor",
        posicion: [11.062, 61.75],
        lineas: [
            [0, 1], [1, 2], [2, 3], [3, 0],        // cuenco
            [3, 4], [4, 5], [5, 6],                // mango
            [0, 8], [8, 7],                        // cabeza (Dubhe -> Upsilon -> Muscida)
            [1, 9], [9, 10], [10, 11], [11, 12],   // pata delantera
            [2, 16], [16, 15], [15, 14], [14, 13], // pata trasera
            [15, 17], [17, 18]                     // Alulas
        ]
    },
    {
        nombre: "Casiopea",
        posicion: [0.153, 59.15],
        lineas: [
            [0, 1], [1, 2], [2, 3], [3, 4]         // la W
        ]
    },
    {
        nombre: "Leo",
        posicion: [10.139, 11.97],
        lineas: [
            [0, 5], [5, 1], [1, 6], [6, 7], [7, 4], // la Hoz
            [1, 2], [2, 3], [2, 8], [8, 3]          // lomo, cola y triángulo trasero
        ]
    }
];

function colorDibujoElementosAlquimico(nombre) {
    let color = '';
    let dibujo = '';
    let nom = '';
    let valores = [];

    if (nombre === 'Fuego') {
        color = 'var(--fuego)';
        dibujo = '<polygon points="50,12 90,84 10,84"/>';
        nom = nombre;
        valores = [color, dibujo, nom];

    } else if (nombre === 'Aire') {
        color = 'var(--aire)';
        dibujo = '<polygon points="50,12 90,84 10,84"/><path d="M23 60h54"/>';
        nom = nombre;
        valores = [color, dibujo, nom];

    } else if (nombre === 'Agua') {
        color = 'var(--agua)';
        dibujo = '<polygon points="10,16 90,16 50,88"/>';
        nom = nombre;
        valores = [color, dibujo, nom];

    } else if (nombre === 'Tierra') {
        color = 'var(--tierra)';
        dibujo = '<polygon points="10,16 90,16 50,88"/><path d="M26 44h48"/>';
        nom = nombre;
        valores = [color, dibujo, nom];
    }
    return valores;
}

function valoresElementoAlquimico(elementoQuimicoPrincipal) {
    let valor = [];

    for (const nombre of nombresElementosAlquimicos) {
        if ((elementoQuimicoPrincipal === "Hidrógeno") && nombre === "Agua") {

            valor = colorDibujoElementosAlquimico(nombre);
        } else if ((elementoQuimicoPrincipal === "Titanio" || elementoQuimicoPrincipal === "Hierro" || elementoQuimicoPrincipal === "Calcio") && nombre === "Tierra") {

            valor = colorDibujoElementosAlquimico(nombre);
        } else if (elementoQuimicoPrincipal === "Helio" && nombre === "Aire") {

            valor = colorDibujoElementosAlquimico(nombre);
        } else if (elementoQuimicoPrincipal === "Cromo" && nombre === "Fuego") {

            valor = colorDibujoElementosAlquimico(nombre);
        }
    }
    return valor;
}

function colorCuerpoCeleste(temperatura) {
    let color = "#9bb0ff";
    if (temperatura < 3700) { color = "#ff8a5c"; }
    else if (temperatura < 5200) { color = "#ffb56b"; }
    else if (temperatura < 6000) { color = "#ffe4a1"; }
    else if (temperatura < 7500) { color = "#fff4e8"; }
    else if (temperatura < 10000) { color = "#f8f7ff"; }
    else if (temperatura < 30000) { color = "#cad8ff"; }
    return color;
}

function esCuerpoCelestePrincipal(temperatura) {
    return temperatura !== 0;
}

function radio(magnitud) {
    let tamano = 12 - magnitud * 2.5;
    if (tamano < 3) {
        tamano = 3;
    }
    return tamano;
}

function buscarDatosCoordenadas(constelacionNombre) {
    let resultado = null;
    coordenadasConstelacion.forEach(function (coordenadaConstelacion) {
        if (resultado === null && coordenadaConstelacion.nombre === constelacionNombre) {
            resultado = coordenadaConstelacion;
        }
    });
    return resultado;
}

function devolverValoresProyectarCuerpos(cuerposCelestes, posicionCentro, ancho, alto, margenX, margenY) {
    let posiciones = [];

    if (cuerposCelestes && cuerposCelestes.length !== 0) {

        //filtramos por cuerpos celestes que tienen datos validos en escension y declinacion
        const validos = [];
        for (let i = 0; i < cuerposCelestes.length; i++) {
            const ascension = cuerposCelestes[i].ascension;
            const declinacion = cuerposCelestes[i].declinacion;
            if (Number.isFinite(ascension) && Number.isFinite(declinacion)) {
                validos.push({ indice: i, ascension: ascension, declinacion: declinacion });
            }
        }

        if (validos.length > 0) {

            //Centro de referencia de la posicion en el cielo
            const tieneCentro = Array.isArray(posicionCentro)
                && Number.isFinite(posicionCentro[0])
                && Number.isFinite(posicionCentro[1]);

            const raCentro = tieneCentro
                ? posicionCentro[0]
                : validos.reduce((acc, p) => acc + p.ascension, 0) / validos.length;

            const decCentro = tieneCentro
                ? posicionCentro[1]
                : validos.reduce((acc, p) => acc + p.declinacion, 0) / validos.length;

            //evitar deformaciones al dibujar constelacion
            const k = Math.cos((decCentro * Math.PI) / 180) || 1;

            //Obtenemos los valores  de la posicion x e y para obtener sus medidas
            const puntos = new Array(cuerposCelestes.length).fill(null);
            let xMin = Infinity;
            let xMax = -Infinity;
            let yMin = Infinity;
            let yMax = -Infinity;

            for (let i = 0; i < validos.length; i++) {
                const item = validos[i];
                let deltaAr = item.ascension - raCentro;
                if (deltaAr > 12) deltaAr -= 24;
                if (deltaAr < -12) deltaAr += 24;

                const x = -deltaAr * 15 * k;
                const y = -(item.declinacion - decCentro);

                puntos[item.indice] = { x: x, y: y };

                if (x < xMin) xMin = x;
                if (x > xMax) xMax = x;
                if (y < yMin) yMin = y;
                if (y > yMax) yMax = y;
            }
            //calculamos  si la constelacion entra o no en su contenedor
            const anchoFigura = xMax - xMin;
            const altoFigura = yMax - yMin;

            const areaUtilX = Math.max(ancho - 2 * margenX, 1);
            const areaUtilY = Math.max(alto - 2 * margenY, 1);

            let escala = 1;
            if (anchoFigura > 0 && altoFigura > 0) {
                escala = Math.min(areaUtilX / anchoFigura, areaUtilY / altoFigura);
            } else if (anchoFigura > 0) {
                escala = areaUtilX / anchoFigura;
            } else if (altoFigura > 0) {
                escala = areaUtilY / altoFigura;
            }

            const offsetX = anchoFigura > 0 ? (ancho - anchoFigura * escala) / 2 : ancho / 2;
            const offsetY = altoFigura > 0 ? (alto - altoFigura * escala) / 2 : alto / 2;

            //convertimos a pixeles para poder plasmarla
            posiciones = new Array(cuerposCelestes.length).fill(null);
            for (let i = 0; i < puntos.length; i++) {
                if (puntos[i]) {
                    posiciones[i] = {
                        x: Number((offsetX + (puntos[i].x - xMin) * escala).toFixed(2)),
                        y: Number((offsetY + (puntos[i].y - yMin) * escala).toFixed(2))
                    };
                }
            }
        }
    }
    return posiciones;
}

function dibujarFormaConstelacion(constelacionData) {
    const ancho = 600;
    const alto = 440;
    const cuerpos = constelacionData.cuerposCelestes;
    const lineas = constelacionData.lineas;

    const estadoColocadas = constelacionData.colocadas;

    const posiciones = devolverValoresProyectarCuerpos(cuerpos, constelacionData.posicion, ancho, alto, 80, 45);
    let svg = '';
    if (posiciones.length > 0) {


        //inicializamos la etiqueta svg
        svg = '<svg viewBox="0 0 ' + ancho + ' ' + alto + '" width="100%" height="100%">';

        // pinta las lineas de la coordenada como iran unidas como es un array , el origen que es pos[0] y el final que es pos[1]
        for (let i = 0; i < lineas.length; i++) {
            const par = lineas[i];
            const origen = par[0];
            const destino = par[1];
            if (posiciones[origen] && posiciones[destino]) {
                const listoOrigen = !cuerpos[origen].esPrincipal || estadoColocadas[origen] === true;
                const listoDestino = !cuerpos[destino].esPrincipal || estadoColocadas[destino] === true;

                if (listoOrigen && listoDestino) {
                    svg += '<line x1="' + posiciones[origen].x + '" y1="' + posiciones[origen].y + '"'
                        + ' x2="' + posiciones[destino].x + '" y2="' + posiciones[destino].y + '"'
                        + ' stroke="#e8cf8a" stroke-width="1.6" opacity="0.9"/>';
                } else {
                    svg += '<line x1="' + posiciones[origen].x + '" y1="' + posiciones[origen].y + '"'
                        + ' x2="' + posiciones[destino].x + '" y2="' + posiciones[destino].y + '"'
                        + ' stroke="#3a4468" stroke-width="1" opacity="0.5" stroke-dasharray="3 4"/>';
                }
            }
        }

        // 2. Puntos / estrellas en sus posiciones proyectadas
          const RADIO_ORBE = 13;       // la mitad de los 26px del .orb
        const MARGEN_ACIERTO = 8;  
        for (let i = 0; i < cuerpos.length; i++) {
            if (posiciones[i]) {

                const cuerpo = cuerpos[i];
                const x = posiciones[i].x;
                const y = posiciones[i].y;
                const tamano = radio(cuerpo.magnitud);
                const radioHueco = Math.max(tamano, RADIO_ORBE) + 6;

                // Dibujamos las estrellas secundarias fijas como punto
                if (!cuerpo.esPrincipal) {
                    svg += '<circle cx="' + x + '" cy="' + y + '" r="' + Math.max(tamano * 0.55, 2) + '"'
                        + ' fill="#cfd8f5" opacity="0.8"/>';

                } else {

                    // dibujamos las estrellas principales con puntos  y un circulo grande
                    svg += '<g class="node" data-i="' + i + '" data-id="' + (cuerpo.id || "") + '" style="cursor:pointer">';
                    if (estadoColocadas[i] === true) {
                        const colorEstrella = colorCuerpoCeleste(cuerpo.temperatura) || "#ffffff";
                        svg += '<circle cx="' + x + '" cy="' + y + '" r="' + tamano + '" fill="' + colorEstrella + '"/>';
                        svg += '<text x="' + (x + tamano + 10) + '" y="' + (y + 3) + '" fill="#e8ecff" font-size="12">'
                            + (cuerpo.nombre || "") + '</text>';
                    } else {
                        // Zona invisible más grande: también acepta el orbe si llega solo a medias
                        svg += '<circle cx="' + x + '" cy="' + y + '" r="' + (radioHueco + MARGEN_ACIERTO) + '"'
                            + ' fill="transparent" stroke="none" pointer-events="all"/>';
                        // Círculo punteado visible
                        svg += '<circle class="hueco" cx="' + x + '" cy="' + y + '" r="' + radioHueco + '"'
                            + ' fill="transparent" stroke="#aab8e8" stroke-dasharray="3 3"/>';
                        svg += '<circle cx="' + x + '" cy="' + y + '" r="2.5" fill="#aab8e8"/>';
                    }
                    svg += '</g>';
                }
            }
        }
        svg += '</svg>';
    }
    return svg;
}

let intentos = 0, errores = 0, ayudas = 0, completada = false;;

const CLAVE_GUARDADO = "constelaciones_guardadas";
let guardadas = JSON.parse(localStorage.getItem(CLAVE_GUARDADO) || "{}");

function mostrarPistas(indiceI, cont, constelacion) {
    const target = constelacion || constelacionesData[indiceActual];
    const cuerpoCeleste = target ? target.cuerposCelestes[indiceI] : null;
    const contenedorPistas = cuerpoCeleste ? target.elementoDOM.querySelector(".fb") : null;

    if (contenedorPistas) {

        const elementoPrincipal = cuerpoCeleste.elementoPrincipal;
        const elementoSecundario = cuerpoCeleste.elementoSecundario;
        const elementoTerciario = cuerpoCeleste.elementoTerciario;
        const descubrio = cuerpoCeleste.descubridor;
        const fechaDescubierta = cuerpoCeleste.anyoDescubierto;

        const valores = valoresElementoAlquimico(elementoPrincipal);

        const paso = ((cont - 1) % 5) + 1;

        if (paso === 1) {
            contenedorPistas.innerHTML =
                `<h2>Pista</h2>
             <span class="texto">Su elemento principal y secundario son: ${elementoPrincipal} -- ${elementoSecundario}</span>`;
        } else if (paso === 2) {
            contenedorPistas.innerHTML =
                `<h2>Pista</h2>
             <span class="texto">Fue descubierto por: ${descubrio} en el año ${fechaDescubierta}</span>`;

        } else if (paso === 3) {
            contenedorPistas.innerHTML =
                `<h2>Pista</h2>
             <span class="texto">Su temperatura es: ${cuerpoCeleste.temperatura} y su elemento Alquímico es: ${valores[2]}</span>`;
        } else if (paso === 4) {
            contenedorPistas.innerHTML =
                `<h2>Pista</h2>
             <span class="texto">Su elemento terciario y principal son: ${elementoTerciario} -- ${elementoPrincipal}</span>`;
        } else if (paso === 5) {
            contenedorPistas.innerHTML =
                `<h2>Pista</h2>
             <span class="texto">Su elemento secundario y terciario son: ${elementoSecundario} -- ${elementoTerciario}</span>`;
        }
    }
}

function comprobarVictoria(totalPrincipales) {
    let victoria = false;
    const cardConstelacionData = constelacionesData[indiceActual];

    if (cardConstelacionData && Object.keys(cardConstelacionData.colocadas).length === totalPrincipales) {
        const descripcionMitologica = cardConstelacionData.descripcionMitologica;

        // Copia serializable (sin referencias al DOM)
        guardadas[cardConstelacionData.id] = {
            id: cardConstelacionData.id,
            nombre: cardConstelacionData.nombre,
            descripcionMitologica: descripcionMitologica,
            posicion: cardConstelacionData.posicion,
            lineas: cardConstelacionData.lineas,
            cuerposCelestes: cardConstelacionData.cuerposCelestes.map(function (c) {
                return {
                    id: c.id,
                    nombre: c.nombre,
                    temperatura: c.temperatura,
                    declinacion: c.declinacion,
                    ascension: c.ascension,
                    magnitud: c.magnitud,
                    esPrincipal: c.esPrincipal,
                    elementos: c.elementos,
                    anyoDescubierto: c.anyoDescubierto,
                    descubridor: c.descubridor
                };
            })
        };

        if (cardConstelacionData.elementoDOM) {
            cardConstelacionData.elementoDOM.dataset.completada = "true";
        }

        try {
            localStorage.setItem(CLAVE_GUARDADO, JSON.stringify(guardadas));
        } catch (error) {
            console.error("Error al guardar:", error);
        }

        const contenedorPistas = cardConstelacionData.elementoDOM ? cardConstelacionData.elementoDOM.querySelector(".fb") : document.querySelector(".fb");
        if (contenedorPistas) {
            const textoHDos = document.createElement('h2');
            const textoP = document.createElement('p');
            textoHDos.textContent = 'Sabías que:';
            textoP.textContent = `${descripcionMitologica}`;
            contenedorPistas.replaceChildren(textoHDos, textoP);
        }

        const btnNext = cardConstelacionData.elementoDOM
            ? cardConstelacionData.elementoDOM.querySelector(".next")
            : document.querySelector(".next");

        if (btnNext) {
            btnNext.disabled = false;

            btnNext.addEventListener('click', async function () {
                btnNext.disabled = true; // Evita doble clic mientras responde fetch
                cardConstelacionData.elementoDOM.style.display = "none";
                indiceActual++;

                if (indiceActual < constelacionesData.length) {
                    const constelacionData = constelacionesData[indiceActual];
                    constelacionData.elementoDOM.style.display = "";

                    // Extraemos el id_nivel de la nueva constelación
                    const nivelEl = constelacionData.elementoDOM.querySelector('.sub .texto[data-id]');
                    const nuevoNivelId = nivelEl ? nivelEl.dataset.id : null;

                    await iniciarSesionNivel(nuevoNivelId);
                    renderizarConstelacion(constelacionData);
                } else {
                    const lista = document.getElementById("lista-constelaciones");
                    if (lista) {
                        lista.innerHTML = "<div class='panel'><h2>¡Enhorabuena!</h2><p>Has completado todas las constelaciones.</p></div>";
                    }
                }
            }, { once: true });

        }
        victoria = true;
    }
    return victoria;
}

function renderizarConstelacion(constelacionData) {

    const cardDibujoConstelacion = constelacionData.elementoDOM.querySelector(".sky");
    const cardDibujoCuerpoCeleste = constelacionData.elementoDOM.querySelector(".fb");

    //inserto la propiedad colocadas
    if (!constelacionData.colocadas) {
        constelacionData.colocadas = {};
    }

    cardDibujoConstelacion.innerHTML = dibujarFormaConstelacion(constelacionData);

    const totalPrincipales = constelacionData.cuerposCelestes.filter(c => c.esPrincipal).length;
    const puntos = cardDibujoConstelacion.querySelectorAll(".node");
    let cont = 0;

    for (const nodo of puntos) {
        const indiceNodo = Number(nodo.dataset.i);

        if (!constelacionData.colocadas[indiceNodo]) {

            nodo.ondragover = function (e) {
                e.preventDefault();
            };

            nodo.ondrop = function (e) {
                intentos++;
                e.preventDefault();

                //recuperamos el indice guardado al crear la card de cuerpo celeste
                const indiceCardCuerpoCeleste = e.dataTransfer.getData("text/plain");
                if (indiceCardCuerpoCeleste !== "") {
                    const indiceCuerpoCeleste = Number(indiceCardCuerpoCeleste);

                    if (indiceCuerpoCeleste === indiceNodo) {

                        constelacionData.colocadas[indiceNodo] = true;
                        const cuerpoDOM = constelacionData.cuerposCelestes[indiceCuerpoCeleste].elementoDOM;

                        //usamos closets para poder subir hasta la card principal
                        const tarjeta = cuerpoDOM.closest(".card_cuerpo_celeste");
                        tarjeta.style.display = "none"; // Ocultar en lugar de .remove()

                        //actualiza la constelacion y vuelve a dibujar lo que falta completar
                        renderizarConstelacion(constelacionData);

                        if (cardDibujoCuerpoCeleste) {
                            const textoHDos = document.createElement('h2');
                            const textoP = document.createElement('p');
                            textoHDos.textContent = 'Genial';
                            textoP.textContent = '¡Vamos a por otra!';
                            cardDibujoCuerpoCeleste.replaceChildren(textoHDos, textoP);
                        }

                        const gano = comprobarVictoria(totalPrincipales);

                        constelacionData.elementoDOM.querySelectorAll(".final-victoria").forEach((el) => {
                            el.hidden = gano;
                        });

                        // Al completar la constelación, vuelven a aparecer todas las tarjetas
                        if (gano) {
                            completada = true;
                            enviarAvisoSesion();
                        }

                    } else if (cardDibujoCuerpoCeleste) {
                        cardDibujoCuerpoCeleste.innerHTML = "<h2>Ups</h2><p>Esa estrella no va ahí. ¡Prueba con otra!</p>";
                        errores++;
                    }
                }
            };
            nodo.addEventListener('click', function () {
                cont++;
                ayudas++;
                const puntoSeleccionado = cardDibujoConstelacion.querySelector(".node.seleccionado");
                if (puntoSeleccionado !== null) {
                    puntoSeleccionado.classList.remove("seleccionado");
                }

                nodo.classList.add("seleccionado");
                mostrarPistas(indiceNodo, cont, constelacionData);
            });
        }
    }
}

const nombresElementosAlquimicos = [];

function dibujarElementosAlquimicos(nombresElementosAlquimicos) {

    const cardElementoAlquimico = document.querySelectorAll('.elemento_alquimico');
    cardElementoAlquimico.forEach(function (elementAlquimico) {

        const nombre = elementAlquimico.dataset.nombre;
        nombresElementosAlquimicos.push(nombre);

        const colorDibujo = colorDibujoElementosAlquimico(nombre);
        const color = colorDibujo[0];
        const dibujo = colorDibujo[1];

        const textoSpan = document.createElement('span');
        textoSpan.textContent = `${nombre}`;

        if (color && dibujo) {
            elementAlquimico.innerHTML = `
             <svg class="elemento-icono" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="4" style="color: ${color};">
              ${dibujo}
             </svg> `;
        }
        elementAlquimico.appendChild(textoSpan);

    });

}

dibujarElementosAlquimicos(nombresElementosAlquimicos);

const constelacionesData = [];

function mostrarConstelacion(constelacionesData) {

    const constelacionesItems = document.querySelectorAll('.constelacion-item');

    constelacionesItems.forEach(function (constelacionItem) {
        const idConstelacion = constelacionItem.dataset.id;
        const nombreConstelacion = constelacionItem.dataset.nombre;
        const indiceConstelacion = Number(constelacionItem.dataset.indice);
        const descripcionMitologica = constelacionItem.dataset.descripcionMitologica;
        const cuerposDeConstelacion = [];
        const cuerposCelestes = constelacionItem.querySelectorAll('.cuerpo_celeste');

        let cuerpoAbierto = null;
        mostrarCuerpoCeleste(cuerposCelestes);

        const datosCoord = buscarDatosCoordenadas(nombreConstelacion);

        const objetoConstelacion = {
            id: idConstelacion,
            nombre: nombreConstelacion,
            indice: indiceConstelacion,
            descripcionMitologica: descripcionMitologica,
            posicion: datosCoord ? datosCoord.posicion : null,
            lineas: datosCoord ? datosCoord.lineas : [],
            cuerposCelestes: cuerposDeConstelacion,
            elementoDOM: constelacionItem
        };

        constelacionesData.push(objetoConstelacion);

        function mostrarCuerpoCeleste(cuerposCelestes) {
            cuerposCelestes.forEach(function (cuerpoCeleste) {

                const temperatura = Number(cuerpoCeleste.dataset.temperatura);
                const declinacion = Number(cuerpoCeleste.dataset.declinacion);
                const ascension = Number(cuerpoCeleste.dataset.ascension);
                const magnitud = Number(cuerpoCeleste.dataset.magnitud);
                const anyoDescubierto = cuerpoCeleste.dataset.anyodescubierto;
                const descubridor = cuerpoCeleste.dataset.descubridor;
                const nombre = cuerpoCeleste.dataset.nombre;
                const idCuerpoCeleste = cuerpoCeleste.dataset.id;

                const esPrincipal = esCuerpoCelestePrincipal(temperatura);
                const cardCuerpoCeleste = cuerpoCeleste.closest('.card_cuerpo_celeste');

                let elementosQuimicos = [];
                if (cuerpoCeleste.dataset.elementos) {
                    elementosQuimicos = JSON.parse(cuerpoCeleste.dataset.elementos);
                }
                const quimicos = obtenerElementosPorOrden(elementosQuimicos);
                const indicePosicion = cuerposDeConstelacion.length;
                cuerposDeConstelacion.push({
                    id: idCuerpoCeleste,
                    nombre: nombre,
                    temperatura: temperatura,
                    declinacion: declinacion,
                    ascension: ascension,
                    magnitud: magnitud,
                    esPrincipal: esPrincipal,
                    elementoPrincipal: quimicos.principal,
                    elementoSecundario: quimicos.secundario,
                    elementoTerciario: quimicos.terciario,
                    elementos: elementosQuimicos,
                    anyoDescubierto: anyoDescubierto,   // NUEVO
                    descubridor: descubridor,
                    elementoDOM: cuerpoCeleste
                });

                if (esPrincipal) {
                    const orb = cuerpoCeleste.querySelector('.orb');

                    // La card ya no se arrastra; solo el orbe
                    cardCuerpoCeleste.draggable = false;
                    orb.draggable = true;

                    orb.ondragstart = function (e) {
                        e.dataTransfer.setData("text/plain", String(indicePosicion));
                        e.dataTransfer.effectAllowed = "move";

                        // Imagen fantasma: una copia del orbe, fuera de pantalla
                        const fantasma = orb.cloneNode(true);
                        fantasma.style.position = 'fixed';
                        fantasma.style.top = '-100px';
                        fantasma.style.left = '-100px';
                        fantasma.style.width = '26px';    // fuera de la card el .orb pierde su ancho
                        fantasma.style.height = '26px';
                        document.body.appendChild(fantasma);
                        e.dataTransfer.setDragImage(fantasma, 13, 13);
                        setTimeout(function () { fantasma.remove(); }, 0);

                        cardCuerpoCeleste.classList.add('arrastrando');
                    };

                    orb.ondragend = function () {
                        cardCuerpoCeleste.classList.remove('arrastrando');
                    };

                    const temperaturaColor = colorCuerpoCeleste(temperatura);
                    orb.style.setProperty('--c', temperaturaColor);

                    mostrarInfoCuerpoCeleste(cuerpoCeleste, quimicos, nombre, temperatura, anyoDescubierto, descubridor);
                } else {
                    cardCuerpoCeleste.style.display = 'none';

                }
            });
        }
        function obtenerElementosPorOrden(elementosQuimicos) {
            const resultado = { principal: "", secundario: "", terciario: "" };

            elementosQuimicos.forEach(function (elementoQuimico) {
                const orden = elementoQuimico.pivot ? Number(elementoQuimico.pivot.orden) : null;

                if (orden === 1) {
                    resultado.principal = elementoQuimico.nombre;

                } else if (orden === 2) {
                    resultado.secundario = elementoQuimico.nombre;
                } else if (orden === 3) {
                    resultado.terciario = elementoQuimico.nombre;
                }
            });
            return resultado;
        }
        function mostrarInfoCuerpoCeleste(cuerpoCeleste, quimicos, nombre, temperatura, anyoDescubierto, descubridor) {

            const valor = valoresElementoAlquimico(quimicos.principal);
            const info = cuerpoCeleste.querySelector('.small');
            const nombrehTres = document.createElement('h3');
            const temperaturahTres = document.createElement('h3');
            const principalhTres = document.createElement('h3');

            nombrehTres.textContent = `${nombre}`;
            temperaturahTres.textContent = `${temperatura}`;
            principalhTres.textContent = `${quimicos.principal}`;
            info.innerHTML = `<svg viewBox="0 0 100 100" width="50" height="50" stroke="currentColor" style='color:${valor[0]}' fill="none" stroke-width="6">${valor[1] || ""}</svg>`;

            info.appendChild(nombrehTres);
            info.appendChild(temperaturahTres);
            info.appendChild(principalhTres);

            let abierto = false;

            cuerpoCeleste.addEventListener('click', function () {
                const infoExtra = cuerpoCeleste.querySelector('.info-extra');

                const datosExtraPrincipal = document.createElement('p');
                const datosExtraSecundario = document.createElement('p');
                const datosExtraTerciario = document.createElement('p');
                const datosExtraFecha = document.createElement('p');

                if (abierto) {
                    infoExtra.innerHTML = '';
                    abierto = false;
                    if (cuerpoAbierto === cuerpoCeleste) {
                        cuerpoAbierto = null;
                    }

                } else if (cuerpoAbierto === null || cuerpoAbierto === cuerpoCeleste) {

                    datosExtraPrincipal.textContent = `Principal: ${quimicos.principal}`;
                    datosExtraSecundario.textContent = `Secundario: ${quimicos.secundario}`;
                    datosExtraTerciario.textContent = `Terciario: ${quimicos.terciario}`;
                    datosExtraFecha.textContent = `Descubierto en: ${anyoDescubierto} d.c por ${descubridor}`;

                    infoExtra.replaceChildren(datosExtraPrincipal, datosExtraSecundario, datosExtraTerciario, datosExtraFecha);
                    abierto = true;
                    cuerpoAbierto = cuerpoCeleste;
                }
            });
        }
    });
}

mostrarConstelacion(constelacionesData);

let indiceActual = 0;

constelacionesData.forEach((constelacion, index) => {
    constelacion.elementoDOM.style.display = (index === indiceActual) ? "" : "none";
});

if (constelacionesData.length > 0) {
    renderizarConstelacion(constelacionesData[indiceActual]);
}

//inventario de constelaciones completadas
function obtenerRutaImagen(datos, id) {
    if (datos.nombre) {
        const nombreArchivo = datos.nombre
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "") // Quita tildes ("Orión" -> "orion")
            .replace(/\s+/g, "");            // Quita espacios ("Osa Mayor" -> "osamayor")

        return `/images/constelacion/${nombreArchivo}.png`;
    }

    // Respaldo por ID por si algún registro no tuviera nombre
    const imagenesPorId = {
        "1": "casiopea.png",
        "2": "leo.png",
        "3": "orion.png",
        "4": "osamayor.png"
    };

    return `/images/constelacion/${imagenesPorId[id] || ""}`;
}

function cargarInventario() {
    const lista = document.getElementById("lista");

    if (lista) {
        let guardadas = {};
        try {
            guardadas = JSON.parse(localStorage.getItem(CLAVE_GUARDADO)) || {};
        } catch (error) {
            console.error("Error al leer el inventario:", error);
        }

        lista.innerHTML = "";

        Object.keys(guardadas).forEach((id) => {
            const datos = guardadas[id];
            const nombre = datos.nombre || "Constelación " + id;

            const titulo = document.createElement("h3");
            titulo.textContent = nombre;

            const imagen = document.createElement("img");
            imagen.src = obtenerRutaImagen(datos, id);
            imagen.alt = nombre;

            const contenedorImg = document.createElement("div");
            contenedorImg.className = "inv-imagen";
            contenedorImg.appendChild(imagen);

            const card = document.createElement("div");
            card.className = "panel inv-card";
            card.append(titulo, contenedorImg);

            lista.appendChild(card);
        });
    }
}

document.addEventListener("DOMContentLoaded", cargarInventario);

const raiz = document.querySelector('#lista-constelaciones');
const csrf = document.querySelector('meta[name="csrf-token"]')?.content ?? '';

let sesionId = raiz?.dataset.sesion || null;
const juegoId = Number(raiz?.dataset.juegoId || 4);
const urlIniciar = raiz?.dataset.sesionIniciar;
const urlAviso = raiz?.dataset.sesionAviso;


function enviarAvisoSesion() {
    if (!sesionId || !urlAviso) {
        console.warn('Falta data-sesion o data-sesion-aviso en #lista-constelaciones');
        return;
    }

    return fetch(urlAviso.replace('__ID__', sesionId), {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'X-CSRF-TOKEN': csrf,
            'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify({
            intentos,
            errores,
            ayudas,
            completada,
        }),
        keepalive: true,
    }).catch((err) => console.error('Error guardando sesión:', err));
}

async function iniciarSesionNivel(nivelId) {
    if (!urlIniciar) {
        console.warn('Falta data-sesion-iniciar en #lista-constelaciones');
        return;
    }

    try {
        const res = await fetch(urlIniciar, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'X-CSRF-TOKEN': csrf,
                'X-Requested-With': 'XMLHttpRequest',
            },
            body: JSON.stringify({
                id_juego: juegoId,
                id_nivel: nivelId ? Number(nivelId) : null,
            }),
        });

        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const data = await res.json();
        sesionId = data.id;
        if (raiz) raiz.dataset.sesion = sesionId;

        // Reiniciamos contadores para el nuevo nivel
        intentos = 0;
        errores = 0;
        ayudas = 0;
        completada = false;
    } catch (err) {
        console.error('Error iniciando sesión para el siguiente nivel:', err);
    }
}

setInterval(() => {
    if (sesionId && !document.hidden) enviarAvisoSesion();
}, 60000);

addEventListener('pagehide', () => {
    if (sesionId) enviarAvisoSesion();
});

document.addEventListener('visibilitychange', () => {
    if (sesionId && document.hidden) enviarAvisoSesion();
});

document.addEventListener('DOMContentLoaded', () => {
    const botonJugar = document.getElementById('jugar');
    const botonInventario = document.getElementById('inventario');

    if (!botonJugar || !botonInventario) return;

    const rutaActual = window.location.pathname.replace(/\/+$/, ''); // limpia barra final si la hay
    const enInventario = rutaActual.endsWith('/inventario');
    const botonActivo = enInventario ? botonInventario : botonJugar;

    botonActivo.classList.add('on');
    botonActivo.disabled = true;

    [botonJugar, botonInventario].forEach(boton => {
        boton.addEventListener('click', () => {
            if (boton.dataset.url) {
                botonJugar.disabled = true;
                botonInventario.disabled = true;
                window.location.href = boton.dataset.url;
            }
        });
    });
});

// Autoscroll dentro de la caja de cuerpos celestes mientras se arrastra una card
const ZONA_SCROLL = 60;       // px desde el borde de la caja donde empieza a desplazarse
const VELOCIDAD_SCROLL = 12;  // px por cada evento dragover

let cajaArrastre = null;

document.addEventListener('dragstart', function (e) {
    const tarjeta = e.target.closest ? e.target.closest('.card_cuerpo_celeste') : null;
    cajaArrastre = tarjeta ? tarjeta.closest('.cuerpos_celestes') : null;   // <- la línea cambiada
});

document.addEventListener('dragend', function () {
    cajaArrastre = null;
});

document.addEventListener('dragover', function (e) {
    if (cajaArrastre) {
        const caja = cajaArrastre.getBoundingClientRect();
        const dentro = e.clientX >= caja.left && e.clientX <= caja.right
            && e.clientY >= caja.top && e.clientY <= caja.bottom;

        if (dentro) {
            if (e.clientY < caja.top + ZONA_SCROLL) {
                cajaArrastre.scrollTop -= VELOCIDAD_SCROLL;
            } else if (e.clientY > caja.bottom - ZONA_SCROLL) {
                cajaArrastre.scrollTop += VELOCIDAD_SCROLL;
            }
        }
    }
});