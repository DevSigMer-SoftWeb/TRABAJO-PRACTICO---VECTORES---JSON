/*7. Gestor de Tareas de Proyecto:
Determina si todas las tareas con prioridad 'Alta' ya han sido completadas. 
El resultado debe ser un valor booleano*/

const tareas = require('./tareas.json');

const todasAltasCompletadas = tareas
    .filter(t => t.prioridad === "Alta")
    .every(t => t.completada);

console.log(todasAltasCompletadas);