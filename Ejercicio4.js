/*4. Feed de Red Social :
Ordena la lista de posts de forma descendente, desde el que tiene más likes hasta el 
que tiene menos. El array original debe ser modificado.*/

const posts = require('./posts.json');

posts.sort((a, b) => b.likes - a.likes);

console.log(posts);