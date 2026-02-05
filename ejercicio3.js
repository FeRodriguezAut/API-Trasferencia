// EJERCICIO 3: Búsqueda específica de información
// Consultar una publicación y ver sus comentarios

// Traigo las funciones que necesito
const publicaciones = require('./funciones/publicaciones');
const comentarios = require('./funciones/comentarios');

console.log('========================================');
console.log('EJERCICIO 3: Búsqueda Específica');
console.log('========================================\n');

// ID de la publicación que quiero buscar (puedes cambiar este número)
const idBuscado = 1;

console.log(`Buscando publicación con ID: ${idBuscado}\n`);

// PASO 1: Busco la publicación
const publicacion = publicaciones.buscarPorId(idBuscado);

// PASO 2: Verifico si existe
if (publicacion === null) {
  console.log('❌ No se encontró esa publicación');
} else {
  // PASO 3: Muestro la información de la publicación
  console.log('INFORMACIÓN DE LA PUBLICACIÓN:');
  console.log('----------------------------------------');
  console.log(`Título: ${publicacion.titulo}`);
  console.log(`Contenido: ${publicacion.contenido}`);
  
  // PASO 4: Busco los comentarios
  const comentariosPublicacion = comentarios.obtenerDePublicacion(idBuscado);
  console.log(`Número de comentarios: ${comentariosPublicacion.length}\n`);
  
  // PASO 5: Muestro los comentarios si existen
  if (comentariosPublicacion.length > 0) {
    console.log('COMENTARIOS:');
    console.log('----------------------------------------');
    
    for (let i = 0; i < comentariosPublicacion.length; i++) {
      const com = comentariosPublicacion[i];
      console.log(`${i + 1}. ${com.contenido}`);
    }
  } else {
    console.log('📝 Esta publicación no tiene comentarios todavía');
  }
}

console.log('\n========================================');
