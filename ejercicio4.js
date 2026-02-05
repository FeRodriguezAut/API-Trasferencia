// EJERCICIO 4: Eliminación lógica y validación
// Verificar si se puede eliminar una publicación

// Traigo las funciones que necesito
const publicaciones = require('./funciones/publicaciones');
const comentarios = require('./funciones/comentarios');

console.log('========================================');
console.log('EJERCICIO 4: Eliminación de Publicación');
console.log('========================================\n');

// ID de la publicación que quiero eliminar (puedes cambiar este número)
const idEliminar = 5;

console.log(`Intentando eliminar publicación con ID: ${idEliminar}\n`);

// PASO 1: Verifico si la publicación existe
const publicacion = publicaciones.buscarPorId(idEliminar);

if (publicacion === null) {
  console.log('❌ No se encontró esa publicación');
} else {
  console.log(`Publicación encontrada: "${publicacion.titulo}"`);
  
  // PASO 2: Verifico si tiene comentarios
  const numComentarios = comentarios.contarPorPublicacion(idEliminar);
  console.log(`Comentarios asociados: ${numComentarios}\n`);
  
  // PASO 3: Decido si puedo eliminarla
  if (numComentarios > 0) {
    // Tiene comentarios, NO se puede eliminar
    console.log('========================================');
    console.log('❌ NO SE PUEDE ELIMINAR');
    console.log('Esta publicación tiene comentarios');
    console.log('========================================');
  } else {
    // No tiene comentarios, SI se puede eliminar
    const eliminada = publicaciones.eliminar(idEliminar);
    
    if (eliminada) {
      console.log('========================================');
      console.log('✅ PUBLICACIÓN ELIMINADA CORRECTAMENTE');
      console.log('========================================\n');
      
      // PASO 4: Verifico que se eliminó
      const verificar = publicaciones.buscarPorId(idEliminar);
      if (verificar === null) {
        console.log('✓ Verificado: La publicación ya no existe');
      }
    } else {
      console.log('❌ Error al eliminar la publicación');
    }
  }
}

console.log('\n========================================');
