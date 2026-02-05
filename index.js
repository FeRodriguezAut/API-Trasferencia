// EJERCICIO 1: Usuarios activos y sus publicaciones
// Archivo principal que ejecuta todo

// Traigo las funciones que creé
const usuarios = require('./funciones/usuarios');
const publicaciones = require('./funciones/publicaciones');

console.log('========================================');
console.log('EJERCICIO 1: Usuarios y Publicaciones');
console.log('========================================\n');

// PASO 1: Obtengo los usuarios activos
const usuariosActivos = usuarios.obtenerActivos();
console.log(`Total de usuarios activos: ${usuariosActivos.length}\n`);

// PASO 2: Cuento las publicaciones por cada usuario
const conteoPublicaciones = publicaciones.contarPorUsuario();

// PASO 3: Combino la información
// Aquí uso map() para crear un nuevo array con la info que necesito
const resultado = usuariosActivos.map(usuario => {
  // Busco cuántas publicaciones tiene este usuario
  // Si no tiene ninguna, pongo 0
  const cantidad = conteoPublicaciones[usuario.id] || 0;
  
  return {
    nombre: usuario.nombre,
    publicaciones: cantidad
  };
});

// PASO 4: Ordeno de mayor a menor cantidad de publicaciones
// sort() ordena el array
resultado.sort((a, b) => b.publicaciones - a.publicaciones);

// PASO 5: Muestro los resultados
console.log('RESULTADOS:');
console.log('----------------------------------------\n');

resultado.forEach((usuario, index) => {
  console.log(`${index + 1}. ${usuario.nombre}`);
  console.log(`   Publicaciones: ${usuario.publicaciones}\n`);
});

// PASO 6: Muestro estadísticas
console.log('========================================');
console.log('ESTADÍSTICAS:');

// Cuento el total de publicaciones
let total = 0;
for (let user of resultado) {
  total = total + user.publicaciones;
}

// Cuento usuarios sin publicaciones
let sinPublicaciones = 0;
for (let user of resultado) {
  if (user.publicaciones === 0) {
    sinPublicaciones = sinPublicaciones + 1;
  }
}

console.log(`Total de publicaciones: ${total}`);
console.log(`Usuarios sin publicaciones: ${sinPublicaciones}`);
console.log('========================================');
