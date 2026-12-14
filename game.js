const canvas = document.getElementById("juego");
const ctx = canvas.getContext("2d");
ctx.imageSmoothingEnabled = false;

const SPRITE_SRC = "assets/ellacaminar.png?v=49";
const FONDO_ESTACION_SRC = "assets/estacion.png";
const METRO_SPRITE_SRC = "assets/metro.png";
const FONDO_PASILLO_SRC = "assets/pasillo.png";
const FONDO_SUBIDA_SRC = "assets/subida.png";
const FONDO_METRO3_SRC = "assets/metro3.png";

const H_CAMINA_SRC = "assets/Hcamina.png?v=49";
const ABRAZO_SRC = "assets/abrazo.png?v=49";

const MUSICA_SRC = "assets/musica.mp3";
const MENU_MUSICA_SRC = "assets/menu.mp3";
const FOTOS_MUSICA_SRC = "assets/fotos.mp3";
const CARTA_MUSICA_SRC = "assets/carta.mp3";
const CLICK_SONIDO_SRC = "assets/click.mp3";

const FRAME_H = 32;
const TOTAL_FRAMES = 5;

const H_CAMINA_FRAMES = TOTAL_FRAMES;
const ABRAZO_FRAMES = 5;

const ESCALA_ORIGINAL = 2.0;

// Cambia a true si quieres ver las coordenadas en pantalla
const MODO_MEDICION = false;

// Tamaño de bloque para que la viñeta cierre en píxeles
const TAMANO_PIXEL_VINETA = 6;

// Factor de proporción respecto al alto base de 180px
const FACTOR_ALTO = canvas.height / 180;

// --- CONFIGURACIÓN POR GRUPO DE ESCENARIOS ---
const CONFIG_ESCENARIOS = {
  0: { escala: 0.95 * FACTOR_ALTO, velMax: 0.062, accel: 0.00055, duracionFrame: 145, sueloY: Math.round(114 * FACTOR_ALTO) },
  1: { escala: 1.50 * FACTOR_ALTO, velMax: 0.080, accel: 0.00070, duracionFrame: 130, sueloY: Math.round(162 * FACTOR_ALTO) },
  2: { escala: 1.35 * FACTOR_ALTO, velMax: 0.072, accel: 0.00065, duracionFrame: 135, sueloY: Math.round(158 * FACTOR_ALTO) },
  3: { escala: 1.15 * FACTOR_ALTO, velMax: 0.055, accel: 0.00050, duracionFrame: 155, sueloY: Math.round(150 * FACTOR_ALTO) }
};

const ESCALA_H_FACTOR = 1.05;

function obtenerCfgTramo(t) {
  return CONFIG_ESCENARIOS[t] || CONFIG_ESCENARIOS[1];
}

function obtenerEscalaTramo(t) {
  return obtenerCfgTramo(t).escala;
}

const OFFSET_PIES_SPRITE = Math.round(8 * FACTOR_ALTO);
const OFFSET_PIES_H = Math.round(8 * FACTOR_ALTO);

function cargarImagen(src) {
  const img = new Image();
  const estado = { img, cargada: false, error: false };
  img.onload = () => {
    estado.cargada = true;
  };
  img.onerror = () => {
    estado.error = true;
  };
  img.src = src;
  return estado;
}

const sprite = cargarImagen(SPRITE_SRC);
const fondoEstacion = cargarImagen(FONDO_ESTACION_SRC);
const metroSprite = cargarImagen(METRO_SPRITE_SRC);
const fondoPasillo = cargarImagen(FONDO_PASILLO_SRC);
const fondoSubida = cargarImagen(FONDO_SUBIDA_SRC);
const fondoMetro3 = cargarImagen(FONDO_METRO3_SRC);
const hCaminaSprite = cargarImagen(H_CAMINA_SRC);
const abrazoSprite = cargarImagen(ABRAZO_SRC);

// --- GALERÍA DE FOTOS (CARRUSEL SIN FILTRO DE PÍXELES) ---
// focoY: 0.0 = arriba, 0.5 = centro, 1.0 = abajo del recorte disponible
const FOTOS_GALERIA = [
  { src: "assets/3marzo.png", etiqueta: "3 de marzo", focoX: 0.5, focoY: 0.35 },
  { src: "assets/20abril.png", etiqueta: "20 de abril", focoX: 0.5, focoY: 0.35 },
  { src: "assets/26mayo.png", etiqueta: "26 de mayo", focoX: 0.5, focoY: 0.40 },
  { src: "assets/27junio.png", etiqueta: "27 de junio", focoX: 0.5, focoY: 0.42 },
  { src: "assets/25julio.png", etiqueta: "25 de julio", focoX: 0.5, focoY: 0.90 },
  { src: "assets/29agosto.png", etiqueta: "29 de agosto", focoX: 0.5, focoY: 0.42 },
  { src: "assets/1septiembre.png", etiqueta: "1 de septiembre", focoX: 0.5, focoY: 0.32 },
  { src: "assets/31octubre.png", etiqueta: "31 de octubre", focoX: 0.5, focoY: 0.35 },
  { src: "assets/21noviembre.png", etiqueta: "21 de noviembre", focoX: 0.5, focoY: 0.42 },
  { src: "assets/10diciembre.png", etiqueta: "10 de diciembre", focoX: 0.5, focoY: 0.38 }
].map((item) => ({
  ...item,
  estado: cargarImagen(item.src)
}));

let indiceFotoActual = 0;

// --- CONTENIDO DE LA CARTA ---
const CARTA_FECHA = "14 de Diciembre del 2026";
const CARTA_SALUDO = "Cariño mío,";
const CARTA_PARRAFOS = [
  "Hace cinco meses empezamos. Son 153 días (y contando) a tu lado, y hoy no concibo nada más ajeno a mí que una vida sin ti. Últimamente me ha rondado la inquietud por el futuro; Sé que somos jóvenes y que tenemos mucho camino por delante, pero a veces mi mente se adelanta y se queda atrapada en el peor escenario. Quiero construir contigo. Te quiero en mi mañana. Aunque estos últimos días la comunicación haya sido más escasa, eso no apaga ni un poco lo que siento. Las confusiones y los malentendidos aparecen, es cierto, pero no creo que definan lo nuestro; Prefiero verlos como parte de aprender a caminar juntos y sostenernos.",
  "Quiero que tengas presente lo mucho que te anhelo, te quiero y te deseo como nunca lo había sentido antes. Siento que encajo contigo y quiero ser un espacio seguro para ti. Me pesa la distancia y me cuesta no tenerte cerca, así que bésame, siénteme, roba mi aliento y quiéreme con mi mal temperamento. Ansío estar a la altura de lo que necesitas, llorar por lo que te hace llorar y ser esa canción que eliges poner cuando quieres sentirte bien, de esas que no quieres pausar. Préstame tus besos, prometo devolverlos todos.",
  "Dicen que hay encuentros que quiebran la rutina y te cambian el rumbo, y este es uno de ellos. Es curioso, lo sé; Mientras más te conozco, más olvido cómo era mi vida antes de ti, y a tu lado lo que antes me pesaba parece perder fuerza. A veces todavía me sorprende (y hasta me cuesta creer del todo) que esto sea real, que estemos compartiendo este lugar y esta historia. Nunca me había imaginado así, y mirarlo hoy me sigue asombrando. Dime, cariño, ¿qué pasa por tu mente si me besas? Déjame arder por toda la eternidad junto a ti."
];

let scrollCartaY = 0;
let maxScrollCartaY = 0;

// --- PROGRESO DE LAS 3 SECCIONES Y CARTEL FINAL ---
const seccionesCompletadas = {
  primeraCita: false,
  galeria: false,
  carta: false
};
const CARTEL_FINAL_TEXTO =
  "Te amo, María Ignacia. Me encantó cada día de estos cinco meses contigo, y ojalá vengan muchísimos más a tu lado.";

function todoCompletado() {
  return (
    seccionesCompletadas.primeraCita &&
    seccionesCompletadas.galeria &&
    seccionesCompletadas.carta
  );
}

// --- MÚSICA DE FONDO Y SONIDOS DE UI ---
// Mismo tono/volumen base para todas las músicas principales
const VOLUMEN_MUSICA_PRINCIPAL = 0.32;
const VOLUMEN_MUSICA = VOLUMEN_MUSICA_PRINCIPAL;
const VOLUMEN_MENU_MUSICA = VOLUMEN_MUSICA_PRINCIPAL;
const VOLUMEN_FOTOS_MUSICA = VOLUMEN_MUSICA_PRINCIPAL;
const VOLUMEN_CARTA_MUSICA = VOLUMEN_MUSICA_PRINCIPAL;
const VOLUMEN_CLICK = 0.14;

const musicaFondo = new Audio(MUSICA_SRC);
musicaFondo.loop = true;
musicaFondo.volume = VOLUMEN_MUSICA;

const musicaMenu = new Audio(MENU_MUSICA_SRC);
musicaMenu.loop = true;
musicaMenu.volume = VOLUMEN_MENU_MUSICA;

const musicaFotos = new Audio(FOTOS_MUSICA_SRC);
musicaFotos.loop = true;
musicaFotos.volume = VOLUMEN_FOTOS_MUSICA;

const musicaCarta = new Audio(CARTA_MUSICA_SRC);
musicaCarta.loop = true;
musicaCarta.volume = VOLUMEN_CARTA_MUSICA;

let musicaSilenciada = false;

function reproducirClick() {
  const sfx = new Audio(CLICK_SONIDO_SRC);
  sfx.volume = VOLUMEN_CLICK;
  sfx.muted = musicaSilenciada;
  sfx.play().catch(() => {});
}

function detenerOtrasMusicas(excepto = null) {
  const pistas = [musicaFondo, musicaMenu, musicaFotos, musicaCarta];
  for (const pista of pistas) {
    if (pista !== excepto) {
      pista.pause();
      pista.currentTime = 0;
    }
  }
}

function reproducirMusicaMenu() {
  detenerOtrasMusicas(musicaMenu);
  if (musicaSilenciada) return;
  musicaMenu.volume = VOLUMEN_MENU_MUSICA;
  musicaMenu.muted = false;
  musicaMenu.play().catch(() => {});
}

function reproducirMusicaFotos() {
  detenerOtrasMusicas(musicaFotos);
  if (musicaSilenciada) return;
  musicaFotos.volume = VOLUMEN_FOTOS_MUSICA;
  musicaFotos.muted = false;
  musicaFotos.play().catch(() => {});
}

function reproducirMusicaCarta() {
  detenerOtrasMusicas(musicaCarta);
  if (musicaSilenciada) return;
  musicaCarta.volume = VOLUMEN_CARTA_MUSICA;
  musicaCarta.muted = false;
  musicaCarta.play().catch(() => {});
}

function iniciarMusica() {
  detenerOtrasMusicas(musicaFondo);
  musicaFondo.currentTime = 0;
  musicaFondo.volume = VOLUMEN_MUSICA;
  musicaFondo.muted = musicaSilenciada;
  musicaFondo.play().catch(() => {});
}

function detenerMusicaAlTerminarJuego() {
  musicaFondo.pause();
  musicaFondo.currentTime = 0;
}

function alternarSilencioMusica() {
  musicaSilenciada = !musicaSilenciada;
  musicaFondo.muted = musicaSilenciada;
  musicaMenu.muted = musicaSilenciada;
  musicaFotos.muted = musicaSilenciada;
  musicaCarta.muted = musicaSilenciada;

  if (!musicaSilenciada) {
    if (pantallaActual === "juego") {
      musicaFondo.volume = VOLUMEN_MUSICA;
      musicaFondo.play().catch(() => {});
    } else if (pantallaActual === "galeria") {
      reproducirMusicaFotos();
    } else if (pantallaActual === "carta") {
      reproducirMusicaCarta();
    } else {
      reproducirMusicaMenu();
    }
  }
}

// --- ESTADO DE PANTALLA / UI Y TRANSICIONES ---
// "menu" | "juego" | "galeria" | "carta"
let pantallaActual = "menu";
let botonesUI = [];
let botonHoverId = null;
const escalasHoverBotones = {};
let tiempoAnimUI = 0;

// Transición pixelada entre pantallas
const DURACION_TRANSICION_MS = 420;
let transicionActiva = false;
let tiempoTransicion = 0;
let pantallaDestino = null;
let accionAlCambiarPantalla = null;
let cambioPantallaEjecutado = false;

// --- CORAZONES PIXELEADOS CAYENDO ---
const CANTIDAD_CORAZONES = 22;
const corazones = [];

function crearCorazon(aleatorioY = true) {
  const tamPixel = [1, 1.5, 2][Math.floor(Math.random() * 3)] * Math.max(0.85, FACTOR_ALTO * 0.85);
  return {
    x: Math.random() * canvas.width,
    y: aleatorioY ? Math.random() * canvas.height : -16 - Math.random() * 24,
    velY: (0.022 + Math.random() * 0.042) * Math.max(0.8, FACTOR_ALTO * 0.85),
    ampX: 3 + Math.random() * 7,
    freqX: 0.0018 + Math.random() * 0.0022,
    fase: Math.random() * Math.PI * 2,
    px: tamPixel
  };
}

for (let i = 0; i < CANTIDAD_CORAZONES; i++) {
  corazones.push(crearCorazon(true));
}

function actualizarCorazones(dt) {
  for (let i = 0; i < corazones.length; i++) {
    const c = corazones[i];
    c.y += c.velY * dt;
    c.fase += c.freqX * dt;
    if (c.y > canvas.height + 18) {
      corazones[i] = crearCorazon(false);
    }
  }
}

// Corazón pixel art simple de 7x6 (borde morado oscuro, rosa/rojo y destello blanco)
const MATRIZ_CORAZON = [
  ".##.##.",
  "#RR#RB#",
  "#RRRRR#",
  ".#RRR#.",
  "..#R#..",
  "...#..."
];

function dibujarCorazonPixel(x, y, px) {
  const s = Math.max(1, Math.round(px));
  const ox = Math.round(x - (MATRIZ_CORAZON[0].length * s) / 2);
  const oy = Math.round(y - (MATRIZ_CORAZON.length * s) / 2);

  for (let fila = 0; fila < MATRIZ_CORAZON.length; fila++) {
    const linea = MATRIZ_CORAZON[fila];
    for (let col = 0; col < linea.length; col++) {
      const ch = linea[col];
      if (ch === ".") continue;

      if (ch === "#") ctx.fillStyle = "#160626";
      else if (ch === "B") ctx.fillStyle = "#ffffff";
      else if (ch === "R") ctx.fillStyle = "#ec4899";

      ctx.fillRect(ox + col * s, oy + fila * s, s, s);
    }
  }
}

// --- FUENTE PIXEL ART EN MATRIZ 5x7 PARA EL TÍTULO ---
const GLIFOS_5X7 = {
  "5": ["#####", "#....", "####.", "....#", "....#", "#...#", ".###."],
  "M": ["#...#", "##.##", "#.#.#", "#...#", "#...#", "#...#", "#...#"],
  "E": ["#####", "#....", "#....", "####.", "#....", "#....", "#####"],
  "S": [".####", "#....", "#....", ".###.", "....#", "....#", "####."],
  ",": [".....", ".....", ".....", ".....", ".##..", ".##..", ".#..."],
  "A": [".###.", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"],
  "O": [".###.", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
  "R": ["####.", "#...#", "#...#", "####.", "#.#..", "#..#.", "#...#"],
  "C": [".###.", "#...#", "#....", "#....", "#....", "#...#", ".###."],
  "I": [".###.", "..#..", "..#..", "..#..", "..#..", "..#..", ".###."],
  " ": ["...", "...", "...", "...", "...", "...", "..."]
};

function dibujarTituloPixelIndie(texto, centroX, centroY, tamPixel, tiempoMs) {
  const p = Math.max(1, Math.round(tamPixel));
  const altoGlifo = 7 * p;
  const espacioLetra = p;
  const espacioPalabra = Math.round(2.5 * p);

  const letras = texto.split("");
  const anchos = letras.map((ch) => {
    if (ch === " ") return espacioPalabra;
    if (ch === ",") return p * 2 + espacioLetra;
    const g = GLIFOS_5X7[ch] || GLIFOS_5X7[" "];
    return g[0].length * p + espacioLetra;
  });
  const anchoTotal = anchos.reduce((acc, v) => acc + v, 0) - espacioLetra;

  const flotarY = Math.sin(tiempoMs * 0.0032) * (2.5 * FACTOR_ALTO);
  const inclinacion = Math.sin(tiempoMs * 0.0021) * 0.025;

  ctx.save();
  ctx.translate(Math.round(centroX), Math.round(centroY + flotarY));
  ctx.rotate(inclinacion);

  let cursorX = -anchoTotal / 2;
  const topY = -altoGlifo / 2;

  for (let i = 0; i < letras.length; i++) {
    const ch = letras[i];
    const pulsoLetra = Math.sin(tiempoMs * 0.005 + i * 0.55) * (1.2 * FACTOR_ALTO);

    if (ch !== " ") {
      const glifo = GLIFOS_5X7[ch];
      const cols = glifo[0].length;
      const filas = glifo.length;
      const lx = Math.round(cursorX);
      const ly = Math.round(topY + pulsoLetra);

      if (ch === ",") {
        ctx.fillStyle = "#140526";
        for (let f = 0; f < filas; f++) {
          for (let c = 0; c < cols; c++) {
            if (glifo[f][c] === "#") {
              ctx.fillRect(lx + c * p - 1, ly + f * p - 1, p + 2, p + 2);
            }
          }
        }
        ctx.fillStyle = "#fbcfe8";
        for (let f = 0; f < filas; f++) {
          for (let c = 0; c < cols; c++) {
            if (glifo[f][c] === "#") {
              ctx.fillRect(lx + c * p, ly + f * p, p, p);
            }
          }
        }
      } else {
        ctx.fillStyle = "#140526";
        for (let f = 0; f < filas; f++) {
          for (let c = 0; c < cols; c++) {
            if (glifo[f][c] === "#") {
              ctx.fillRect(lx + c * p - p, ly + f * p, p * 3, p * 3);
            }
          }
        }

        for (let f = 0; f < filas; f++) {
          for (let c = 0; c < cols; c++) {
            if (glifo[f][c] === "#") {
              let color = "#f9a8d4";
              if (f >= filas - 2) color = "#ec4899";
              else if (f === 0 || (f === 1 && c === 0)) color = "#ffffff";
              ctx.fillStyle = color;
              ctx.fillRect(lx + c * p, ly + f * p, p, p);
            }
          }
        }
      }
    }

    cursorX += anchos[i];
  }

  ctx.restore();
}

function dibujarFondoSinEstirar(estadoImg, colorRespaldo) {
  const targetW = canvas.width;
  const targetH = canvas.height;

  if (!estadoImg.cargada) {
    ctx.fillStyle = colorRespaldo;
    ctx.fillRect(0, 0, targetW, targetH);
    return;
  }

  const imgW = estadoImg.img.width;
  const imgH = estadoImg.img.height;
  const imgRatio = imgW / imgH;
  const targetRatio = targetW / targetH;

  let drawW, drawH, drawX, drawY;

  if (imgRatio > targetRatio) {
    drawH = targetH;
    drawW = Math.round(targetH * imgRatio);
    drawX = Math.floor((targetW - drawW) / 2);
    drawY = 0;
  } else {
    drawW = targetW;
    drawH = Math.round(targetW / imgRatio);
    drawX = 0;
    drawY = Math.floor((targetH - drawH) / 2);
  }

  ctx.drawImage(estadoImg.img, drawX, drawY, drawW, drawH);
}

function interpolar(x, x0, y0, x1, y1) {
  const r = Math.min(1, Math.max(0, (x - x0) / (x1 - x0)));
  return y0 + r * (y1 - y0);
}

let tramo = 0;

let posPieX = 235;
let pieY = CONFIG_ESCENARIOS[0].sueloY;
let vx = 0;
let dir = 1;
let frameIndex = 0;
let tiempoFrame = 0;

let ultimoClic = null;

// --- ESTADO DEL ENCUENTRO EN METRO3 (TRAMO 3) ---
const ESPERA_INICIO_H_MS = 1000;
const DURACION_SORPRESA_MS = 650;
const DURACION_FRAME_ABRAZO_MS = 200;
const DISTANCIA_ABRAZO = 34;

// --- CIERRE TIPO VIÑETA TRAS COMPLETAR EL ABRAZO ---
const ESPERA_POST_ABRAZO_MS = 2000;
const DURACION_CIERRE_VINETA_MS = 1100;
const ESPERA_NEGRO_ANTES_MENU_MS = 600;

let estadoEncuentro = "acercandose";
let tiempoEsperaH = 0;
let tiempoSorpresaH = 0;
let mostrarSorpresaH = false;
let hPosPieX = canvas.width - 20;
let hFrameIndex = 0;
let hTiempoFrame = 0;
let abrazoFrameIndex = 0;
let abrazoTiempoFrame = 0;
let abrazoCentroX = 185;

let tiempoPostAbrazo = 0;
let cerrandoVineta = false;
let tiempoVineta = 0;
let progresoVineta = 0;
let tiempoNegroFinal = 0;

// --- METRO ---
const TREN_W = Math.round(1000 * FACTOR_ALTO);
const TREN_H = Math.round(360 * FACTOR_ALTO);
const TREN_Y = Math.round(-89 * FACTOR_ALTO);

const cfgTrenInicial = {
  dir: -1,
  paradaX: Math.round(35 * FACTOR_ALTO),
  velEntra: 0.14,
  velSale: 0.18,
  esperaInicialMs: 2000,
  esperaMs: 1800
};

let estadoTren = "espera_inicial";
let tiempoEstadoTren = 0;
let trenX = canvas.width + 20;
let personajeVisible = false;

const teclas = { left: false, right: false };

function reiniciarPrimeraCita() {
  tramo = 0;
  posPieX = 235;
  pieY = CONFIG_ESCENARIOS[0].sueloY;
  vx = 0;
  dir = 1;
  frameIndex = 0;
  tiempoFrame = 0;

  estadoEncuentro = "acercandose";
  tiempoEsperaH = 0;
  tiempoSorpresaH = 0;
  mostrarSorpresaH = false;
  hPosPieX = canvas.width - 20;
  hFrameIndex = 0;
  hTiempoFrame = 0;
  abrazoFrameIndex = 0;
  abrazoTiempoFrame = 0;
  abrazoCentroX = 185;

  tiempoPostAbrazo = 0;
  cerrandoVineta = false;
  tiempoVineta = 0;
  progresoVineta = 0;
  tiempoNegroFinal = 0;

  estadoTren = "espera_inicial";
  tiempoEstadoTren = 0;
  trenX = canvas.width + 20;
  personajeVisible = false;

  teclas.left = false;
  teclas.right = false;
}

function iniciarTransicionPantalla(destino, onCambio = null) {
  if (destino === pantallaActual && !onCambio) return;
  transicionActiva = true;
  tiempoTransicion = 0;
  pantallaDestino = destino;
  accionAlCambiarPantalla = onCambio;
  cambioPantallaEjecutado = false;
  botonHoverId = null;
}

function actualizarTransicionPantalla(dt) {
  if (!transicionActiva) return;

  tiempoTransicion += dt;
  const mitad = DURACION_TRANSICION_MS * 0.5;

  if (!cambioPantallaEjecutado && tiempoTransicion >= mitad) {
    cambioPantallaEjecutado = true;
    if (accionAlCambiarPantalla) {
      accionAlCambiarPantalla();
    }
    if (pantallaDestino) {
      pantallaActual = pantallaDestino;
    }
  }

  if (tiempoTransicion >= DURACION_TRANSICION_MS) {
    transicionActiva = false;
    tiempoTransicion = 0;
    pantallaDestino = null;
    accionAlCambiarPantalla = null;
    cambioPantallaEjecutado = false;
  }
}

function dibujarTransicionPantalla() {
  if (!transicionActiva) return;

  const mitad = DURACION_TRANSICION_MS * 0.5;
  const intensidad = tiempoTransicion <= mitad
    ? tiempoTransicion / mitad
    : Math.max(0, 1 - (tiempoTransicion - mitad) / mitad);

  const px = 8;
  const cols = Math.ceil(canvas.width / px);
  const filas = Math.ceil(canvas.height / px);
  const maxDistancia = Math.hypot(cols / 2, filas / 2);
  const radioCobertura = intensidad * (maxDistancia + 2);

  ctx.save();
  for (let f = 0; f < filas; f++) {
    const dy = f + 0.5 - filas / 2;
    for (let c = 0; c < cols; c++) {
      const dx = c + 0.5 - cols / 2;
      const dist = Math.hypot(dx, dy);
      if (dist <= radioCobertura) {
        ctx.fillStyle = ((f + c) % 2 === 0) ? "#140526" : "#3b0764";
        ctx.fillRect(c * px, f * px, px, px);
      }
    }
  }
  ctx.restore();
}

function desplazarCarta(deltaPx) {
  scrollCartaY = Math.max(0, Math.min(maxScrollCartaY, scrollCartaY + deltaPx));
}

function ejecutarAccionBotonUI(id) {
  if (transicionActiva) return;

  const esBotonScrollCarta = id === "carta_arriba" || id === "carta_abajo";
  if (!esBotonScrollCarta) {
    reproducirClick();
  }

  if (id === "primera_cita") {
    iniciarTransicionPantalla("juego", () => {
      reiniciarPrimeraCita();
      iniciarMusica();
    });
  } else if (id === "galeria") {
    indiceFotoActual = 0;
    iniciarTransicionPantalla("galeria", () => {
      reproducirMusicaFotos();
    });
  } else if (id === "carta") {
    scrollCartaY = 0;
    iniciarTransicionPantalla("carta", () => {
      reproducirMusicaCarta();
    });
  } else if (id === "volver") {
    if (pantallaActual === "galeria") {
      seccionesCompletadas.galeria = true;
    } else if (pantallaActual === "carta") {
      seccionesCompletadas.carta = true;
    }
    iniciarTransicionPantalla("menu", () => {
      reproducirMusicaMenu();
    });
  } else if (id === "foto_prev") {
    indiceFotoActual = (indiceFotoActual - 1 + FOTOS_GALERIA.length) % FOTOS_GALERIA.length;
  } else if (id === "foto_next") {
    indiceFotoActual = (indiceFotoActual + 1) % FOTOS_GALERIA.length;
  } else if (id === "carta_arriba") {
    desplazarCarta(-Math.max(14, Math.round(18 * FACTOR_ALTO)));
  } else if (id === "carta_abajo") {
    desplazarCarta(Math.max(14, Math.round(18 * FACTOR_ALTO)));
  }
}

function puntoDentroDeBoton(x, y, btn) {
  return x >= btn.x && x <= btn.x + btn.w && y >= btn.y && y <= btn.y + btn.h;
}

window.addEventListener("keydown", (e) => {
  if (e.key === "m" || e.key === "M") {
    alternarSilencioMusica();
  }
  if (transicionActiva) return;

  if (pantallaActual === "galeria") {
    if (e.key === "ArrowLeft") {
      reproducirClick();
      indiceFotoActual = (indiceFotoActual - 1 + FOTOS_GALERIA.length) % FOTOS_GALERIA.length;
    } else if (e.key === "ArrowRight") {
      reproducirClick();
      indiceFotoActual = (indiceFotoActual + 1) % FOTOS_GALERIA.length;
    }
    return;
  }

  if (pantallaActual === "carta") {
    if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") {
      desplazarCarta(Math.max(12, Math.round(16 * FACTOR_ALTO)));
    } else if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
      desplazarCarta(-Math.max(12, Math.round(16 * FACTOR_ALTO)));
    }
    return;
  }

  if (pantallaActual !== "juego") return;

  if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") teclas.left = true;
  if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") teclas.right = true;
});

window.addEventListener("keyup", (e) => {
  if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") teclas.left = false;
  if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") teclas.right = false;
});

canvas.addEventListener("wheel", (e) => {
  if (pantallaActual !== "carta" || transicionActiva) return;
  e.preventDefault();
  const paso = Math.sign(e.deltaY) * Math.max(12, Math.round(16 * FACTOR_ALTO));
  desplazarCarta(paso);
}, { passive: false });

canvas.addEventListener("pointermove", (e) => {
  if (transicionActiva) {
    botonHoverId = null;
    canvas.style.cursor = "default";
    return;
  }

  const rect = canvas.getBoundingClientRect();
  const xCanvas = ((e.clientX - rect.left) / rect.width) * canvas.width;
  const yCanvas = ((e.clientY - rect.top) / rect.height) * canvas.height;

  let encontrado = null;
  if (pantallaActual !== "juego") {
    for (let i = botonesUI.length - 1; i >= 0; i--) {
      if (puntoDentroDeBoton(xCanvas, yCanvas, botonesUI[i])) {
        encontrado = botonesUI[i].id;
        break;
      }
    }
  }
  botonHoverId = encontrado;
  canvas.style.cursor = encontrado ? "pointer" : "default";
});

canvas.addEventListener("pointerleave", () => {
  botonHoverId = null;
  canvas.style.cursor = "default";
});

canvas.addEventListener("pointerdown", (e) => {
  if (transicionActiva) return;

  if (pantallaActual !== "juego" && !musicaSilenciada) {
    if (pantallaActual === "galeria" && musicaFotos.paused) {
      reproducirMusicaFotos();
    } else if (pantallaActual === "carta" && musicaCarta.paused) {
      reproducirMusicaCarta();
    } else if (pantallaActual !== "galeria" && pantallaActual !== "carta" && musicaMenu.paused) {
      reproducirMusicaMenu();
    }
  }

  const rect = canvas.getBoundingClientRect();
  const xCanvas = Math.round(((e.clientX - rect.left) / rect.width) * canvas.width);
  const yCanvas = Math.round(((e.clientY - rect.top) / rect.height) * canvas.height);

  if (MODO_MEDICION) {
    ultimoClic = { x: xCanvas, y: yCanvas };
  }

  if (pantallaActual !== "juego") {
    for (let i = botonesUI.length - 1; i >= 0; i--) {
      if (puntoDentroDeBoton(xCanvas, yCanvas, botonesUI[i])) {
        ejecutarAccionBotonUI(botonesUI[i].id);
        return;
      }
    }
    return;
  }

  if (!personajeVisible || estadoEncuentro === "abrazando") return;
  const relX = (e.clientX - rect.left) / rect.width;
  if (relX < 0.5) {
    teclas.left = true;
    teclas.right = false;
  } else {
    teclas.right = true;
    teclas.left = false;
  }
});

window.addEventListener("pointerup", () => {
  teclas.left = false;
  teclas.right = false;
});

const SUELO_PASILLO_Y = CONFIG_ESCENARIOS[1].sueloY;
const SUELO_SUPERFICIE_Y = CONFIG_ESCENARIOS[3].sueloY;

// Segmentos de la escalera en tramo 0 (de derecha a izquierda):
// Andén -> Subida 1 -> Descanso horizontal -> Subida 2 -> Salida izquierda
const RUTA_ESCALERA_T0 = [
  { xInicio: 169, xFin: 95, yInicio: CONFIG_ESCENARIOS[0].sueloY, yFin: 97 },
  { xInicio: 95,  xFin: 61, yInicio: 97, yFin: 97 },
  { xInicio: 61,  xFin: 2,  yInicio: 97, yFin: 81 }
];

function obtenerSueloY(t, px) {
  if (t === 0) {
    const yAnden = RUTA_ESCALERA_T0[0].yInicio;
    if (px >= RUTA_ESCALERA_T0[0].xInicio) return yAnden;

    for (const seg of RUTA_ESCALERA_T0) {
      if (px >= seg.xFin) {
        return interpolar(px, seg.xInicio, seg.yInicio, seg.xFin, seg.yFin);
      }
    }

    return RUTA_ESCALERA_T0[RUTA_ESCALERA_T0.length - 1].yFin;
  }

  if (t === 1) {
    return SUELO_PASILLO_Y;
  }

  if (t === 2) {
    const y0 = Math.round(158 * FACTOR_ALTO);
    const y1 = Math.round(138 * FACTOR_ALTO);
    const y2 = Math.round(106 * FACTOR_ALTO);
    const y3 = Math.round(74 * FACTOR_ALTO);

    if (px <= 36) return y0;
    if (px < 72) return interpolar(px, 36, y0, 72, y1);
    if (px < 128) return y1;
    if (px < 198) return interpolar(px, 128, y1, 198, y2);
    if (px < 252) return y2;
    if (px < 295) return interpolar(px, 252, y2, 295, y3);
    return y3;
  }

  return SUELO_SUPERFICIE_Y;
}

function actualizarTren(dt) {
  if (estadoTren === "espera_inicial") {
    tiempoEstadoTren += dt;
    if (tiempoEstadoTren >= cfgTrenInicial.esperaInicialMs) {
      estadoTren = "entrando";
      tiempoEstadoTren = 0;
    }
  } else if (estadoTren === "entrando") {
    trenX += cfgTrenInicial.dir * cfgTrenInicial.velEntra * dt;
    if (trenX <= cfgTrenInicial.paradaX) {
      trenX = cfgTrenInicial.paradaX;
      estadoTren = "detenido";
      tiempoEstadoTren = 0;
    }
  } else if (estadoTren === "detenido") {
    tiempoEstadoTren += dt;
    if (tiempoEstadoTren >= cfgTrenInicial.esperaMs) {
      estadoTren = "saliendo";
      tiempoEstadoTren = 0;
      personajeVisible = true;
    }
  } else if (estadoTren === "saliendo") {
    trenX += cfgTrenInicial.dir * cfgTrenInicial.velSale * dt;
    if (trenX < -TREN_W - 30) {
      estadoTren = "terminado";
      personajeVisible = true;
    }
  }
}

function actualizarEncuentroMetro3(dt) {
  if (tramo !== 3) return;

  if (estadoEncuentro === "acercandose") {
    if (tiempoEsperaH < ESPERA_INICIO_H_MS) {
      tiempoEsperaH += dt;
      hFrameIndex = 0;
      mostrarSorpresaH = false;
      return;
    }

    if (tiempoSorpresaH < DURACION_SORPRESA_MS) {
      tiempoSorpresaH += dt;
      mostrarSorpresaH = true;
      hFrameIndex = 0;
      return;
    }

    mostrarSorpresaH = false;

    const duracionFrameH = CONFIG_ESCENARIOS[3].duracionFrame;
    const velH = 0.045;
    const distanciaActual = Math.abs(hPosPieX - posPieX);

    if (distanciaActual > DISTANCIA_ABRAZO) {
      const paso = velH * dt;
      if (hPosPieX > posPieX) {
        hPosPieX = Math.max(posPieX + DISTANCIA_ABRAZO, hPosPieX - paso);
      } else {
        hPosPieX = Math.min(posPieX - DISTANCIA_ABRAZO, hPosPieX + paso);
      }

      hTiempoFrame += dt;
      if (hTiempoFrame >= duracionFrameH) {
        hTiempoFrame = 0;
        hFrameIndex = (hFrameIndex + 1) % H_CAMINA_FRAMES;
      }
    }

    if (Math.abs(hPosPieX - posPieX) <= DISTANCIA_ABRAZO) {
      abrazoCentroX = Math.round((posPieX + hPosPieX) / 2);
      estadoEncuentro = "abrazando";
      abrazoFrameIndex = 0;
      abrazoTiempoFrame = 0;
      tiempoPostAbrazo = 0;
      cerrandoVineta = false;
      tiempoVineta = 0;
      progresoVineta = 0;
      tiempoNegroFinal = 0;
      vx = 0;
      frameIndex = 0;
    }
  } else if (estadoEncuentro === "abrazando") {
    if (abrazoFrameIndex < ABRAZO_FRAMES - 1) {
      abrazoTiempoFrame += dt;
      if (abrazoTiempoFrame >= DURACION_FRAME_ABRAZO_MS) {
        abrazoTiempoFrame = 0;
        abrazoFrameIndex++;
      }
    } else if (!cerrandoVineta) {
      tiempoPostAbrazo += dt;
      if (tiempoPostAbrazo >= ESPERA_POST_ABRAZO_MS) {
        cerrandoVineta = true;
        tiempoVineta = 0;
      }
    } else if (progresoVineta < 1) {
      tiempoVineta = Math.min(DURACION_CIERRE_VINETA_MS, tiempoVineta + dt);
      progresoVineta = tiempoVineta / DURACION_CIERRE_VINETA_MS;
      musicaFondo.volume = Math.max(0, VOLUMEN_MUSICA * (1 - progresoVineta));
    } else {
      detenerMusicaAlTerminarJuego();
      tiempoNegroFinal += dt;
      if (tiempoNegroFinal >= ESPERA_NEGRO_ANTES_MENU_MS && !transicionActiva) {
        seccionesCompletadas.primeraCita = true;
        iniciarTransicionPantalla("menu", () => {
          reiniciarPrimeraCita();
          reproducirMusicaMenu();
        });
      }
    }
  }
}

function actualizarPersonaje(dt) {
  if (!personajeVisible) return;

  if (tramo === 3 && estadoEncuentro === "abrazando") {
    vx = 0;
    frameIndex = 0;
    pieY = obtenerSueloY(tramo, posPieX);
    return;
  }

  const cfg = obtenerCfgTramo(tramo);
  const factorVisual = cfg.escala / ESCALA_ORIGINAL;
  const velMax = cfg.velMax;
  const accel = cfg.accel;

  if (teclas.right && !teclas.left) {
    dir = 1;
    vx = Math.min(velMax, vx + accel * dt);
  } else if (teclas.left && !teclas.right) {
    dir = -1;
    vx = Math.max(-velMax, vx - accel * dt);
  } else {
    if (vx > 0) vx = Math.max(0, vx - accel * 1.5 * dt);
    if (vx < 0) vx = Math.min(0, vx + accel * 1.5 * dt);
  }

  posPieX += vx * dt;

  if (tramo === 0 && posPieX <= 4) {
    tramo = 1;
    posPieX = 35;
    dir = 1;
    vx = 0.025;
  } else if (tramo === 1 && posPieX >= 325) {
    tramo = 2;
    posPieX = 18;
    dir = 1;
    vx = 0.025;
  } else if (tramo === 2 && posPieX >= 298) {
    tramo = 3;
    posPieX = 68;
    dir = 1;
    vx = 0.025;
    estadoEncuentro = "acercandose";
    tiempoEsperaH = 0;
    tiempoSorpresaH = 0;
    mostrarSorpresaH = false;
    hPosPieX = canvas.width - 20;
    hFrameIndex = 0;
    hTiempoFrame = 0;
    abrazoFrameIndex = 0;
    abrazoTiempoFrame = 0;
    tiempoPostAbrazo = 0;
    cerrandoVineta = false;
    tiempoVineta = 0;
    progresoVineta = 0;
    tiempoNegroFinal = 0;
  }

  if (tramo === 0) {
    if (posPieX < 2) { posPieX = 2; vx = 0; }
    if (posPieX > 335) { posPieX = 335; vx = 0; }
  } else if (tramo === 1) {
    if (posPieX < 25) { posPieX = 25; vx = 0; }
    if (posPieX > 335) { posPieX = 335; vx = 0; }
  } else if (tramo === 2) {
    if (posPieX < 15) { posPieX = 15; vx = 0; }
    if (posPieX > 325) { posPieX = 325; vx = 0; }
  } else if (tramo === 3) {
    if (posPieX < 35) { posPieX = 35; vx = 0; }
    if (posPieX > canvas.width - 40) { posPieX = canvas.width - 40; vx = 0; }
  }

  const sueloActual = obtenerSueloY(tramo, posPieX);
  const caminando = Math.abs(vx) > 0.008;

  if (caminando) {
    tiempoFrame += dt;
    if (tiempoFrame >= cfg.duracionFrame) {
      tiempoFrame = 0;
      frameIndex = (frameIndex + 1) % TOTAL_FRAMES;
    }
    const rebote = (frameIndex === 1 || frameIndex === 3) ? 1.2 * factorVisual : 0;
    pieY = sueloActual + rebote;
  } else {
    frameIndex = 0;
    tiempoFrame = 0;
    pieY = sueloActual;
  }
}

function dibujarMetro() {
  if (estadoTren === "espera_inicial" || estadoTren === "terminado") return;

  const tx = Math.floor(trenX);
  const ty = TREN_Y;

  ctx.save();
  ctx.translate(tx, ty);

  if (metroSprite.cargada) {
    ctx.drawImage(metroSprite.img, 0, 0, TREN_W, TREN_H);
  } else {
    ctx.fillStyle = "#581c87";
    ctx.fillRect(0, 12, TREN_W, TREN_H - 20);
  }
  ctx.restore();
}

function dibujarTramo0Estacion() {
  dibujarFondoSinEstirar(fondoEstacion, "#5c6068");
}

function dibujarTramo1Pasillo() {
  dibujarFondoSinEstirar(fondoPasillo, "#626058");
}

function dibujarTramo2Subida() {
  dibujarFondoSinEstirar(fondoSubida, "#676b73");
}

function dibujarTramo3Superficie() {
  dibujarFondoSinEstirar(fondoMetro3, "#8ab4d8");
}

function dibujarSignoSorpresa(x, y) {
  const bx = Math.round(x);
  const by = Math.round(y);

  ctx.save();
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(bx - 3, by - 11, 6, 11);
  ctx.fillStyle = "#ec4899";
  ctx.fillRect(bx - 2, by - 10, 4, 6);
  ctx.fillRect(bx - 2, by - 2, 4, 2);
  ctx.restore();
}

function dibujarVinetaCierre() {
  if (!cerrandoVineta) return;

  if (progresoVineta >= 1) {
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    return;
  }

  const px = Math.max(2, TAMANO_PIXEL_VINETA);
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const radioMaximo = Math.hypot(cx, cy);
  const radioActual = Math.max(0, radioMaximo * (1 - progresoVineta));
  const radioCuadrado = radioActual * radioActual;

  ctx.save();
  ctx.fillStyle = "#000000";

  for (let y = 0; y < canvas.height; y += px) {
    const centroY = y + px * 0.5;
    const dy = centroY - cy;
    const dy2 = dy * dy;

    for (let x = 0; x < canvas.width; x += px) {
      const centroX = x + px * 0.5;
      const dx = centroX - cx;

      if (dx * dx + dy2 >= radioCuadrado) {
        ctx.fillRect(x, y, px, px);
      }
    }
  }

  ctx.restore();
}

function actualizarEscalasUI(dt) {
  const idsActivos = new Set(botonesUI.map((b) => b.id));
  for (const id of Object.keys(escalasHoverBotones)) {
    if (!idsActivos.has(id)) delete escalasHoverBotones[id];
  }

  for (const btn of botonesUI) {
    if (escalasHoverBotones[btn.id] === undefined) {
      escalasHoverBotones[btn.id] = 1;
    }
    const objetivo = botonHoverId === btn.id ? 1.13 : 1;
    const paso = Math.min(1, dt * 0.014);
    escalasHoverBotones[btn.id] += (objetivo - escalasHoverBotones[btn.id]) * paso;
  }
}

function dibujarBotonPixel(btn) {
  const esHover = botonHoverId === btn.id;
  const escala = escalasHoverBotones[btn.id] || 1;
  const pulso = esHover ? Math.sin(tiempoAnimUI * 0.012) * 1.2 : 0;

  const cx = btn.x + btn.w / 2;
  const cy = btn.y + btn.h / 2;
  const bw = Math.round(btn.w * escala);
  const bh = Math.round(btn.h * escala);
  const bx = Math.round(cx - bw / 2);
  const by = Math.round(cy - bh / 2 + pulso);

  ctx.save();

  if (esHover) {
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.strokeRect(bx - 2, by - 2, bw + 4, bh + 4);
  }

  const sombraOffset = esHover ? 3 : 2;
  ctx.fillStyle = "#140526";
  ctx.fillRect(bx + sombraOffset, by + sombraOffset, bw, bh);

  ctx.fillStyle = esHover ? (btn.hoverBg || "#a21caf") : (btn.bg || "#3b0764");
  ctx.fillRect(bx, by, bw, bh);

  ctx.strokeStyle = esHover ? "#ffffff" : (btn.border || "#f5d0fe");
  ctx.lineWidth = 2;
  ctx.strokeRect(bx + 1, by + 1, bw - 2, bh - 2);

  const tamTexto = Math.max(8, Math.round((btn.fontSize || 9) * escala));
  ctx.fillStyle = esHover ? "#ffffff" : (btn.color || "#fdf2f8");
  ctx.font = `bold ${tamTexto}px monospace`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const prefijo = esHover ? "▶ " : "";
  ctx.fillText(`${prefijo}${btn.label}`, bx + bw / 2, by + bh / 2 + 1);

  ctx.restore();
}

function dibujarFotoLimpiaEnMarco(fotoItem, x, y, w, h) {
  const borde = Math.max(2, Math.round(3 * FACTOR_ALTO));
  const innerX = x + borde;
  const innerY = y + borde;
  const innerW = Math.max(10, w - borde * 2);
  const innerH = Math.max(10, h - borde * 2);

  ctx.save();

  ctx.fillStyle = "rgba(10, 3, 20, 0.55)";
  ctx.fillRect(x + 2, y + 2, w, h);

  ctx.fillStyle = "#2b104a";
  ctx.fillRect(x, y, w, h);

  ctx.strokeStyle = "rgba(251, 207, 232, 0.45)";
  ctx.lineWidth = 1;
  ctx.strokeRect(innerX - 0.5, innerY - 0.5, innerW + 1, innerH + 1);

  ctx.beginPath();
  ctx.rect(innerX, innerY, innerW, innerH);
  ctx.clip();

  const { estado, focoX = 0.5, focoY = 0.4 } = fotoItem;

  if (estado.cargada && estado.img.width > 0 && estado.img.height > 0) {
    const imgW = estado.img.width;
    const imgH = estado.img.height;
    const imgRatio = imgW / imgH;
    const boxRatio = innerW / innerH;

    let sx = 0;
    let sy = 0;
    let sw = imgW;
    let sh = imgH;

    if (imgRatio > boxRatio) {
      sw = Math.min(imgW, imgH * boxRatio);
      sx = Math.max(0, Math.min(imgW - sw, (imgW - sw) * focoX));
    } else {
      sh = Math.min(imgH, imgW / boxRatio);
      sy = Math.max(0, Math.min(imgH - sh, (imgH - sh) * focoY));
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(estado.img, sx, sy, sw, sh, innerX, innerY, innerW, innerH);
    ctx.imageSmoothingEnabled = false;
  } else {
    ctx.fillStyle = "#2c104f";
    ctx.fillRect(innerX, innerY, innerW, innerH);
    ctx.fillStyle = "#fbcfe8";
    ctx.font = `${Math.max(8, Math.round(8.5 * FACTOR_ALTO))}px monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(
      estado.error ? "No se pudo cargar" : "Cargando foto...",
      innerX + innerW / 2,
      innerY + innerH / 2
    );
  }

  ctx.restore();
}

function envolverTextoEnLineas(texto, maxAncho, fontStr) {
  ctx.save();
  ctx.font = fontStr;
  const palabras = texto.split(/\s+/).filter(Boolean);
  const lineas = [];
  let actual = "";

  for (const palabra of palabras) {
    const prueba = actual ? `${actual} ${palabra}` : palabra;
    if (ctx.measureText(prueba).width <= maxAncho) {
      actual = prueba;
    } else {
      if (actual) lineas.push(actual);
      actual = palabra;
    }
  }
  if (actual) lineas.push(actual);
  ctx.restore();
  return lineas;
}

function dibujarMediaLunaCarta(x, y, radio, tiempoMs) {
  const pulso = 0.85 + 0.15 * Math.sin(tiempoMs * 0.0022);
  ctx.save();
  ctx.globalAlpha = pulso;
  ctx.fillStyle = "#fef08a";
  ctx.beginPath();
  ctx.arc(x, y, radio, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#240d42";
  ctx.beginPath();
  ctx.arc(x + radio * 0.42, y - radio * 0.22, radio * 0.85, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function dibujarOverlayCartelFinal(tiempoMs) {
  const pulso = 0.72 + 0.06 * Math.sin(tiempoMs * 0.0024);

  ctx.save();
  // Degradado oscuro sobre el menú para destacar el mensaje
  const gradFondo = ctx.createLinearGradient(0, 0, 0, canvas.height);
  gradFondo.addColorStop(0, `rgba(10, 3, 22, ${pulso * 0.82})`);
  gradFondo.addColorStop(0.5, `rgba(16, 5, 34, ${pulso})`);
  gradFondo.addColorStop(1, `rgba(7, 2, 16, ${Math.min(0.95, pulso + 0.12)})`);
  ctx.fillStyle = gradFondo;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const flotar = Math.round(Math.sin(tiempoMs * 0.0024) * 1.5);
  const w = Math.min(canvas.width - 28, Math.round(235 * FACTOR_ALTO));
  const padX = Math.max(10, Math.round(12 * FACTOR_ALTO));
  const padY = Math.max(8, Math.round(10 * FACTOR_ALTO));
  const tamCartel = Math.max(8.5, Math.round(9.5 * FACTOR_ALTO));
  const interlineado = Math.max(11.5, Math.round(13 * FACTOR_ALTO));
  const fontCartel = `bold ${tamCartel}px "Trebuchet MS", "Segoe UI", sans-serif`;

  const lineas = envolverTextoEnLineas(CARTEL_FINAL_TEXTO, w - padX * 2, fontCartel);
  const h = Math.min(canvas.height - 20, lineas.length * interlineado + padY * 2);
  const x = Math.round((canvas.width - w) / 2);
  const y = Math.round((canvas.height - h) / 2 + flotar);

  ctx.fillStyle = "rgba(8, 2, 18, 0.88)";
  ctx.fillRect(x + 2, y + 2, w, h);

  const gradCaja = ctx.createLinearGradient(x, y, x, y + h);
  gradCaja.addColorStop(0, "#3b0d6b");
  gradCaja.addColorStop(1, "#230842");
  ctx.fillStyle = gradCaja;
  ctx.fillRect(x, y, w, h);

  ctx.strokeStyle = "#f9a8d4";
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);

  ctx.fillStyle = "#fdf2f8";
  ctx.font = fontCartel;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";

  let ly = y + padY + Math.round(tamCartel * 0.85);
  for (const linea of lineas) {
    ctx.fillText(linea, Math.round(canvas.width / 2), ly);
    ly += interlineado;
  }

  ctx.restore();
}

function dibujarPantallaMenu() {
  botonesUI = [];

  ctx.save();
  ctx.fillStyle = "#1d0b36";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#2c104f";
  for (let y = 0; y < canvas.height; y += 8) {
    for (let x = 0; x < canvas.width; x += 8) {
      if (((x + y) / 8) % 2 === 0) {
        ctx.fillRect(x, y, 4, 4);
      }
    }
  }

  for (const c of corazones) {
    const swayX = c.x + Math.sin(c.fase) * c.ampX;
    dibujarCorazonPixel(swayX, c.y, c.px);
  }

  const tamPixelTitulo = Math.max(2, Math.round(2.4 * FACTOR_ALTO));
  const yTitulo = Math.round(canvas.height * 0.23);
  dibujarTituloPixelIndie("5 MESES, AMORCIS", canvas.width / 2, yTitulo, tamPixelTitulo, tiempoAnimUI);

  const btnW = Math.min(canvas.width - 44, Math.round(162 * FACTOR_ALTO));
  const btnH = Math.max(18, Math.round(21 * FACTOR_ALTO));
  const sep = Math.max(7, Math.round(9 * FACTOR_ALTO));
  const startX = Math.round((canvas.width - btnW) / 2);
  const startY = yTitulo + Math.max(22, Math.round(26 * FACTOR_ALTO));
  const fontBtn = Math.max(8, Math.round(9 * FACTOR_ALTO));

  const listaBotones = [
    { id: "primera_cita", label: "Primera cita", bg: "#86198f", hoverBg: "#a21caf", border: "#fbcfe8" },
    { id: "galeria", label: "Galeria de fotos", bg: "#3b0764", hoverBg: "#581c87", border: "#f5d0fe" },
    { id: "carta", label: "Carta", bg: "#3b0764", hoverBg: "#581c87", border: "#f5d0fe" }
  ];

  listaBotones.forEach((item, idx) => {
    const btn = {
      id: item.id,
      label: item.label,
      x: startX,
      y: startY + idx * (btnH + sep),
      w: btnW,
      h: btnH,
      bg: item.bg,
      hoverBg: item.hoverBg,
      border: item.border,
      color: "#ffffff",
      fontSize: fontBtn
    };
    botonesUI.push(btn);
    dibujarBotonPixel(btn);
  });

  if (todoCompletado()) {
    dibujarOverlayCartelFinal(tiempoAnimUI);
  }

  ctx.restore();
}

function dibujarPantallaGaleria() {
  botonesUI = [];

  ctx.save();
  ctx.fillStyle = "#1d0b36";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (const c of corazones) {
    const swayX = c.x + Math.sin(c.fase) * c.ampX;
    dibujarCorazonPixel(swayX, c.y, c.px * 0.75);
  }

  const fotoActual = FOTOS_GALERIA[indiceFotoActual];
  const tamTitulo = Math.max(10, Math.round(11 * FACTOR_ALTO));
  const yTitulo = Math.round(canvas.height * 0.08);

  ctx.fillStyle = "#ffffff";
  ctx.font = `bold ${tamTitulo}px monospace`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("Galeria de fotos", Math.round(canvas.width / 2), yTitulo);

  const marcoH = Math.max(66, Math.round(canvas.height * 0.52));
  const marcoW = Math.min(canvas.width - 68, Math.round(marcoH * 1.15));
  const marcoX = Math.round((canvas.width - marcoW) / 2);
  const marcoY = Math.round(canvas.height * 0.15);

  dibujarFotoLimpiaEnMarco(fotoActual, marcoX, marcoY, marcoW, marcoH);

  const tamCaption = Math.max(8, Math.round(8.5 * FACTOR_ALTO));
  const yCaption = marcoY + marcoH + Math.max(9, Math.round(10 * FACTOR_ALTO));
  ctx.fillStyle = "#fbcfe8";
  ctx.font = `bold ${tamCaption}px monospace`;
  ctx.fillText(
    `${fotoActual.etiqueta}  (${indiceFotoActual + 1}/${FOTOS_GALERIA.length})`,
    Math.round(canvas.width / 2),
    yCaption
  );

  const navW = Math.max(22, Math.round(26 * FACTOR_ALTO));
  const navH = Math.max(18, Math.round(20 * FACTOR_ALTO));
  const yControles = Math.min(
    canvas.height - navH - Math.max(6, Math.round(7 * FACTOR_ALTO)),
    yCaption + Math.max(10, Math.round(11 * FACTOR_ALTO))
  );
  const fontBtn = Math.max(8, Math.round(9 * FACTOR_ALTO));

  const btnPrev = {
    id: "foto_prev",
    label: "<",
    x: Math.max(8, marcoX - navW - 6),
    y: marcoY + Math.round((marcoH - navH) / 2),
    w: navW,
    h: navH,
    bg: "#3b0764",
    hoverBg: "#581c87",
    border: "#f5d0fe",
    color: "#ffffff",
    fontSize: fontBtn
  };

  const btnNext = {
    id: "foto_next",
    label: ">",
    x: Math.min(canvas.width - navW - 8, marcoX + marcoW + 6),
    y: marcoY + Math.round((marcoH - navH) / 2),
    w: navW,
    h: navH,
    bg: "#3b0764",
    hoverBg: "#581c87",
    border: "#f5d0fe",
    color: "#ffffff",
    fontSize: fontBtn
  };

  const volverW = Math.max(76, Math.round(92 * FACTOR_ALTO));
  const btnVolver = {
    id: "volver",
    label: "Volver",
    x: Math.round((canvas.width - volverW) / 2),
    y: yControles,
    w: volverW,
    h: navH,
    bg: "#86198f",
    hoverBg: "#a21caf",
    border: "#fbcfe8",
    color: "#ffffff",
    fontSize: fontBtn
  };

  botonesUI.push(btnPrev, btnNext, btnVolver);
  dibujarBotonPixel(btnPrev);
  dibujarBotonPixel(btnNext);
  dibujarBotonPixel(btnVolver);

  ctx.restore();
}

function dibujarPantallaCarta() {
  botonesUI = [];

  ctx.save();
  ctx.fillStyle = "#18082d";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (const c of corazones) {
    const swayX = c.x + Math.sin(c.fase) * c.ampX;
    dibujarCorazonPixel(swayX, c.y, c.px * 0.65);
  }

  const marginX = Math.max(10, Math.round(14 * FACTOR_ALTO));
  const topY = Math.max(8, Math.round(10 * FACTOR_ALTO));
  const volverH = Math.max(17, Math.round(19 * FACTOR_ALTO));
  const gapInferior = Math.max(6, Math.round(7 * FACTOR_ALTO));
  const yVolver = canvas.height - volverH - gapInferior;
  const cardX = marginX;
  const cardY = topY;
  const cardW = Math.max(80, canvas.width - marginX * 2);
  const cardH = Math.max(60, yVolver - cardY - gapInferior);

  ctx.fillStyle = "rgba(9, 2, 18, 0.7)";
  ctx.fillRect(cardX + 2, cardY + 2, cardW, cardH);

  ctx.fillStyle = "#240d42";
  ctx.fillRect(cardX, cardY, cardW, cardH);

  ctx.strokeStyle = "#d8b4fe";
  ctx.lineWidth = 2;
  ctx.strokeRect(cardX + 1, cardY + 1, cardW - 2, cardH - 2);

  dibujarMediaLunaCarta(
    cardX + cardW - Math.max(12, Math.round(15 * FACTOR_ALTO)),
    cardY + Math.max(12, Math.round(14 * FACTOR_ALTO)),
    Math.max(5, Math.round(6.5 * FACTOR_ALTO)),
    tiempoAnimUI
  );

  const padX = Math.max(8, Math.round(10 * FACTOR_ALTO));
  const padY = Math.max(7, Math.round(8 * FACTOR_ALTO));
  const scrollBtnW = Math.max(18, Math.round(21 * FACTOR_ALTO));
  const textAreaX = cardX + padX;
  const textAreaY = cardY + padY;
  const textAreaW = Math.max(40, cardW - padX * 2 - scrollBtnW - 4);
  const textAreaH = Math.max(24, cardH - padY * 2);

  const tamMeta = Math.max(8.5, Math.round(9 * FACTOR_ALTO));
  const tamCuerpo = Math.max(9, Math.round(9.5 * FACTOR_ALTO));
  const interlineado = Math.max(11.5, Math.round(13 * FACTOR_ALTO));
  const sepParrafo = Math.max(7, Math.round(8.5 * FACTOR_ALTO));

  const fontMeta = `italic ${tamMeta}px "Trebuchet MS", "Segoe UI", sans-serif`;
  const fontSaludo = `bold ${tamCuerpo}px "Trebuchet MS", "Segoe UI", sans-serif`;
  const fontCuerpo = `${tamCuerpo}px "Trebuchet MS", "Segoe UI", sans-serif`;

  const lineasFecha = envolverTextoEnLineas(CARTA_FECHA, textAreaW, fontMeta);
  const lineasSaludo = envolverTextoEnLineas(CARTA_SALUDO, textAreaW, fontSaludo);
  const bloquesParrafos = CARTA_PARRAFOS.map((p) => envolverTextoEnLineas(p, textAreaW, fontCuerpo));

  let alturaTotalContenido = 0;
  alturaTotalContenido += lineasFecha.length * interlineado + Math.round(interlineado * 0.45);
  alturaTotalContenido += lineasSaludo.length * interlineado + Math.round(interlineado * 0.4);

  bloquesParrafos.forEach((lineas, idx) => {
    alturaTotalContenido += lineas.length * interlineado;
    if (idx < bloquesParrafos.length - 1) {
      alturaTotalContenido += sepParrafo;
    }
  });

  maxScrollCartaY = Math.max(0, alturaTotalContenido - textAreaH);
  scrollCartaY = Math.max(0, Math.min(maxScrollCartaY, scrollCartaY));

  ctx.save();
  ctx.beginPath();
  ctx.rect(textAreaX, textAreaY, textAreaW, textAreaH);
  ctx.clip();

  let cursorY = textAreaY - scrollCartaY + Math.round(tamCuerpo * 0.85);
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  ctx.fillStyle = "#f5d0fe";
  ctx.font = fontMeta;
  for (const l of lineasFecha) {
    ctx.fillText(l, textAreaX, Math.round(cursorY));
    cursorY += interlineado;
  }
  cursorY += Math.round(interlineado * 0.45);

  ctx.fillStyle = "#ffffff";
  ctx.font = fontSaludo;
  for (const l of lineasSaludo) {
    ctx.fillText(l, textAreaX, Math.round(cursorY));
    cursorY += interlineado;
  }
  cursorY += Math.round(interlineado * 0.4);

  ctx.fillStyle = "#fdf4ff";
  ctx.font = fontCuerpo;
  for (let b = 0; b < bloquesParrafos.length; b++) {
    for (const l of bloquesParrafos[b]) {
      ctx.fillText(l, textAreaX, Math.round(cursorY));
      cursorY += interlineado;
    }
    if (b < bloquesParrafos.length - 1) {
      cursorY += sepParrafo;
    }
  }

  ctx.restore();

  if (maxScrollCartaY > 0) {
    const trackX = cardX + cardW - Math.max(6, Math.round(7 * FACTOR_ALTO));
    const trackY = cardY + Math.max(22, Math.round(26 * FACTOR_ALTO));
    const trackH = Math.max(24, cardH - Math.max(52, Math.round(62 * FACTOR_ALTO)));
    const thumbH = Math.max(10, Math.round((textAreaH / alturaTotalContenido) * trackH));
    const thumbY = trackY + Math.round((scrollCartaY / maxScrollCartaY) * (trackH - thumbH));

    ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
    ctx.fillRect(trackX, trackY, 2, trackH);
    ctx.fillStyle = "#f5d0fe";
    ctx.fillRect(trackX, thumbY, 2, thumbH);
  }

  const fontBtn = Math.max(8, Math.round(8.5 * FACTOR_ALTO));
  const scrollBtnH = Math.max(15, Math.round(17 * FACTOR_ALTO));
  const scrollBtnX = cardX + cardW - scrollBtnW - Math.max(9, Math.round(11 * FACTOR_ALTO));

  const btnSubir = {
    id: "carta_arriba",
    label: "▲",
    x: scrollBtnX,
    y: cardY + cardH - scrollBtnH * 2 - Math.max(10, Math.round(12 * FACTOR_ALTO)),
    w: scrollBtnW,
    h: scrollBtnH,
    bg: "#3b0764",
    hoverBg: "#581c87",
    border: "#f5d0fe",
    color: "#ffffff",
    fontSize: fontBtn
  };

  const btnBajar = {
    id: "carta_abajo",
    label: "▼",
    x: scrollBtnX,
    y: cardY + cardH - scrollBtnH - Math.max(7, Math.round(8 * FACTOR_ALTO)),
    w: scrollBtnW,
    h: scrollBtnH,
    bg: "#3b0764",
    hoverBg: "#581c87",
    border: "#f5d0fe",
    color: "#ffffff",
    fontSize: fontBtn
  };

  const volverW = Math.max(76, Math.round(92 * FACTOR_ALTO));
  const btnVolver = {
    id: "volver",
    label: "Volver",
    x: Math.round((canvas.width - volverW) / 2),
    y: yVolver,
    w: volverW,
    h: volverH,
    bg: "#86198f",
    hoverBg: "#a21caf",
    border: "#fbcfe8",
    color: "#ffffff",
    fontSize: fontBtn
  };

  botonesUI.push(btnSubir, btnBajar, btnVolver);
  dibujarBotonPixel(btnSubir);
  dibujarBotonPixel(btnBajar);
  dibujarBotonPixel(btnVolver);

  ctx.restore();
}

function dibujarPantallaSecundaria(titulo) {
  botonesUI = [];

  ctx.save();
  ctx.fillStyle = "#1d0b36";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (const c of corazones) {
    const swayX = c.x + Math.sin(c.fase) * c.ampX;
    dibujarCorazonPixel(swayX, c.y, c.px * 0.85);
  }

  const tamTitulo = Math.max(11, Math.round(12 * FACTOR_ALTO));
  ctx.fillStyle = "#ffffff";
  ctx.font = `bold ${tamTitulo}px monospace`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(titulo, Math.round(canvas.width / 2), Math.round(canvas.height * 0.24));

  ctx.fillStyle = "#fbcfe8";
  ctx.font = `${Math.max(8, Math.round(8.5 * FACTOR_ALTO))}px monospace`;
  ctx.fillText("Espacio listo para personalizar", Math.round(canvas.width / 2), Math.round(canvas.height * 0.45));

  const btnW = Math.max(80, Math.round(96 * FACTOR_ALTO));
  const btnH = Math.max(18, Math.round(20 * FACTOR_ALTO));
  const btnVolver = {
    id: "volver",
    label: "Volver",
    x: Math.round((canvas.width - btnW) / 2),
    y: Math.round(canvas.height * 0.68),
    w: btnW,
    h: btnH,
    bg: "#3b0764",
    hoverBg: "#581c87",
    border: "#f5d0fe",
    color: "#ffffff",
    fontSize: Math.max(8, Math.round(9 * FACTOR_ALTO))
  };

  botonesUI.push(btnVolver);
  dibujarBotonPixel(btnVolver);
  ctx.restore();
}

function dibujarHUDMedicion() {
  if (!MODO_MEDICION) return;

  const pxNum = Math.round(posPieX);
  const yNum = Math.round(pieY);
  const textoPie = `PJ x:${pxNum} y:${yNum}`;
  const textoClic = ultimoClic ? `CLIC x:${ultimoClic.x} y:${ultimoClic.y}` : "CLIC: toca la escalera";

  ctx.save();
  ctx.fillStyle = "rgba(20, 5, 38, 0.85)";
  ctx.fillRect(4, 4, 155, 22);
  ctx.fillStyle = "#ffffff";
  ctx.font = "8px monospace";
  ctx.fillText(textoPie, 8, 13);
  ctx.fillStyle = "#fbcfe8";
  ctx.fillText(textoClic, 8, 22);

  if (ultimoClic) {
    ctx.strokeStyle = "#fbcfe8";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(ultimoClic.x - 3, ultimoClic.y);
    ctx.lineTo(ultimoClic.x + 3, ultimoClic.y);
    ctx.moveTo(ultimoClic.x, ultimoClic.y - 3);
    ctx.lineTo(ultimoClic.x, ultimoClic.y + 3);
    ctx.stroke();
  }
  ctx.restore();
}

function dibujarPersonaje() {
  if (!personajeVisible) return;

  const escalaAct = obtenerEscalaTramo(tramo);
  const altoPj = FRAME_H * escalaAct;

  if (tramo === 3 && estadoEncuentro === "abrazando") {
    if (abrazoSprite.cargada) {
      const anchoTotal = abrazoSprite.img.width;
      const sxRaw = Math.floor((abrazoFrameIndex * anchoTotal) / ABRAZO_FRAMES);
      const sxSigRaw = Math.floor(((abrazoFrameIndex + 1) * anchoTotal) / ABRAZO_FRAMES);

      const margen = 1;
      const sx = sxRaw + margen;
      const sw = Math.max(1, (sxSigRaw - sxRaw) - margen * 2);
      const srcFrameH = abrazoSprite.img.height;

      const proporcion = sw / srcFrameH;
      const drawH = Math.round(altoPj);
      const drawW = Math.round(drawH * proporcion);
      const drawX = Math.round(abrazoCentroX - drawW / 2);
      const drawY = Math.round(SUELO_SUPERFICIE_Y - drawH + OFFSET_PIES_SPRITE);

      ctx.drawImage(
        abrazoSprite.img,
        sx,
        0,
        sw,
        srcFrameH,
        drawX,
        drawY,
        drawW,
        drawH
      );
    }
    return;
  }

  if (sprite.cargada) {
    const anchoTotal = sprite.img.width;
    const frameW = Math.floor(anchoTotal / TOTAL_FRAMES);
    const sx = frameIndex * frameW;
    const srcFrameH = sprite.img.height;
    const altoPjRedondeado = Math.round(altoPj);
    const anchoPj = Math.round(altoPjRedondeado * (frameW / srcFrameH));
    const drawX = Math.floor(posPieX - anchoPj / 2);
    const drawY = Math.floor(pieY - altoPjRedondeado + OFFSET_PIES_SPRITE);

    ctx.save();
    if (dir === -1) {
      ctx.translate(drawX + anchoPj, drawY);
      ctx.scale(-1, 1);
    } else {
      ctx.translate(drawX, drawY);
    }

    ctx.drawImage(
      sprite.img,
      sx,
      0,
      frameW,
      srcFrameH,
      0,
      0,
      anchoPj,
      altoPjRedondeado
    );
    ctx.restore();
  }

  if (tramo === 3 && hCaminaSprite.cargada) {
    const anchoTotal = hCaminaSprite.img.width;
    const frameW = Math.floor(anchoTotal / H_CAMINA_FRAMES);
    const sx = hFrameIndex * frameW;
    const srcFrameH = hCaminaSprite.img.height;
    const hDrawH = Math.round(altoPj * ESCALA_H_FACTOR);
    const hDrawW = Math.round(hDrawH * (frameW / srcFrameH));
    const hDrawX = Math.floor(hPosPieX - hDrawW);
    const hDrawY = Math.floor(SUELO_SUPERFICIE_Y - hDrawH + OFFSET_PIES_H);

    ctx.drawImage(
      hCaminaSprite.img,
      sx,
      0,
      frameW,
      srcFrameH,
      hDrawX,
      hDrawY,
      hDrawW,
      hDrawH
    );

    if (mostrarSorpresaH) {
      dibujarSignoSorpresa(hDrawX + hDrawW / 2, hDrawY - 4);
    }
  }
}

function dibujarUI() {
  if (pantallaActual === "menu") {
    dibujarPantallaMenu();
    return;
  }

  if (pantallaActual === "galeria") {
    dibujarPantallaGaleria();
    return;
  }

  if (pantallaActual === "carta") {
    dibujarPantallaCarta();
    return;
  }

  dibujarHUDMedicion();
}

let ultimoTiempo = performance.now();

function bucle(ahora) {
  const dt = Math.min(ahora - ultimoTiempo, 50);
  ultimoTiempo = ahora;
  tiempoAnimUI += dt;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  actualizarTransicionPantalla(dt);

  if (pantallaActual !== "juego") {
    actualizarCorazones(dt);
    actualizarEscalasUI(dt);
  } else {
    actualizarTren(dt);
    actualizarPersonaje(dt);
    actualizarEncuentroMetro3(dt);

    if (tramo === 0) {
      dibujarTramo0Estacion();
      dibujarPersonaje();
      dibujarMetro();
    } else if (tramo === 1) {
      dibujarTramo1Pasillo();
      dibujarPersonaje();
    } else if (tramo === 2) {
      dibujarTramo2Subida();
      dibujarPersonaje();
    } else {
      dibujarTramo3Superficie();
      dibujarPersonaje();
    }

    dibujarVinetaCierre();
  }

  dibujarUI();
  dibujarTransicionPantalla();

  requestAnimationFrame(bucle);
}

requestAnimationFrame(bucle);
