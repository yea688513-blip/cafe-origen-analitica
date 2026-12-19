const ventasDia1 = require('./datos.js');
const catalogo = require('./catalogo.js');
const ventasDiarias = require('./septiembre.js');
const generarVentas = require('./generador.js');
const {
    totalVendido,
    unidadesVendidas,
    ticketPromedio,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    clientesRecurrentesSet,
    productoEstrellaPorCiudad,
    comboRegalo,
    primerClienteUnico,
    mejorSemana
} = require('./analitica.js');

const LINEA_DOBLE = '==============================================================';
const LINEA_SIMPLE = '--------------------------------------------------------------';
const argumento = process.argv[2];
let ventas = ventasDia1;
let origenDatos = 'Datos reales del Dia 1 (12 registros)';

if (argumento !== undefined) {
    const n = Number(argumento);
    if (!Number.isInteger(n) || n < 0) {
        console.log('Uso: node src/reporte.js [cantidad_entera_no_negativa]');
        process.exit(1);
    }
    ventas = generarVentas(n);
    origenDatos = `Datos generados (${n.toLocaleString('es-CO')} registros)`;
}

function formatoPesos(valor) {
    return `$ ${valor.toLocaleString('es-CO')}`;
}

function titulo(texto) {
    console.log(`\n${texto}`);
    console.log(LINEA_SIMPLE);
}

function imprimirResumenDia(etiqueta, fecha) {
    const delDia = ventasDelDia(ventas, fecha);
    if (delDia.length === 0) {
        console.log(`${etiqueta} (${fecha}): sin ventas registradas | Total: $ 0 | Ticket: $ 0`);
        return;
    }
    const total = formatoPesos(totalVendido(delDia));
    const ticket = formatoPesos(Math.round(ticketPromedio(delDia)));
    console.log(`${etiqueta} (${fecha}): ${delDia.length} ventas | ${unidadesVendidas(delDia)} und | Total: ${total} | Ticket: ${ticket}`);
}

const inicio = process.hrtime.bigint();

console.log(LINEA_DOBLE);
console.log('        REPORTE DE VENTAS - CAFE ORIGEN ANALITICA v1.0');
console.log(`        ${origenDatos}`);
console.log(LINEA_DOBLE);

titulo('1. RESUMEN GENERAL');
console.log(`${'Registros de venta:'.padEnd(32)} ${ventas.length.toLocaleString('es-CO')}`);
console.log(`${'Unidades vendidas:'.padEnd(32)} ${unidadesVendidas(ventas).toLocaleString('es-CO')}`);
console.log(`${'Total vendido:'.padEnd(32)} ${formatoPesos(totalVendido(ventas))}`);
console.log(`${'Ticket promedio:'.padEnd(32)} ${formatoPesos(Math.round(ticketPromedio(ventas)))}`);

titulo('2. VENTAS POR CIUDAD');
for (const [ciudad, total] of Object.entries(totalPorCiudad(ventas))) {
    console.log(`${ciudad.padEnd(40)} ${formatoPesos(total).padStart(20)}`);
}

titulo('3. UNIDADES POR PRODUCTO');
for (const [producto, unidades] of Object.entries(unidadesPorProducto(ventas))) {
    console.log(`${producto.padEnd(40)} ${`${unidades.toLocaleString('es-CO')} unidades`.padStart(20)}`);
}

titulo('4. TOP 3 DE PRODUCTOS POR VALOR');
topProductosPorValor(ventas, 3).forEach(([producto, total], indice) => {
    const nombre = `${indice + 1}. ${producto}`;
    console.log(`${nombre.padEnd(40)} ${formatoPesos(total).padStart(20)}`);
});

titulo('5. RESUMEN DIARIO (CON VENTAS Y SIN VENTAS)');
imprimirResumenDia('Dia con ventas', '2026-09-01');
imprimirResumenDia('Dia sin ventas', '2026-10-01');

titulo('6. CLIENTES RECURRENTES');
const recurrentes = clientesRecurrentesSet(ventas);
console.log(`Total de clientes recurrentes: ${recurrentes.length.toLocaleString('es-CO')}`);
if (recurrentes.length === 0) {
    console.log('No se encontraron clientes recurrentes.');
} else if (recurrentes.length <= 20) {
    console.log(`Lista: ${recurrentes.join(', ')}`);
} else {
    console.log(`Primeros 10: ${recurrentes.slice(0, 10).join(', ')}...`);
}

titulo('7. PRODUCTO ESTRELLA POR CIUDAD');
for (const [ciudad, producto] of Object.entries(productoEstrellaPorCiudad(ventas))) {
    console.log(`${ciudad.padEnd(25)} ${producto}`);
}

titulo('8. COMBO DE REGALO SUGERIDO ($ 87.000)');
const combo = comboRegalo(catalogo, 87000);
if (combo) {
    console.log(`${combo[0].producto} (${formatoPesos(combo[0].precio)}) + ${combo[1].producto} (${formatoPesos(combo[1].precio)})`);
} else {
    console.log('No hay combinacion exacta para $ 87.000.');
}

titulo('9. CLIENTE PARA CUPON (PRIMER CLIENTE UNICO)');
const clienteCupon = primerClienteUnico(ventas);
console.log(clienteCupon ? `Cliente seleccionado: ${clienteCupon}` : 'No hay clientes con una sola compra.');

titulo('10. MEJOR SEMANA DE SEPTIEMBRE (EN MILES DE PESOS)');
const racha = mejorSemana(ventasDiarias, 7);
if (racha) {
    console.log(`Dia de inicio: ${racha.diaInicio} (dias ${racha.diaInicio} al ${racha.diaInicio + 6}) | Total: $ ${racha.total.toLocaleString('es-CO')} mil`);
} else {
    console.log('No hay suficientes dias para calcular la semana.');
}

const duracionMs = Number(process.hrtime.bigint() - inicio) / 1e6;
console.log(`\nTiempo total de ejecucion: ${duracionMs.toFixed(2)} ms`);
console.log(LINEA_DOBLE);
