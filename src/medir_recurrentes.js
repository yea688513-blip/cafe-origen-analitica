const ventasOriginales = require('./datos.js');
const generarVentas = require('./generador.js');
const { clientesRecurrentes } = require('./analitica.js');

const recurrentesDelDia = clientesRecurrentes(ventasOriginales);
console.log('Clientes recurrentes Dia 1:', recurrentesDelDia);

const tamanos = [1000, 2000, 4000, 8000, 16000];
const resultados = [];
let tiempoUltimo = 0;

for (const n of tamanos) {
    const ventas = generarVentas(n);
    const contador = { comparaciones: 0 };
    const etiqueta = `clientesRecurrentes n=${n}`;

    const inicio = performance.now();
    console.time(etiqueta);
    clientesRecurrentes(ventas, contador);
    console.timeEnd(etiqueta);
    const tiempoMs = performance.now() - inicio;
    tiempoUltimo = tiempoMs;

    resultados.push({
        n,
        comparaciones: contador.comparaciones,
        tiempoMs: Number(tiempoMs.toFixed(2))
    });
}

console.log('Resumen de mediciones:');
console.table(resultados);

const factor100k = 100000 / 16000;
const factor1M = 1000000 / 16000;
const estimacion100k = tiempoUltimo * factor100k * factor100k;
const estimacion1M = tiempoUltimo * factor1M * factor1M;

console.log('Estimacion para 100.000 ventas (ms):', Math.floor(estimacion100k + 0.5));
console.log('Estimacion para 1.000.000 ventas (ms):', Math.floor(estimacion1M + 0.5));

if (estimacion100k < 120000) {
    const ventas100k = generarVentas(100000);
    const contador = { comparaciones: 0 };
    console.time('clientesRecurrentes n=100000');
    clientesRecurrentes(ventas100k, contador);
    console.timeEnd('clientesRecurrentes n=100000');
    console.log('Comparaciones con 100.000 ventas:', contador.comparaciones);
} else {
    console.log('No se ejecuto n=100.000 porque la estimacion supera los dos minutos.');
}

