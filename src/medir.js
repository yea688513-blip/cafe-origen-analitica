const ventasOriginales = require("./datos.js");
const {
    totalVendidoInstrumentado,
    ventaMayorInstrumentada,
    totalPorCiudadInstrumentado,
    primeraVentaInstrumentada
} = require("./analitica.js");

const tamanos = [100, 1000, 10000, 100000];
const resultados = [];

for (let n of tamanos) {
    const ventas = [];

    // Repetimos las ventas de ejemplo hasta completar la cantidad n.
    for (let i = 0; i < n; i++) {
        ventas[i] = ventasOriginales[i % ventasOriginales.length];
    }

    const contadorTotal = { elementos: 0, comparaciones: 0 };
    totalVendidoInstrumentado(ventas, contadorTotal);

    const contadorMayor = { elementos: 0, comparaciones: 0 };
    ventaMayorInstrumentada(ventas, contadorMayor);

    const contadorCiudad = { elementos: 0, comparaciones: 0 };
    totalPorCiudadInstrumentado(ventas, contadorCiudad);

    const contadorPrimera = { elementos: 0, comparaciones: 0 };
    primeraVentaInstrumentada(ventas, contadorPrimera);

    resultados.push({
        n: n,
        totalVendido: contadorTotal.elementos + contadorTotal.comparaciones,
        ventaMayor: contadorMayor.elementos + contadorMayor.comparaciones,
        totalPorCiudad: contadorCiudad.elementos + contadorCiudad.comparaciones,
        primeraVenta: contadorPrimera.elementos + contadorPrimera.comparaciones
    });
}

console.table(resultados);
