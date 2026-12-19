const ventas = require('./datos.js');
const {
    totalVendido,
    totalVendidoM,
    unidadesVendidas,
    unidadesVendidasM,
    ventasPorCiudad,
    ventasPorCiudadM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor
} = require('./analitica.js');

const ordenOriginal = ventas.map(venta => venta.id);

const comparaciones = [
    ['totalVendido', totalVendido(ventas), totalVendidoM(ventas)],
    ['unidadesVendidas', unidadesVendidas(ventas), unidadesVendidasM(ventas)],
    ['ventasPorCiudad', ventasPorCiudad(ventas, 'medellín'), ventasPorCiudadM(ventas, 'medellín')]
];

for (const [indicador, resultadoCiclo, resultadoMetodos] of comparaciones) {
    console.log(`${indicador}: ${Object.is(resultadoCiclo, resultadoMetodos) ? 'OK' : 'DIFERENTE'}`);
}

const porCiudad = totalPorCiudad(ventas);
const ciudades = Object.keys(porCiudad);
console.log('totalPorCiudad (4 ciudades sin duplicados):', ciudades.length === 4 ? 'OK' : 'DIFERENTE', porCiudad);

const porProducto = unidadesPorProducto(ventas);
console.log('unidadesPorProducto:', porProducto);

const top3 = topProductosPorValor(ventas, 3);
console.log('topProductosPorValor(ventas, 3):', top3);

function arreglosIguales(primero, segundo) {
    if (primero.length !== segundo.length) {
        return false;
    }
    for (let i = 0; i < primero.length; i++) {
        if (primero[i] !== segundo[i]) {
            return false;
        }
    }
    return true;
}

const ordenFinal = ventas.map(venta => venta.id);
const sinMutar = arreglosIguales(ordenOriginal, ordenFinal);
console.log('orden original conservado:', sinMutar ? 'OK' : 'DIFERENTE');
