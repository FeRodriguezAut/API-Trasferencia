// FUNCIONES PARA COMENTARIOS

// Traigo los datos
const { comentarios } = require('../datos/transferencia');

// Función para obtener todos los comentarios
function obtenerTodos() {
  return comentarios;
}

// Función para obtener comentarios de una publicación específica
function obtenerDePublicacion(publicacionId) {
  return comentarios.filter(com => com.publicacionId === publicacionId);
}

// Función para contar comentarios de una publicación
function contarPorPublicacion(publicacionId) {
  const comentariosPublicacion = comentarios.filter(com => com.publicacionId === publicacionId);
  return comentariosPublicacion.length;
}

// Exporto las funciones
module.exports = {
  obtenerTodos,
  obtenerDePublicacion,
  contarPorPublicacion
};
