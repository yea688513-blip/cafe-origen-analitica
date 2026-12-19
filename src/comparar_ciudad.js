const generarVentas = require('./generador.js');
const {
    totalCiudadCadena,
    totalCiudadUnaPasada
} = require('./analitica.js');

const ventas = generarVentas(10000);
const ciudad = 'Bogotá';
const inicioCadena = performance.now();
const resultadoCadena = totalCiudadCadena(ventas, ciudad);
const tiempoCadenaMs = performance.now() - inicioCadena;

const inicioPasada = performance.now();
const resultadoPasada = totalCiudadUnaPasada(ventas, ciudad);
const tiempoPasadaMs = performance.now() - inicioPasada;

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
