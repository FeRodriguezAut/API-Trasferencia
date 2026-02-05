// EJERCICIO 2: Publicaciones con y sin comentarios
// Identificar qué publicaciones tienen interacción

// Traigo las funciones que necesito
const publicaciones = require('./funciones/publicaciones');
const comentarios = require('./funciones/comentarios');

console.log('========================================');
console.log('EJERCICIO 2: Publicaciones y Comentarios');
console.log('========================================\n');

// PASO 1: Obtengo todas las publicaciones
const todasPublicaciones = publicaciones.obtenerTodas();
console.log(`Total de publicaciones: ${todasPublicaciones.length}\n`);

// PASO 2: Para cada publicación, cuento sus comentarios
const resultado = [];

for (let post of todasPublicaciones) {
  // Cuento comentarios de esta publicación
  const numComentarios = comentarios.contarPorPublicacion(post.id);
  
  // Clasifico según tenga o no comentarios
  let estado;
  if (numComentarios > 0) {
    estado = "Con comentarios";
  } else {
    estado = "Sin comentarios";
  }
  
  // Guardo la info
  resultado.push({
    id: post.id,
    titulo: post.titulo,
    comentarios: numComentarios,
    estado: estado
  });
}

// PASO 3: Muestro los resultados
console.log('PUBLICACIONES:');
console.log('----------------------------------------\n');

for (let i = 0; i < resultado.length; i++) {
  const pub = resultado[i];
  console.log(`${i + 1}. ${pub.titulo}`);
  console.log(`   Comentarios: ${pub.comentarios}`);
  console.log(`   Estado: ${pub.estado}\n`);
}

// PASO 4: Muestro estadísticas
console.log('========================================');
console.log('ESTADÍSTICAS:');

let conComentarios = 0;
let sinComentarios = 0;

for (let pub of resultado) {
  if (pub.comentarios > 0) {
    conComentarios = conComentarios + 1;
  } else {
    sinComentarios = sinComentarios + 1;
  }
}

console.log(`Publicaciones con comentarios: ${conComentarios}`);
console.log(`Publicaciones sin comentarios: ${sinComentarios}`);
console.log('========================================');
