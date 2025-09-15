/*3. Gestión de Empleados en una Empresa:
Busca al empleado con el id 'emp-003'. Si lo encuentras, crea un nuevo array de 
empleados donde este empleado tenga un aumento de salario del 15%. Los demás 
empleados deben permanecer igual. */

const empleados = require('./empleados.json');

const empleadosActualizados = empleados.map(e => {
    if (e.id === "emp-003") {
    return {
        ...e,
      salario: e.salario * 1.15
    };
}
return e;
});

console.log(empleadosActualizados);
