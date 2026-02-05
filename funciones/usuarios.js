// FUNCIONES PARA USUARIOS

// Traigo los datos
const { usuarios } = require('../datos/transferencia');

// Función para obtener usuarios activos
function obtenerActivos() {
  return usuarios.filter(usuario => usuario.activo === true);
}

// Función para obtener todos los usuarios
function obtenerTodos() {
  return usuarios;
}

// Función para buscar un usuario por ID
function buscarPorId(id) {
  const encontrado = usuarios.find(usuario => usuario.id === id);
  return encontrado || null;
}

// Exporto las funciones para que otros archivos las usen
module.exports = {
  obtenerActivos,
  obtenerTodos,
  buscarPorId
};
