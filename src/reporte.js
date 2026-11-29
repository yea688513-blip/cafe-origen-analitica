const ventas = require('./datos.js');
const {
    totalVendido,
    unidadesVendidas,
    ticketPromedio,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor
} = require('./analitica.js');

const ANCHO = 58;

function formatoPesos(valor) {
    return `$ ${valor.toLocaleString('es-CO')}`;
}

function titulo(texto) {
    console.log(`\n${texto}`);
    console.log('-'.repeat(ANCHO));
}

console.log('='.repeat(ANCHO));
console.log('             REPORTE DE VENTAS - CAFÉ ORIGEN');
console.log('='.repeat(ANCHO));

titulo('1. RESUMEN GENERAL');
console.log(`${'Registros de venta:'.padEnd(30)} ${ventas.length}`);
console.log(`${'Unidades vendidas:'.padEnd(30)} ${unidadesVendidas(ventas)}`);
console.log(`${'Total vendido:'.padEnd(30)} ${formatoPesos(totalVendido(ventas))}`);
console.log(`${'Ticket promedio:'.padEnd(30)} ${formatoPesos(Math.round(ticketPromedio(ventas)))}`);

titulo('2. VENTAS POR CIUDAD');
for (const [ciudad, total] of Object.entries(totalPorCiudad(ventas))) {
    console.log(`${ciudad.padEnd(38)} ${formatoPesos(total).padStart(18)}`);
}

titulo('3. UNIDADES POR PRODUCTO');
for (const [producto, unidades] of Object.entries(unidadesPorProducto(ventas))) {
    console.log(`${producto.padEnd(38)} ${`${unidades} unidades`.padStart(18)}`);
}

titulo('4. TOP 3 DE PRODUCTOS POR VALOR');
topProductosPorValor(ventas, 3).forEach(([producto, total], indice) => {
    const nombre = `${indice + 1}. ${producto}`;
    console.log(`${nombre.padEnd(38)} ${formatoPesos(total).padStart(18)}`);
});

console.log('\n' + '='.repeat(ANCHO));
