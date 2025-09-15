/*8. Catálogo de Películas:
Genera un nuevo array de strings. Cada string debe tener el formato:  "Título de la 
Película", del director Director (Año)". Por ejemplo: "Inception, del director Christopher 
Nolan (2010)".*/

const peliculas = require('./peliculas.json');

const catalogoStrings = peliculas.map(p => 
    `${p.titulo}, del director ${p.director} (${p.ano})`
);

console.log(catalogoStrings);