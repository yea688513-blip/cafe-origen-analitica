const generarVentas = require("./generador.js");
const {
  totalCiudadCadena,
  totalCiudadCadenaMetodos
} = require("./analitica.js");

const ventas = generarVentas(10000);
const ciudad = "Bogotá";
const totalCiclo = totalCiudadCadena(ventas, ciudad);
const totalMetodos = totalCiudadCadenaMetodos(ventas, ciudad);

console.log({
  ventas: ventas.length,
  ciudad,
  totalCiclo,
  totalMetodos,
  coinciden: totalCiclo === totalMetodos
});

if (totalCiclo !== totalMetodos) {
  process.exitCode = 1;
}
