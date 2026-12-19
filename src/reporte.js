const ventasDia1 = require('./datos.js');
const catalogo = require('./catalogo.js');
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
    mejorSemana,
    ventasDiarias
} = require('./analitica.js');

const argumento = process.argv[2];
let ventas = ventasDia1;
let origenDatos = 'Datos reales del Dia 1 (12 registros)';

if (argumento !== undefined) {
    const n = +argumento;
    if (n % 1 !== 0 || n < 0) {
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
    console.log('--------------------------------------------------------------');
}

function imprimirResumenDia(etiqueta, fecha) {
    const delDia = ventasDelDia(ventas, fecha);
    if (delDia.length === 0) {
        console.log(`${etiqueta} (${fecha}): sin ventas registradas | Total: $ 0 | Ticket: $ 0`);
        return;
    }
    const total = formatoPesos(totalVendido(delDia));
    const ticket = formatoPesos(Math.floor(ticketPromedio(delDia) + 0.5));
    console.log(`${etiqueta} (${fecha}): ${delDia.length} ventas | ${unidadesVendidas(delDia)} und | Total: ${total} | Ticket: ${ticket}`);
}

console.time('Tiempo total de ejecucion');

console.log('==============================================================');
console.log('        REPORTE DE VENTAS - CAFE ORIGEN ANALITICA v1.0');
console.log(`        ${origenDatos}`);
console.log('==============================================================');

titulo('1. RESUMEN GENERAL');
console.log(`Registros de venta: ${ventas.length.toLocaleString('es-CO')}`);
console.log(`Unidades vendidas: ${unidadesVendidas(ventas).toLocaleString('es-CO')}`);
console.log(`Total vendido: ${formatoPesos(totalVendido(ventas))}`);
console.log(`Ticket promedio: ${formatoPesos(Math.floor(ticketPromedio(ventas) + 0.5))}`);

titulo('2. VENTAS POR CIUDAD');
for (const [ciudad, total] of Object.entries(totalPorCiudad(ventas))) {
    console.log(`${ciudad}: ${formatoPesos(total)}`);
}

titulo('3. UNIDADES POR PRODUCTO');
for (const [producto, unidades] of Object.entries(unidadesPorProducto(ventas))) {
    const etiqueta = unidades === 1 ? 'unidad' : 'unidades';
    console.log(`${producto}: ${unidades.toLocaleString('es-CO')} ${etiqueta}`);
}

titulo('4. TOP 3 DE PRODUCTOS POR VALOR');
let indiceTop = 0;
for (const [producto, total] of topProductosPorValor(ventas, 3)) {
    indiceTop++;
    const nombre = `${indiceTop}. ${producto}`;
    console.log(`${nombre}: ${formatoPesos(total)}`);
}

titulo('5. RESUMEN DIARIO (CON VENTAS Y SIN VENTAS)');
imprimirResumenDia('Dia con ventas', '2026-09-01');
imprimirResumenDia('Dia sin ventas', '2026-10-01');

titulo('6. CLIENTES RECURRENTES');
const recurrentes = clientesRecurrentesSet(ventas);
console.log(`Total de clientes recurrentes: ${recurrentes.length.toLocaleString('es-CO')}`);
if (recurrentes.length === 0) {
    console.log('No se encontraron clientes recurrentes.');
} else if (recurrentes.length <= 20) {
    console.log('Lista:');
    for (const cliente of recurrentes) {
        console.log(cliente);
    }
} else {
    console.log('Primeros 10:');
    const primeros = recurrentes.slice(0, 10);
    for (const cliente of primeros) {
        console.log(cliente);
    }
}

titulo('7. PRODUCTO ESTRELLA POR CIUDAD');
for (const [ciudad, producto] of Object.entries(productoEstrellaPorCiudad(ventas))) {
    console.log(`${ciudad}: ${producto}`);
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

console.timeEnd('Tiempo total de ejecucion');
console.log('==============================================================');

