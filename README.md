# Cafe Origen Analitica (v1.0)

Motor de analisis de ventas y generacion de reportes ejecutivos en consola para Cafe Origen. Desarrollado en JavaScript con Node.js (sin librerias externas).

## Que preguntas responde

- Cuanto se vendio en total, cuantas unidades salieron, cual fue la venta mayor y cual es el ticket promedio (sin contar ventas con cantidad 0).
- Cuanto se vendio en cada ciudad (normalizando mayusculas y espacios sobrantes).
- Cuantas unidades se vendieron por producto y cuales son los 3 productos que mas dinero generaron.
- Como se resume un dia con ventas y un dia sin ventas (sin errores ni `NaN`).
- Quienes son los clientes recurrentes (en tiempo lineal O(n)).
- Cual es el producto estrella de cada ciudad.
- Que dos productos distintos del catalogo suman exactamente una tarjeta regalo de `$ 87.000`.
- Cual es el primer cliente de la temporada que compro una sola vez (candidato para cupon).
- Cual fue la mejor semana consecutiva de septiembre (ventana deslizante de 7 dias).
- Que dos productos del catalogo se acercan mas a un presupuesto dado sin superarlo.

## Requisitos

- Node.js LTS instalado (descarga oficial: [nodejs.org](https://nodejs.org/)).
- No requiere `npm install` ni dependencias externas.

## Como ejecutarlo

Desde la raiz del proyecto (`cafe-origen-analitica`):

### Reporte principal con datos reales del Dia 1 (12 registros)

```bash
node src/reporte.js
```

En Windows tambien puedes hacer doble clic en `Abrir reporte.bat`.

### Reporte con n ventas generadas al azar

```bash
node src/reporte.js 100000
```

Con 100.000 ventas el reporte completo termina en menos de 100 ms en el equipo de prueba.

### Scripts de exploracion, verificacion y pruebas

```bash
node src/explorar.js
node src/pruebas.js
node src/verificar.js
node src/medir.js
node src/medir_recurrentes.js
node src/comparar_ciudad.js
node src/comparar_recurrentes.js
node src/pruebas_combos.js
node src/pruebas_racha.js
node src/comparar_reportes.js
```

## Estructura del proyecto

- `src/datos.js`: arreglo `ventas` con los 12 registros originales del Dia 1 sin modificar.
- `src/catalogo.js`: catalogo oficial de 8 productos con sus precios.
- `src/septiembre.js`: arreglo `ventasDiarias` con los totales diarios de septiembre (en miles de pesos).
- `src/analitica.js`: motor de funciones puras (ciclos, metodos, agrupaciones, instrumentadas, Set, Map, ventana deslizante y dos punteros).
- `src/generador.js`: funcion `generarVentas(n)` para crear datos sinteticos validos.
- `src/explorar.js`: exploracion inicial de la muestra de ventas (MiniReto 1).
- `src/pruebas.js`: pruebas con arreglo completo, un elemento y vacio (MiniReto 2).
- `src/verificar.js`: verificacion de equivalencia ciclo vs metodo y no mutacion (MiniReto 3).
- `src/medir.js`: conteo de operaciones instrumentadas para n = 100, 1.000, 10.000 y 100.000 (MiniReto 5).
- `src/medir_recurrentes.js`: medicion real con cronometro de la funcion cuadratica original (MiniReto 6).
- `src/comparar_ciudad.js`: comparacion entre cadena de metodos y una sola pasada (MiniReto 7).
- `src/comparar_recurrentes.js`: verificacion ordenada y benchmark entre original, Set y Map (MiniReto 9).
- `src/pruebas_combos.js`: pruebas de combos de regalo, producto estrella y primer cliente unico (MiniReto 10).
- `src/pruebas_racha.js`: pruebas de mejor semana (ventana deslizante) y par mas cercano (dos punteros) (MiniReto 11).
- `src/comparar_reportes.js`: comparacion de tiempo real entre reporte v0.1 y v1.0 (MiniReto 12).
- `src/reporte.js`: reporte ejecutivo v1.0 en consola (acepta `process.argv` para generar n ventas).
- `Abrir reporte.bat`: acceso directo en Windows para ejecutar `node src/reporte.js`.
- `bitacora.md`: diccionario de datos, casos borde, pseudocodigo, trazas, depuracion, analisis y resumen semanal.
- `RENDIMIENTO.md`: informe tecnico de complejidades, proyecciones, riesgos y comparacion v0.1 vs v1.0.
- `AUDITORIA.md`: tabla de auditoria tecnica de los 12 MiniRetos.
