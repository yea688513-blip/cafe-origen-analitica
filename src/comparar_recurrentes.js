const ventasDia1 = require("./datos.js");
const generarVentas = require("./generador.js");
const {
  clientesRecurrentes,
  clientesRecurrentesSet,
  comprasPorCliente,
  clientesRecurrentesMap
} = require("./analitica.js");

const versiones = [
  ["original", clientesRecurrentes],
  ["Set", clientesRecurrentesSet],
  ["Map", clientesRecurrentesMap]
];

function clientesOrdenados(funcion, ventas) {
  return funcion(ventas).slice().sort();
}

function verificarMismoResultado(nombre, ventas) {
  const esperado = clientesOrdenados(versiones[0][1], ventas);
  const resultados = versiones.map(([version, funcion]) => ({
    version,
    clientes: clientesOrdenados(funcion, ventas)
  }));
  const coinciden = resultados.every(({ clientes }) =>
    JSON.stringify(clientes) === JSON.stringify(esperado)
  );

  console.log(`${nombre}: ${coinciden ? "OK" : "DIFERENCIA"}`, resultados);
  if (!coinciden) process.exitCode = 1;
}

verificarMismoResultado("Datos del Día 1", ventasDia1);
verificarMismoResultado("5.000 ventas generadas", generarVentas(5000));

const tamanos = [1000, 10000, 100000];
const mediciones = [];
let tiempoOriginal10kMs;

for (const n of tamanos) {
  const ventas = generarVentas(n);

  for (const [nombre, funcion] of versiones) {
    if (nombre === "original" && n === 100000) {
      mediciones.push({ ventas: n, version: nombre, tiempoMs: "Omitido (O(n²))" });
      continue;
    }

    const etiqueta = `${nombre} n=${n}`;
    const inicio = process.hrtime.bigint();
    console.time(etiqueta);
    funcion(ventas);
    console.timeEnd(etiqueta);
    const tiempoMs = Number(process.hrtime.bigint() - inicio) / 1e6;
    mediciones.push({ ventas: n, version: nombre, tiempoMs: Number(tiempoMs.toFixed(3)) });

    if (nombre === "original" && n === 10000) tiempoOriginal10kMs = tiempoMs;
  }
}

if (tiempoOriginal10kMs !== undefined) {
  mediciones.push({
    ventas: 100000,
    version: "original (proyección)",
    tiempoMs: Number((tiempoOriginal10kMs * 100).toFixed(0))
  });
}

console.log("Resumen de tiempos (ms; la proyección no es una medición):");
console.table(mediciones);

console.log("Conteos Map en Día 1:", [...comprasPorCliente(ventasDia1).entries()]);
