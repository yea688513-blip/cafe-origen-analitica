const generarVentas = require('./generador.js');
const {
    totalCiudadCadena,
    totalCiudadUnaPasada
} = require('./analitica.js');

const ventas = generarVentas(10000);
const ciudad = 'Bogotá';
const inicioCadena = process.hrtime.bigint();
const resultadoCadena = totalCiudadCadena(ventas, ciudad);
const tiempoCadenaMs = Number(process.hrtime.bigint() - inicioCadena) / 1e6;

const inicioPasada = process.hrtime.bigint();
const resultadoPasada = totalCiudadUnaPasada(ventas, ciudad);
const tiempoPasadaMs = Number(process.hrtime.bigint() - inicioPasada) / 1e6;

console.log({
    ventas: ventas.length,
    ciudad,
    totalCiudadCadena: resultadoCadena,
    totalCiudadUnaPasada: resultadoPasada,
    tiempoCadenaMs: Number(tiempoCadenaMs.toFixed(3)),
    tiempoPasadaMs: Number(tiempoPasadaMs.toFixed(3)),
    coinciden: resultadoCadena === resultadoPasada
});

if (resultadoCadena !== resultadoPasada) {
    process.exitCode = 1;
}
