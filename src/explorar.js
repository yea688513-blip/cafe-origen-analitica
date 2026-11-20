const ventas = require('./datos.js'); 

console.log("El numero de registros es: ",ventas.length);
console.log("El primer registro es: ",ventas[0], "El ultimo registro es: ",ventas[ventas.length-1]);
console.log("El producto del registro en la posicion 4 es: ",ventas[4].producto);

console.table(ventas);