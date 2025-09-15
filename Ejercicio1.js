/*1. Sistema de Calificaciones de Estudiantes:
Obtén una nueva lista que contenga únicamente los nombres de los estudiantes que 
aprobaron, considerando que la nota para aprobar es de 70 o más.*/

const estudiantes = require('./estudiantes.json');

const listaEstudiantes = estudiantes 
.filter(e => e.nota >=70) 
.map(e => e.nombre);

console.log("Los estudiantes aprobados son: ",listaEstudiantes);