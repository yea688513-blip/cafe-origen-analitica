# Cafe Origen Analitica v1.0

Motor de analisis de ventas para Cafe Origen. Usa Node.js y no necesita dependencias externas ni instalacion con npm.

## Descripcion

El proyecto carga las 12 ventas de muestra o genera ventas de prueba. Resume ingresos, unidades, ciudades, productos, clientes, combos y la mejor semana de septiembre. Conserva los valores de ciudad y producto originales de la muestra, incluidos los espacios y mayusculas de los casos borde.

## Como ejecutar

Abre una terminal en la carpeta del proyecto y ejecuta:

```bash
node src/reporte.js
```

Para generar un reporte con 100.000 ventas:

```bash
node src/reporte.js 100000
```

Para explorar, verificar y probar las funciones:

```bash
node src/explorar.js
node src/verificar.js
node src/pruebas.js
```

Para ejecutar mediciones y comparaciones:

```bash
node src/medir.js
node src/medir_recurrentes.js
node src/comparar_ciudad.js
node src/comparar_recurrentes.js
node src/comparar_reportes.js
```

## Preguntas que responde

- Cuanto se vendio y cuantas unidades se vendieron?
- Cual fue la venta mayor y cual fue el ticket promedio?
- Cuanto se vendio en cada ciudad y que productos lideran por ventas?
- Quienes son los clientes recurrentes y cual cliente compro una sola vez?
- Que productos forman un combo de regalo por el valor indicado?
- Cual fue la mejor semana consecutiva de septiembre?
- Que par de precios queda mas cerca de un presupuesto sin superarlo?

## Estructura del proyecto

- `src/datos.js`: arreglo con las 12 ventas originales.
- `src/analitica.js`: funciones de indicadores, agrupacion, clientes, combos y optimizaciones.
- `src/explorar.js`: imprime la estructura y las filas de la muestra.
- `src/verificar.js`: compara resultados de ciclos y metodos de arreglo.
- `src/pruebas.js`: casos de indicadores, combos, frecuencias, semanas y presupuestos.
- `src/reporte.js`: reporte ejecutivo con datos reales o generados mediante `process.argv`.
- `src/generador.js`: genera ventas de prueba a partir del catalogo.
- `src/medir.js`: cuenta operaciones de funciones instrumentadas.
- `src/medir_recurrentes.js`: mide la version cuadratica de clientes recurrentes.
- `src/comparar_ciudad.js`: compara agrupacion por ciudad con una pasada y con metodos.
- `src/comparar_recurrentes.js`: compara versiones original, Set y Map.
- `src/comparar_reportes.js`: compara el calculo de los reportes v0.1 y v1.0.
- `src/catalogo.js`: productos y precios usados por los retos de combos.
- `src/septiembre.js`: totales diarios de septiembre en miles de pesos.
- `bitacora.md`: datos, decisiones, trazas, depuracion y resumen de los retos.
- `RENDIMIENTO.md`: complejidad, mediciones, proyecciones, riesgos y comparacion de versiones.
- `AUDITORIA.md`: estado de cada MiniReto y evidencia de verificacion.
