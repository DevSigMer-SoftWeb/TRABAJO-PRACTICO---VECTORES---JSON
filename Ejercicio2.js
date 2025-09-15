/*2. Biblioteca Digital de Libros:
Calcula el número total de páginas que una persona tendría que leer 
para terminar todos los libros de la lista. */

const libros = require('./libros.json');

const paginasTotalLeer = libros.reduce((acumulador, libro) => { 
    return acumulador + libro.paginas; 
}, 0);

console.log("Págimas total para leer: ", paginasTotalLeer);
