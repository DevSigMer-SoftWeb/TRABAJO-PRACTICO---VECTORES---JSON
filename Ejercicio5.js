/*5. Historial de Compras de Clientes
Crea un objeto que resuma el gasto total por cada cliente. Las claves del objeto 
resultante deben ser los clienteId y los valores deben ser la suma total de sus compras.*/

const ordenes = require('./ordenes.json');

const gastoPorCliente = ordenes.reduce((acum, orden) => {
    acum[orden.clienteId] = (acum[orden.clienteId] || 0) + orden.total;
    return acum;
}, {});

console.log(gastoPorCliente);