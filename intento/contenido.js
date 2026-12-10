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
//  collage    {fotos:["media/dia23_01.jpg", ...], texto}
// Pendientes de construir (se muestran como "en preparación"):
//  peonia, estrellas, velita, sopa, puzzle

const DIAS = {
  1:  { tipo: "carta", titulo: "Bienvenida", texto: "" },
  2:  { tipo: "audio", titulo: "Un audio para ti", src: "media/dia02_audio.mp3" },
  3:  { tipo: "carta", titulo: "Nuestra primera cita", texto: "" },
  4:  { tipo: "foto", src: "media/dia04_foto.jpg", frase: "" },
  5:  { tipo: "peonia" },
  6:  { tipo: "estrellas", src: "media/dia06_estrellas.jpg", fecha: "", lugar: "", hora: "" },
  7:  { tipo: "velita" },
  8:  { tipo: "cupon", titulo: "Cita de sushi", texto: "Tú eliges el lugar. Yo solo llego con hambre." },
  9:  { tipo: "linea", titulo: "Días que no se me olvidan", eventos: [] },
  10: { tipo: "premios", titulo: "Los premios de Lau", premios: [] },
  11: { tipo: "foto", src: "media/dia11_foto.jpg", frase: "" },
  12: { tipo: "sopa", palabras: [] },
  13: { tipo: "acertijo", titulo: "Un acertijo", texto: "", respuestas: [], final: "" },
  14: { tipo: "cupon", titulo: "Noche de Orgullo y Prejuicio", texto: "" },
  15: { tipo: "cupon", titulo: "Café de osos", texto: "" },
  16: { tipo: "mensaje", texto: "Hoy no hay nada en la pantalla.\nAbre tu caja y agítalo con cuidado." },
  17: { tipo: "antesdespues", titulo: "Antes y después",
        antes:   { src: "media/dia17_antes.jpg",   pie: "" },
        despues: { src: "media/dia17_despues.jpg", pie: "" } },
  18: { tipo: "carta", titulo: "Lo que espero del 2027 contigo", texto: "" },
  19: { tipo: "abrelo", titulo: "Ábrelo cuando…", items: [
        { cuando: "estés cansada",  texto: "" },
        { cuando: "tengas un mal día", texto: "" },
        { cuando: "estés estresada", texto: "" } ] },
  20: { tipo: "puzzle", src: "media/dia20_puzzle.jpg" },
  21: { tipo: "mensaje", texto: "Este lo hice con mis manos,\naunque no soy bueno en esto." },
  22: { tipo: "foto", src: "media/dia22_foto.jpg", frase: "" },
  23: { tipo: "collage", texto: "",
        fotos: Array.from({ length: 10 }, (_, i) => `media/dia23_${String(i + 1).padStart(2, "0")}.jpg`) },
  24: { tipo: "carta", titulo: "Para Lau", texto: "", firma: "Te amo mucho, Lau" }
};
