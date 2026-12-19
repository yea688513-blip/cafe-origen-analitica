const ventas = require('./datos.js');
const catalogo = require('./catalogo.js');
const ventasDiarias = require('./septiembre.js');
const {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad,
    comboRegaloBruta,
    comboRegalo,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    mejorSemanaBruta,
    mejorSemana,
    parMasCercano
} = require('./analitica.js');

const unaVenta = [ventas[0]];
const vacio = [];

console.log('=== INDICADORES ===');
console.log('Valor de la primera venta:', valorVenta(ventas[0]));
console.log('Total vendido:', totalVendido(ventas));
console.log('Unidades vendidas:', unidadesVendidas(ventas));
console.log('Venta mayor:', ventaMayor(ventas));
console.log('Ticket promedio:', ticketPromedio(ventas));
console.log('Total de Medellín:', ventasPorCiudad(ventas, 'Medellín'));
console.log('Una venta:', totalVendido(unaVenta), unidadesVendidas(unaVenta), ticketPromedio(unaVenta));
console.log('Arreglo vacio:', totalVendido(vacio), unidadesVendidas(vacio), ventaMayor(vacio), ticketPromedio(vacio));

console.log('\n=== COMBOS Y FRECUENCIAS ===');
for (const valor of [87000, 61000, 50000]) {
    const bruta = comboRegaloBruta(catalogo, valor);
    const optimizada = comboRegalo(catalogo, valor);
    console.log('Valor:', valor, 'Bruta:', bruta, 'Optimizada:', optimizada);
}
console.log('Producto estrella:', productoEstrellaPorCiudad(ventas));
console.log('Producto estrella vacio:', productoEstrellaPorCiudad(vacio));
console.log('Primer cliente unico:', primerClienteUnico(ventas));
console.log('Primer cliente unico vacio:', primerClienteUnico(vacio));

console.log('\n=== MEJOR SEMANA ===');
const semanaBruta = mejorSemanaBruta(ventasDiarias, 7);
const semanaRapida = mejorSemana(ventasDiarias, 7);
console.log('Septiembre fuerza bruta:', semanaBruta);
console.log('Septiembre ventana:', semanaRapida);
console.log('Coinciden:', semanaBruta.diaInicio === semanaRapida.diaInicio && semanaBruta.total === semanaRapida.total);
console.log('K mayor que los dias:', mejorSemana(ventasDiarias, 40));

const dias = [];
for (let i = 0; i < 100000; i++) {
    dias.push(Math.floor(Math.random() * 1000) + 100);
}
console.time('Mejor semana fuerza bruta 100000 dias');
const semanaGrandeBruta = mejorSemanaBruta(dias, 7);
console.timeEnd('Mejor semana fuerza bruta 100000 dias');
console.time('Mejor semana ventana 100000 dias');
const semanaGrandeRapida = mejorSemana(dias, 7);
console.timeEnd('Mejor semana ventana 100000 dias');
console.log('Resultados grandes iguales:', semanaGrandeBruta.diaInicio === semanaGrandeRapida.diaInicio && semanaGrandeBruta.total === semanaGrandeRapida.total);

console.log('\n=== PAR MAS CERCANO ===');
const precios = [];
for (const item of catalogo) {
    precios.push(item.precio);
}
for (const presupuesto of [100000, 140000, 40000]) {
    console.log('Presupuesto:', presupuesto, 'Par:', parMasCercano(precios, presupuesto));
}
console.log('Catalogo vacio:', parMasCercano(vacio, 100000));

