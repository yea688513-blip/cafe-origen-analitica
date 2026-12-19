const ventas = require('./datos.js');
const catalogo = require('./catalogo.js');
const {
    comboRegaloBruta,
    comboRegalo,
    productoEstrellaPorCiudad,
    primerClienteUnico
} = require('./analitica.js');

console.log('=== COMBOS DE REGALO ===');
for (const valor of [87000, 61000, 50000]) {
    const bruta = comboRegaloBruta(catalogo, valor);
    const optimizada = comboRegalo(catalogo, valor);
    console.log(`Valor ${valor}:`);
    console.log('  bruta:', bruta ? `${bruta[0].producto} + ${bruta[1].producto}` : null);
    console.log('  optimizada:', optimizada ? `${optimizada[0].producto} + ${optimizada[1].producto}` : null);
}

console.log('\n=== PRODUCTO ESTRELLA POR CIUDAD ===');
console.log('Dia 1:', productoEstrellaPorCiudad(ventas));
console.log('Vacio:', productoEstrellaPorCiudad([]));

console.log('\n=== PRIMER CLIENTE UNICO ===');
console.log('Dia 1:', primerClienteUnico(ventas));
console.log('Vacio:', primerClienteUnico([]));
