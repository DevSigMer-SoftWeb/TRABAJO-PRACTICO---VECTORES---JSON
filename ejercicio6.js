/*6. Sistema de Venta de Entradas para Eventos:
Verifica si todavía queda al menos un ticket de tipo 'VIP' disponible (es decir, 
con vendido: false) para el 'Concierto Rock'. El resultado debe ser un valor booleano 
(true o false).*/

const tickets = require('./tickets.json');

const vipDisponible = tickets.some(t => 
    t.evento === "Concierto Rock" && t.tipo === "VIP" && !t.vendido
);

console.log(vipDisponible);