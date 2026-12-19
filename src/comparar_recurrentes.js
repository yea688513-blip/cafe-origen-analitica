const ventasDia1 = require('./datos.js');
const generarVentas = require('./generador.js');
const {
    clientesRecurrentes,
    clientesRecurrentesSet,
    clientesRecurrentesMap
} = require('./analitica.js');

const versiones = [
    ['original', clientesRecurrentes],
    ['Set', clientesRecurrentesSet],
    ['Map', clientesRecurrentesMap]
];

function clientesOrdenados(funcion, ventas) {
    return funcion(ventas).slice().sort();
}

function arreglosIguales(primero, segundo) {
    if (primero.length !== segundo.length) {
        return false;
    }
    for (let i = 0; i < primero.length; i++) {
        if (primero[i] !== segundo[i]) {
            return false;
        }
    }
    return true;
}

function verificarMismoResultado(nombre, ventas) {
    const esperado = clientesOrdenados(versiones[0][1], ventas);
    const resultados = versiones.map(([version, funcion]) => ({
        version,
        cantidad: clientesOrdenados(funcion, ventas).length,
        clientes: clientesOrdenados(funcion, ventas)
    }));
    let coinciden = true;
    for (const resultado of resultados) {
        if (!arreglosIguales(resultado.clientes, esperado)) {
            coinciden = false;
        }
    }

    if (esperado.length <= 20) {
        console.log(`${nombre}: ${coinciden ? 'OK' : 'DIFERENTE'}`, esperado);
    } else {
        console.log(`${nombre}: ${coinciden ? 'OK' : 'DIFERENTE'} (${esperado.length} clientes recurrentes)`);
    }

    if (!coinciden) {
        process.exitCode = 1;
    }
}

verificarMismoResultado('Datos del Dia 1', ventasDia1);
verificarMismoResultado('5.000 ventas generadas', generarVentas(5000));

const tamanos = [1000, 10000, 100000];
const repeticiones = 5;
const mediciones = [];
let tiempoOriginal10kMs;

function medirMediana(funcion, ventas) {
    funcion(ventas);
    const tiempos = [];
    for (let i = 0; i < repeticiones; i++) {
        const inicio = process.hrtime.bigint();
        funcion(ventas);
        tiempos.push(Number(process.hrtime.bigint() - inicio) / 1e6);
    }
    tiempos.sort((a, b) => a - b);
    return tiempos[Math.floor(tiempos.length / 2)];
}

for (const n of tamanos) {
    const ventas = generarVentas(n);

    for (const [nombre, funcion] of versiones) {
        if (nombre === 'original' && n === 100000) {
            mediciones.push({ ventas: n, version: nombre, tiempoMs: 'Omitido (O(n^2))' });
            continue;
        }

        const tiempoMs = medirMediana(funcion, ventas);
        mediciones.push({ ventas: n, version: nombre, tiempoMs: Number(tiempoMs.toFixed(3)) });

        if (nombre === 'original' && n === 10000) {
            tiempoOriginal10kMs = tiempoMs;
        }
    }
}

if (tiempoOriginal10kMs !== undefined) {
    mediciones.push({
        ventas: 100000,
        version: 'original (proyeccion)',
        tiempoMs: Number((tiempoOriginal10kMs * 100).toFixed(0))
    });
}

console.log('Resumen de tiempos (ms, mediana de 5 ejecuciones despues de calentamiento):');
console.table(mediciones);
