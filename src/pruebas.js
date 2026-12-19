const ventas = require('./datos.js');
const {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad
} = require('./analitica.js');

const unaVenta = [ventas[0]];
const vacio = [];

console.log('=== 1. ARREGLO COMPLETO (12 registros) ===');
console.log('valorVenta(ventas[0]):', valorVenta(ventas[0]));
console.log('totalVendido:', totalVendido(ventas));
console.log('unidadesVendidas:', unidadesVendidas(ventas));
console.log('ventaMayor:', ventaMayor(ventas));
console.log('ticketPromedio:', ticketPromedio(ventas));
console.log('ventasPorCiudad("Medellín"):', ventasPorCiudad(ventas, 'Medellín'));

console.log('\n=== 2. ARREGLO DE UN SOLO ELEMENTO ===');
console.log('totalVendido:', totalVendido(unaVenta));
console.log('unidadesVendidas:', unidadesVendidas(unaVenta));
console.log('ventaMayor:', ventaMayor(unaVenta));
console.log('ticketPromedio:', ticketPromedio(unaVenta));
console.log('ventasPorCiudad("Medellín"):', ventasPorCiudad(unaVenta, 'Medellín'));

console.log('\n=== 3. ARREGLO VACIO [] ===');
console.log('totalVendido([]):', totalVendido(vacio));
console.log('unidadesVendidas([]):', unidadesVendidas(vacio));
console.log('ventaMayor([]):', ventaMayor(vacio));
console.log('ticketPromedio([]):', ticketPromedio(vacio));
console.log('ventasPorCiudad([], "Medellín"):', ventasPorCiudad(vacio, 'Medellín'));
