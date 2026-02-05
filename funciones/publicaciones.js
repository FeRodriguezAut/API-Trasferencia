// FUNCIONES PARA PUBLICACIONES

// Traigo los datos
const { publicaciones } = require('../datos/transferencia');

// Función para obtener todas las publicaciones
function obtenerTodas() {
  return publicaciones;
}

// Función para buscar una publicación por ID
function buscarPorId(id) {
  const encontrada = publicaciones.find(pub => pub.id === id);
  return encontrada || null;
}

// Función para contar publicaciones por usuario
function contarPorUsuario() {
  const conteo = {};
  
  for (let pub of publicaciones) {
    if (conteo[pub.usuarioId]) {
      conteo[pub.usuarioId] = conteo[pub.usuarioId] + 1;
    } else {
      conteo[pub.usuarioId] = 1;
    }
  }
  
  return conteo;
}

// Función para eliminar una publicación
function eliminar(id) {
  const indice = publicaciones.findIndex(pub => pub.id === id);
  
  if (indice !== -1) {
    publicaciones.splice(indice, 1);
    return true;
  }
  
  return false;
}

// Exporto las funciones
module.exports = {
  obtenerTodas,
  buscarPorId,
  contarPorUsuario,
  eliminar
};
