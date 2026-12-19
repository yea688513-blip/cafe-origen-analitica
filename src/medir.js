const generarVentas = require('./generador.js');
const {
    totalVendidoInstrumentado,
    ventaMayorInstrumentada,
    totalPorCiudadInstrumentado,
    primeraVentaInstrumentada
} = require('./analitica.js');

const tamanos = [100, 1000, 10000, 100000];
const resultados = [];

for (const n of tamanos) {
    const ventas = generarVentas(n);

    const contadorTotal = { elementos: 0, comparaciones: 0 };
    totalVendidoInstrumentado(ventas, contadorTotal);

    const contadorMayor = { elementos: 0, comparaciones: 0 };
    ventaMayorInstrumentada(ventas, contadorMayor);

    const contadorCiudad = { elementos: 0, comparaciones: 0 };
    totalPorCiudadInstrumentado(ventas, contadorCiudad);

    const contadorPrimera = { elementos: 0, comparaciones: 0 };
    primeraVentaInstrumentada(ventas, contadorPrimera);

    resultados.push({
        n,
        totalVendido: contadorTotal.elementos + contadorTotal.comparaciones,
        ventaMayor: contadorMayor.elementos + contadorMayor.comparaciones,
        totalPorCiudad: contadorCiudad.elementos + contadorCiudad.comparaciones,
        primeraVenta: contadorPrimera.elementos + contadorPrimera.comparaciones
    });
}

console.table(resultados);
