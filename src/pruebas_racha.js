const catalogo = require('./catalogo.js');
const ventasDiarias = require('./septiembre.js');
const {
    mejorSemanaBruta,
    mejorSemana,
    parMasCercano
} = require('./analitica.js');

function mismaSemana(primera, segunda) {
    if (primera === null && segunda === null) {
        return true;
    }
    if (primera === null || segunda === null) {
        return false;
    }
    return primera.diaInicio === segunda.diaInicio && primera.total === segunda.total;
}

console.log('=== MEJOR SEMANA DE SEPTIEMBRE (k=7) ===');
const brutaSep = mejorSemanaBruta(ventasDiarias, 7);
const ventanaSep = mejorSemana(ventasDiarias, 7);
console.log('Bruta:', brutaSep);
console.log('Ventana:', ventanaSep);
console.log('Coinciden:', mismaSemana(brutaSep, ventanaSep) ? 'OK' : 'DIFERENTE');
console.log('Caso borde k > dias.length:', mejorSemana(ventasDiarias, 40));

console.log('\n=== COMPARACION CON 100.000 DIAS AL AZAR (k=7) ===');
const dias100k = [];
for (let i = 0; i < 100000; i++) {
    dias100k.push(Math.floor(Math.random() * 1000) + 100);
}

const inicioBruta = process.hrtime.bigint();
const resBruta = mejorSemanaBruta(dias100k, 7);
const tiempoBrutaMs = Number(process.hrtime.bigint() - inicioBruta) / 1e6;

const inicioVentana = process.hrtime.bigint();
const resVentana = mejorSemana(dias100k, 7);
const tiempoVentanaMs = Number(process.hrtime.bigint() - inicioVentana) / 1e6;

console.log({
    coinciden: mismaSemana(resBruta, resVentana),
    resBruta,
    resVentana,
    tiempoBrutaMs: Number(tiempoBrutaMs.toFixed(3)),
    tiempoVentanaMs: Number(tiempoVentanaMs.toFixed(3))
});

console.log('\n=== PAR MAS CERCANO AL PRESUPUESTO ===');
const precios = catalogo.map(item => item.precio);
for (const presupuesto of [100000, 140000, 40000]) {
    const par = parMasCercano(precios, presupuesto);
    const suma = par ? par[0] + par[1] : null;
    console.log(`Presupuesto ${presupuesto}:`, par, suma !== null ? `(suma ${suma})` : '');
}
console.log('Arreglo vacio:', parMasCercano([], 100000));
