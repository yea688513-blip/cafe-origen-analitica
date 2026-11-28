const ventas = require('./datos.js');
const {
  totalVendido,
  totalVendidoM,
  unidadesVendidas,
  unidadesVendidasM,
  ventasPorCiudad,
  ventasPorCiudadM,
} = require('./analitica.js');

const comparaciones = [
  ['totalVendido', totalVendido(ventas), totalVendidoM(ventas)],
  ['unidadesVendidas', unidadesVendidas(ventas), unidadesVendidasM(ventas)],
  ['ventasPorCiudad', ventasPorCiudad(ventas, 'medellín'), ventasPorCiudadM(ventas, 'medellín')]
];

for (const [indicador, resultadoCiclo, resultadoMetodos] of comparaciones) {
  console.log(`${indicador}: ${Object.is(resultadoCiclo, resultadoMetodos) ? 'OK' : 'DIFERENTE'}`);
};



