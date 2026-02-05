// DATOS DEL SISTEMA
// Aquí están todos los datos que usaremos en los ejercicios

// USUARIOS (10 total: 7 activos, 3 inactivos)
const usuarios = [
  { id: 1, nombre: "Juan Pérez", activo: true },
  { id: 2, nombre: "María García", activo: true },
  { id: 3, nombre: "Carlos López", activo: false },
  { id: 4, nombre: "Ana Martínez", activo: true },
  { id: 5, nombre: "Pedro Rodríguez", activo: true },
  { id: 6, nombre: "Laura Fernández", activo: false },
  { id: 7, nombre: "Diego Sánchez", activo: true },
  { id: 8, nombre: "Carmen Ruiz", activo: true },
  { id: 9, nombre: "José Díaz", activo: false },
  { id: 10, nombre: "Isabel Torres", activo: true }
];

// PUBLICACIONES (10 total)
const publicaciones = [
  { id: 1, usuarioId: 1, titulo: "Mi primer post", contenido: "Hola mundo" },
  { id: 2, usuarioId: 1, titulo: "Segundo post", contenido: "Aprendiendo Node.js" },
  { id: 3, usuarioId: 2, titulo: "JavaScript es genial", contenido: "Me encanta programar" },
  { id: 4, usuarioId: 4, titulo: "Arrays en JS", contenido: "Los arrays son útiles" },
  { id: 5, usuarioId: 5, titulo: "Funciones", contenido: "Las funciones son bloques de código" },
  { id: 6, usuarioId: 7, titulo: "Objetos", contenido: "Los objetos tienen propiedades" },
  { id: 7, usuarioId: 7, titulo: "Módulos", contenido: "Los módulos organizan el código" },
  { id: 8, usuarioId: 8, titulo: "Git básico", contenido: "Comandos esenciales de Git" },
  { id: 9, usuarioId: 8, titulo: "Node.js", contenido: "JavaScript en el servidor" },
  { id: 10, usuarioId: 10, titulo: "Async/Await", contenido: "Manejo de asincronía" }
];

// COMENTARIOS (10 total)
const comentarios = [
  { id: 1, publicacionId: 1, contenido: "Excelente post" },
  { id: 2, publicacionId: 1, contenido: "Muy útil" },
  { id: 3, publicacionId: 2, contenido: "Gracias por compartir" },
  { id: 4, publicacionId: 3, contenido: "Totalmente de acuerdo" },
  { id: 5, publicacionId: 3, contenido: "Me ayudó mucho" },
  { id: 6, publicacionId: 4, contenido: "Buen ejemplo" },
  { id: 7, publicacionId: 6, contenido: "Interesante" },
  { id: 8, publicacionId: 7, contenido: "Muy claro" },
  { id: 9, publicacionId: 10, contenido: "Perfecto" },
  { id: 10, publicacionId: 10, contenido: "Justo lo que necesitaba" }
];

// Exporto todo para que otros archivos puedan usarlo
module.exports = {
  usuarios,
  publicaciones,
  comentarios
};
