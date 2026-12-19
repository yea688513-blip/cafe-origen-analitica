const generarVentas = require('./generador.js');
const {
    totalVendido,
    unidadesVendidas,
    ticketPromedio,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    ventasPorCiudad,
    clientesRecurrentes,
    clientesRecurrentesSet,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    comboRegalo,
    mejorSemana
} = require('./analitica.js');
const catalogo = require('./catalogo.js');
const ventasDiarias = require('./septiembre.js');

function totalPorCiudadV01(ventas) {
    const listaCiudad = [...new Set(ventas.map(venta => venta.ciudad.trim().toLowerCase()))];
    const totalPC = {};
    for (const ciudad of listaCiudad) {
        totalPC[ciudad] = ventasPorCiudad(ventas, ciudad);
    }
    return totalPC;
}

function unidadesPorProductoV01(ventas) {
    const listaProductos = [...new Set(ventas.map(venta => venta.producto))];
    const unidadesPC = {};
    for (const producto of listaProductos) {
        unidadesPC[producto] = 0;
        for (const venta of ventas) {
            if (producto === venta.producto) {
                unidadesPC[producto] += venta.cantidad;
            }
        }
    }
    return unidadesPC;
}

function ejecutarV01(ventas) {
    totalVendido(ventas);
    unidadesVendidas(ventas);
    ticketPromedio(ventas);
    totalPorCiudadV01(ventas);
    unidadesPorProductoV01(ventas);
    topProductosPorValor(ventas, 3);
    ventasDelDia(ventas, '2026-09-01');
    ventasDelDia(ventas, '2026-10-01');
    clientesRecurrentes(ventas);
}

function ejecutarV10(ventas) {
    totalVendido(ventas);
    unidadesVendidas(ventas);
    ticketPromedio(ventas);
    totalPorCiudad(ventas);
    unidadesPorProducto(ventas);
    topProductosPorValor(ventas, 3);
    ventasDelDia(ventas, '2026-09-01');
    ventasDelDia(ventas, '2026-10-01');
    clientesRecurrentesSet(ventas);
    productoEstrellaPorCiudad(ventas);
    comboRegalo(catalogo, 87000);
    primerClienteUnico(ventas);
    mejorSemana(ventasDiarias, 7);
}

function medirMs(funcion, ventas) {
    const inicio = process.hrtime.bigint();
    funcion(ventas);
    return Number(process.hrtime.bigint() - inicio) / 1e6;
}

const resultados = [];
for (const n of [10000, 100000]) {
    const ventas = generarVentas(n);
    const msV10 = medirMs(ejecutarV10, ventas);

    if (n === 10000) {
        const msV01 = medirMs(ejecutarV01, ventas);
        resultados.push({
            ventas: n,
            v01Ms: Number(msV01.toFixed(2)),
            v10Ms: Number(msV10.toFixed(2)),
            mejora: `${(msV01 / msV10).toFixed(1)}x`
        });
    } else {
        resultados.push({
            ventas: n,
            v01Ms: 'Omitido (O(n^2) muy lento)',
            v10Ms: Number(msV10.toFixed(2)),
            mejora: 'Calculado por proyeccion'
        });
    }
}

console.log('Comparacion de rendimiento v0.1 vs v1.0 (ms):');
console.table(resultados);
