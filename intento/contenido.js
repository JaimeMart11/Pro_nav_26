// ============================================================
// contenido.js — aquí vive TODO el texto. index.html no se toca.
// ============================================================

const CONFIG = {
  nombre: "Lau",
  // Hash SHA-256 de la contraseña. La actual es: 041025
  // Para cambiarla: abre index.html?generar=TuNuevaClave y pega el resultado aquí.
  claveHash: "3286423e6cae2a1513253aba40b1b74022b8ebd627a021c15f76d01bb33797b0",
  pista: "", // opcional: una pista que se ve bajo el campo
  inicioRelacion: "2025-10-04", // contador de días
  mes: "2026-12",               // año-mes del calendario
  zona: "America/Bogota",
  // Tu número de WhatsApp con indicativo y sin + ni espacios (ej. "573001234567").
  // Lo usan los cupones para que Lau te avise. Si lo dejas vacío, abre el menú de compartir del celular.
  telefono: "573204944066",
  tituloPantalla: "Para Lau",
  subtitulo: "24 días, 24 sorpresas",
  mensajeBloqueado: "Este día todavía no se abre. Paciencia, Lau."
};

// Tipos disponibles:
//  carta      {titulo, texto}               (párrafos separados por línea en blanco)
//  audio      {titulo, src, texto?}
//  foto       {titulo?, src, frase?}
//  mensaje    {texto}                       (pantalla mínima, grande)
//  cupon      {titulo, texto}               (con botón "Canjear")
//  linea      {titulo, eventos:[{fecha, texto}]}
//  premios    {titulo, premios:[{nombre, texto}]}
//  acertijo   {titulo, texto, respuestas:["..."], pista?, final}
//  abrelo     {titulo, items:[{cuando, texto}]}
//  antesdespues {titulo?, antes:{src, pie}, despues:{src, pie}}
//  acertijo   {titulo, texto, opciones:[..], correcta:índice, pista?, final}
//  collage    {fotos:["media/dia23_01.jpg", ...], texto}
// Pendientes de construir (se muestran como "en preparación"):
//  peonia, estrellas, velita, sopa, puzzle

const DIAS = {
  1: { tipo: "carta", titulo: "Bienvenida", texto: `Holis amor, bienvenida a tu regalo de navidad. Este, más allá de ser algo tangible (que también jajaja), quiero que sea una experiencia para ti, que sea algo intrigante e interesante en este mes de diciembre.

Esta vez es un verdadero calendario de adviento, con sorpresas cada día de aquí al 24. La idea es que puedas tener sorpresas digitales, pero también físicas. Por eso, muy seguramente cuando recibas este archivo online, te entregaré una caja física que estará también llena de sorpresas, detalles y regalos que espero de todo corazón te gusten y te hagan ilusión.

Sin más preámbulo, bienvenida a esta experiencia y, como será costumbre en varios días, recordarte que te amo muchooo.` },
  2: { tipo: "audio", titulo: "¿Por qué me empezaste a gustar?", src: "media/dia02_audio.mp3" },
  3: { tipo: "carta", titulo: "Nuestra primera cita", texto: `Recuerdo mucho que la primera vez que tuvimos una cita fue el 18 de julio del 2025. Recuerdo lo nervioso que estaba ese día, por muchas cosas: por conocerte, por que tuviéramos sintonía, que el plan te gustara, que yo fuera una persona que te agradara y que tú fueras una persona que me agradara.

Me puso algo triste que no nos diera el tiempo para hacer lo que tenía planeado, como ir también al jardín botánico, pero me dio mucha alegría que, sin necesidad de eso, fue un día que recordaré siempre al pie de la letra por lo bien que lo pasé. Me devolví a la casa con el corazón lleno por la sensación de lo bien que la pasé y lo bien que me caíste, y me di cuenta de que esos nervios que sentía desde el principio podían deberse a que genuinamente te estabas convirtiendo en una persona que me estaba empezando a llamar mucho la atención.

Esa es una sensación que guardo conmigo y cada tanto me gusta recordar para darme cuenta de cómo fue que llegué a sentir tanto amor por ti. Una vez más, te amo muchooo.` },
  4: { tipo: "foto", titulo: "Nuestra primera foto", fisico: true, src: "media/dia04_foto.jpg", frase: "El lindo inicio de esta bonita historia" },
  5: { tipo: "peonia", fisico: true, titulo: "Para ti", frase: "Tu flor favorita, floreciendo solo para ti" },
  6: { tipo: "estrellas", titulo: "El cielo del día en que nos volvimos novios", fecha: "4 de octubre de 2025 · Bogotá · 6:00 pm", frase: "Así se veía el cielo sobre nosotros" },
  7: { tipo: "velita", titulo: "Día de las Velitas",
       texto: "Hoy es Día de las Velitas. Enciende la tuya y pide un deseo.",
       detalle: "Que se cumpla todo lo que pediste ✨\n\nAhora abre la tapita número 7 de tu caja. Ese detalle lo hice con mucho cuidado para ti." },
  8: { tipo: "cupon", titulo: "Cupón cita de sushi", fisico: true, texto: "Tú eliges el lugar. Yo solo llego con hambre." },
  9: { tipo: "linea", titulo: "Días que no se me olvidan", eventos: [
        { fecha: "21/06/2025", icono: "💬", texto: "Día en que empezamos a hablar" },
        { fecha: "18/07/2025", icono: "🌸", texto: "Primera vez que nos vimos" },
        { fecha: "16/08/2025", icono: "🎬", texto: "Fuimos a ver Orgullo y Prejuicio, en inglés jajajaja" },
        { fecha: "11/09/2025", icono: "🎨", texto: "Me enviaste un dibujo hecho por ti que me dio mucha felicidad" },
        { fecha: "04/10/2025", icono: "💖", destacado: true, texto: "Nos volvimos novios, el mejor día de todos" },
        { fecha: "17/01/2026", icono: "🎉", texto: "Cumpliste uno de mis sueños de niño: una fiesta sorpresa" },
        { fecha: "04/10/2026", icono: "🥂", texto: "Cumplimos un año de esta linda historia" },
        { fecha: "10/10/2026", icono: "🍕", texto: "Aprendimos a hacer pizza juntos y fue una experiencia muy linda" } ] },
  10: { tipo: "premios", titulo: "Los premios de Lau", premios: [
        { nombre: "Mejor mentora culinaria de sushi", icono: "🍣", texto: "Por tu gran dedicación al enseñarme las diferencias y, directamente, a comer sushi jajajaja." },
        { nombre: "La niña más rosa", icono: "🎀", texto: "Por tu talento para combinar tu entorno con el rosado y que se vea muy bonito." },
        { nombre: "Mayor fan de Feid", icono: "🎧", texto: "Por lo mucho que sabes de él, de sus canciones y lo mucho que lo escuchas. No necesitaba tu Spotify Wrapped para saberlo jajajaja." },
        { nombre: "Mejor ingeniera ambiental", icono: "🌎", texto: "Por lo dedicada que eres, lo mucho que te gusta y, no menos importante, lo buena maestra que eres cuando explicas algo que sabes y te gusta." } ] },
  11: { tipo: "foto", titulo: "Día lindo", fisico: true, src: "media/dia11_foto.jpg", frase: "Se me pasó el tiempo volando: dos de las cosas que me gusta hacer son pasar tiempo contigo y construir algo" },
  12: { tipo: "sopa", fisico: true, titulo: "Sopa de letras de Lau", palabras: ["PEONIA", "FEID", "SUSHI", "HONGOS", "AMBIENTAL", "OCTUBRE", "CERAMICA", "POLAROID", "MINECRAFT", "ROSADO", "INGENIERA", "MAQUILLAJE"] },
  13: { tipo: "acertijo", titulo: "Un acertijo",
        texto: "¿Cuál fue el día que más nervioso pude estar por algo que tenía que ver contigo?",
        opciones: ["El día que te llevé flores en la noche", "El día de la sorpresa de tu cumpleaños", "El primer día que salimos", "El día que iba a conocer a tus papás"],
        correcta: 0, pista: "Casi… piénsalo otra vez.", final: "¡Exacto! Las flores de noche me tenían con los nervios de punta ♡" },
  14: { tipo: "cupon", titulo: "Cupón noche de Orgullo y Prejuicio", fisico: true, texto: "Válido si quieres repetir la peli o ver la serie nueva que sacaron." },
  15: { tipo: "cupon", titulo: "Cupón café de osos", fisico: true, texto: "Un lugar al que me gustaría que fuéramos hace mucho. Sé que te va a gustar." },
  16: { tipo: "mensaje", texto: "Hoy tu detalle de calendario está físico", fisico: "Abre la tapita número 16 de tu caja y agítalo con cuidado." },
  17: { tipo: "antesdespues", titulo: "Antes y después",
        antes:   { src: "media/dia17_antes.jpg",   pie: "El día que nos desearon que nos cage una paloma" },
        despues: { src: "media/dia17_despues.jpg", pie: "Tiempo después, aprendiendo a hacer pizza juntos" } },
  18: { tipo: "carta", fisico: true, titulo: "Lo que espero del 2027 contigo", texto: `En el próximo año me podría cumplir varias metas que he soñado hacer contigo: hacer nuestro primer viaje juntos, conocer muchos lugares, vivir experiencias, y seguir yendo a lugares bonitos que me encuentre y en los que piense lo mucho que me gustaría ir acompañado de ti.

Además de las experiencias, quiero seguir haciéndonos felices juntos, que me sigas alegrando los días como lo has hecho desde el día que te conocí y, sobre todo, que siga primando el respeto mutuo para seguir construyendo cosas muy lindas.

Me encantaría cumplir todos esos sueños que en algún momento te dije que quería cumplir, pero mientras estás tú a mi lado y me acompañas durante el proceso, eso pasa de ser un deseo para el próximo año a ser un sueño que quiero cumplir durante mi vida a tu lado.` },
  19: { tipo: "abrelo", titulo: "Ábrelo cuando…", items: [
        { cuando: "estés cansada", texto: "Entiendo que estás cansada, amor. No siempre han de ser días buenos, trata de descansar. Estoy muy orgulloso de ti y de lo que has logrado, de todos y cada uno de tus logros, sean grandes o pequeños. Espero estar contigo en este momento y, si no estoy, cuando te vea te consentiré mucho para que te sientas mucho mejor. Te amo." },
        { cuando: "tengas un mal día", texto: "Siento mucho que hayas tenido un día tan malo, amor. Espero de todo corazón que mañana sea un día mucho mejor, que te puedas sentir mejor y que sonrías con esa linda sonrisa que tienes, que deslumbres con esos ojos tan lindos y que nada pueda apagar ese brillo tan espectacular que siempre has tenido." },
        { cuando: "estés estresada", texto: "Lo siento, amor :( Trata de respirar un poco, tomarte algo caliente, acuéstate en tu cama, en tu lugar seguro. Trata de mirar algo que te guste y desconéctate un rato. Haz lo que más feliz te pueda hacer y olvídate de los problemas 5 minutos. Dale un respiro a tu cabeza para que puedas afrontar eso que te estresa de una forma más clara. Siempre me tendrás aquí por si quieres hablar, y cuando nos veamos podemos divertirnos como los que más para que puedas sentirte mejor." } ] },
  20: { tipo: "puzzle", fisico: true, titulo: "Arma el recuerdo", src: "media/dia20_puzzle.jpg", final: "¡Lo armaste! ♡" },
  21: { tipo: "mensaje", fisico: true, texto: "Este lo hice con mis manos,\naunque no soy bueno en esto." },
  22: { tipo: "foto", src: "media/dia22_foto.jpg", frase: "Es mi foto favorita por lo lindo que recuerdo ese día" },
  23: { tipo: "collage", fisico: true, texto: "Tantos días, tantas historias y las que faltan…",
        fotos: Array.from({ length: 10 }, (_, i) => `media/dia23_${String(i + 1).padStart(2, "0")}.jpg`) },
  24: { tipo: "carta", fisico: "Abre la tapita número 24 de tu caja: tu último regalo.", titulo: "Para Lau", firma: "Te amo mucho, Lau", texto: `Hoy concluye esta experiencia que quise preparar para ti con mucho amor y cariño. Espero de todo corazón que te haya gustado. Sé que no todos los días estuvieron al mismo nivel, algunos mejores que otros, pero te prometo que todos y cada uno fueron ejecutados y pensados con mucho amor.

Fue una experiencia que también disfruté mucho haciendo y pensando. Como bien te dije en algún momento, no hay nada en este mundo que me llene más el corazón que poder verte feliz y darte cosas, no solo materiales, compradas, hechas a mano o solo pensadas: de cualquier forma y variante es algo que me hace muy, muy feliz.

Quiero aprovechar también para agradecerte cada momento y cada sonrisa que me has sacado durante este tiempo. Espero que siempre sean muchas más, es lo que más anhelo.

Sin más preámbulo, puedes destapar tu regalo del día 24 y espero que te guste mucho.` }
};

// Cielo de Bogotá, 4 oct 2025, 6:00 pm (calculado): [nombre, azimut, altura, magnitud]
const CIELO = {"e":[["Agena",208.2,3.9,0.6],["Alcaid",319.3,11.6,1.9],["Alderamin",17.1,26.6,2.5],["Alioth",325.8,3.3,1.8],["Alnair",146.5,23.5,1.7],["Alphecca",300.0,36.8,2.2],["Alpheratz",61.1,13.1,2.1],["Altair",71.4,76.2,0.8],["Antares",227.0,42.5,1.1],["Arcturus",288.6,19.9,-0.1],["Atria",191.2,13.0,1.9],["Caph",30.5,10.2,2.3],["Deneb",24.9,43.5,1.2],["Eltanin",347.2,41.5,2.2],["Enif",80.2,48.5,2.4],["Fomalhaut",124.9,23.2,1.2],["Izar",297.8,25.9,2.4],["Kaus Australis",190.8,50.1,1.8],["Kochab",345.6,11.9,2.1],["Markab",75.1,28.5,2.5],["Menkent",231.4,10.9,2.1],["Mizar",324.7,7.5,2.2],["Nunki",181.0,59.0,2.0],["Peacock",166.7,26.0,1.9],["Polaris",0.5,4.4,2.0],["Rasalhague",292.2,68.0,2.1],["Rigil Kentaurus",206.3,7.9,-0.0],["Sabik",231.9,56.5,2.4],["Sadr",24.9,49.7,2.2],["Scheat",60.6,27.3,2.4],["Schedar",33.4,6.3,2.2],["Shaula",203.3,43.8,1.6],["Spica",258.1,5.7,1.0],["Unukalhai",274.3,41.8,2.6],["Vega",352.6,55.6,0.0]],"p":[["Moon",101.5,29.1],["Mars",252.9,19.3],["Saturn",94.8,15.8]]};
