# Rendimiento del motor de analitica v1.0

Este informe clasifica las funciones exportadas por `src/analitica.js` en tiempo y memoria auxiliar. `n` representa el tamaño de la entrada principal (`ventas`, `catalogo`, `dias` o `precios`), `c` la cantidad de ciudades distintas, `p` la cantidad de productos distintos, `u` la cantidad de clientes distintos y `k` el limite solicitado (`topProductosPorValor` o tamaño de ventana en `mejorSemana`).

## 1. Clasificacion por funcion

| Funcion | Que hace | Complejidad temporal | Complejidad espacial | Justificacion y medicion real |
|---|---|---:|---:|---|
| `valorVenta` | Calcula `precio * cantidad` de una venta. | O(1) | O(1) | Dos accesos y una multiplicacion; sin estructuras auxiliares. |
| `totalVendido` | Suma el valor de todas las ventas con `for...of`. | O(n) | O(1) | Un recorrido de n ventas y una variable acumuladora. |
| `unidadesVendidas` | Suma las cantidades con `for...of`. | O(n) | O(1) | Un recorrido de n ventas y un acumulador. |
| `ventaMayor` | Encuentra el registro de venta de mayor valor. | O(n) | O(1) | Un ciclo que compara cada venta con el maximo actual. |
| `ticketPromedio` | Cuenta ventas con `cantidad > 0` y divide `totalVendido` entre ese conteo. | O(n) | O(1) | Dos recorridos secuenciales (`2n`, simplificado a O(n)). |
| `ventasPorCiudad` | Suma las ventas de una ciudad con `for...of`. | O(n) | O(1) | Un recorrido comparando ciudad normalizada con `trim().toLowerCase()`. |
| `totalVendidoM` | Suma valores usando `reduce`. | O(n) | O(1) | Una pasada con `reduce`, sin crear arreglos. |
| `unidadesVendidasM` | Suma unidades usando `reduce`. | O(n) | O(1) | Una pasada con `reduce`, sin crear arreglos. |
| `ventasPorCiudadM` | Filtra por ciudad y suma con `reduce`. | O(n) | O(n) | `filter` crea un arreglo temporal de hasta n ventas; `reduce` lo recorre. |
| `totalPorCiudad` | Agrupa el total vendido por ciudad normalizada en una sola pasada. | O(n) | O(c), peor caso O(n) | Un ciclo acumula en un objeto diccionario por ciudad. Con el catalogo hay c=4. |
| `unidadesPorProducto` | Agrupa unidades vendidas por producto en una sola pasada. | O(n) | O(p), peor caso O(n) | Un ciclo acumula en un objeto diccionario por producto. Con el catalogo hay p=8. |
| `topProductosPorValor` | Acumula valor por producto, ordena y devuelve los primeros k. | O(n + p log p) | O(p), peor caso O(n) | Un recorrido acumula totales; `sort` ordena `p` entradas (peor caso p=n: O(n log n)). |
| `ventasDelDia` | Filtra ventas de una fecha exacta con un ciclo. | O(n) | O(n) | Un recorrido; en el peor caso todas las ventas coinciden con la fecha. |
| `totalVendidoInstrumentado` | Igual a `totalVendido` mas contador de elementos. | O(n) | O(1) | Con n=10.000 registra 10.000 eventos en `src/medir.js`. |
| `ventaMayorInstrumentada` | Igual a `ventaMayor` mas contador de elementos y comparaciones. | O(n) | O(1) | Con n=10.000 registra 20.000 eventos (`2n`) en `src/medir.js`. |
| `totalPorCiudadInstrumentado` | Igual a `totalPorCiudad` mas contador de eventos. | O(n) | O(c), peor caso O(n) | Con n=10.000 registra 20.000 eventos (`2n`) en `src/medir.js`. |
| `primeraVentaInstrumentada` | Devuelve `ventas[0]` y cuenta 1 evento. | O(1) | O(1) | Con n=10.000 registra 1 evento en `src/medir.js`. |
| `clientesRecurrentes` | Busca clientes repetidos comparando pares (`j = i + 1`) e `includes`. | O(n²) | O(u), peor caso O(n) | Hace `n(n-1)/2` comparaciones. Con n=10.000 tardo 420,362 ms (`comparar_recurrentes.js`). |
| `clientesRecurrentesSet` | Detecta clientes repetidos usando dos `Set`. | O(n) esperado | O(u), peor caso O(n) | Una pasada con `has` y `add` O(1) esperado. Con n=10.000 tardo 0,459 ms; con n=100.000 tardo 7,49 ms. |
| `comprasPorCliente` | Cuenta compras por cliente en un `Map`. | O(n) esperado | O(u), peor caso O(n) | Una pasada con `has`, `get` y `set` O(1) esperado. |
| `clientesRecurrentesMap` | Extrae clientes con conteo > 1 desde `comprasPorCliente`. | O(n) esperado | O(u), peor caso O(n) | Una pasada para construir el `Map` y otra sobre sus `u` entradas. Con n=10.000 tardo 0,417 ms; con n=100.000 tardo 5,055 ms. |
| `totalCiudadCadena` | Calcula total de ciudad con `map -> filter -> map -> reduce`. | O(n) | O(n) | Cuatro pasadas (`4n` -> O(n)) y tres arreglos intermedios. Con n=10.000 (Bogotá): 3,349 ms (`421.814.000`). |
| `totalCiudadUnaPasada` | Calcula total de ciudad con un solo `for...of`. | O(n) | O(1) | Una pasada sin arreglos temporales. Con n=10.000 (Bogotá): 2,624 ms (`421.814.000`). |
| `comboRegaloBruta` | Prueba todos los pares del catalogo que sumen `valor`. | O(n²) | O(1) | Dos ciclos anidados `j = i + 1`. Con 8 productos devuelve el mismo resultado que `comboRegalo`. |
| `comboRegalo` | Busca dos productos que sumen `valor` usando `Map` de complementos. | O(n) esperado | O(n) | Una sola pasada por el catalogo consultando `valor - item.precio` en el `Map`. |
| `productoEstrellaPorCiudad` | Cuenta productos por ciudad usando `Map` de `Map` y elige el mas frecuente. | O(n) esperado | O(c*p), peor caso O(n) | Una pasada para contar y otra sobre las entradas del mapa de ciudades. |
| `primerClienteUnico` | Encuentra el primer cliente con conteo igual a 1. | O(n) esperado | O(u), peor caso O(n) | Dos recorridos: uno para llenar el `Map` y otro sobre `ventas` en orden. |
| `mejorSemanaBruta` | Suma cada bloque de `k` dias desde cero. | O(n*k) | O(1) | Para cada ventana suma `k` elementos. Con 100.000 dias (k=7) tardo 4,215 ms. |
| `mejorSemana` | Encuentra la ventana de `k` dias con mayor suma (ventana deslizante). | O(n) | O(1) | Calcula la primera ventana y luego actualiza sumando el entrante y restando el saliente. Con 100.000 dias (k=7) tardo 0,747 ms. |
| `parMasCercano` | Encuentra dos precios cuya suma sea maxima sin superar `presupuesto`. | O(n log n) | O(n) | Ordena copia de precios en O(n log n) y luego aplica dos punteros en O(n). Domina el ordenamiento. |

## 2. Operaciones instrumentadas (`node src/medir.js`)

| n | totalVendido | ventaMayor | totalPorCiudad | primeraVenta |
|---:|---:|---:|---:|---:|
| 100 | 100 | 200 | 200 | 1 |
| 1.000 | 1.000 | 2.000 | 2.000 | 1 |
| 10.000 | 10.000 | 20.000 | 20.000 | 1 |
| 100.000 | 100.000 | 200.000 | 200.000 | 1 |

## 3. Mediciones de clientes recurrentes (`node src/medir_recurrentes.js`)

Version original cuadratica (`j = i + 1`, `n(n-1)/2` comparaciones) con datos generados por `generarVentas(n)`:

| n | Comparaciones | Tiempo real |
|---:|---:|---:|
| 1.000 | 499.500 | 7,18 ms |
| 2.000 | 1.999.000 | 13,54 ms |
| 4.000 | 7.998.000 | 55,09 ms |
| 8.000 | 31.996.000 | 238,85 ms |
| 16.000 | 127.992.000 | 1.100,29 ms |
| 100.000 | 4.999.950.000 | 71.686 ms (1:11.686) |

Comparacion directa entre original, Set y Map (`node src/comparar_recurrentes.js`, mediana de 5 ejecuciones):

| Ventas | Original O(n²) | Set O(n) esperado | Map O(n) esperado |
|---:|---:|---:|---:|
| 1.000 | 2,778 ms | 0,047 ms | 0,051 ms |
| 10.000 | 420,362 ms | 0,459 ms | 0,417 ms |
| 100.000 | Omitido (proyeccion ~42.036 ms) | 7,49 ms | 5,055 ms |

## 4. Proyeccion para 1.000.000 de ventas

Calculada a partir de las mediciones reales anteriores:

- **`clientesRecurrentes` (original v0.1/v0.2, O(n²)):** usando n=16.000 en 1.100,29 ms y factor `(1.000.000 / 16.000)² = 3.906,25`, la estimacion es **4.298.002 ms (~71,6 minutos / 1 h 12 min)**. (La corrida real de 100.000 tomo 71,69 s, lo que confirma crecimiento cuadratico: ~7.169 s / ~119 min a 1.000.000.)
- **`clientesRecurrentesSet` (O(n)):** a partir de 7,49 ms con 100.000 ventas, la estimacion lineal para 1.000.000 es **~75 ms**.
- **`clientesRecurrentesMap` (O(n)):** a partir de 5,055 ms con 100.000 ventas, la estimacion lineal para 1.000.000 es **~51 ms**.
- **Reporte completo v1.0 (O(n)):** a partir de 58,12 ms de calculo puro con 100.000 ventas (`comparar_reportes.js`), la estimacion lineal para 1.000.000 es **~581 ms** (menos de 1 segundo).

Las proyecciones dependen del equipo, memoria y recolector de basura; son estimaciones basadas en mediciones, no pruebas reales con 1.000.000 de ventas.

## 5. Riesgos al crecer los datos

Ordenados de mayor a menor riesgo (segun complejidad temporal en el peor caso):

1. **`clientesRecurrentes` y `comboRegaloBruta` — O(n²).** Ambas comparan pares con ciclos anidados. `clientesRecurrentes` es el mayor riesgo del motor porque opera sobre el historial de ventas (`n` grande). Ya fue reemplazada en el reporte v1.0 por `clientesRecurrentesSet`.
2. **`parMasCercano` — O(n log n).** El ordenamiento domina el costo; para el catalogo actual (8 items) es despreciable, pero seria el siguiente costo si el catalogo creciera a millones.
3. **`topProductosPorValor` — O(n + p log p).** Escala bien mientras `p` (productos distintos) sea pequeño frente a `n`.
4. **`mejorSemanaBruta` — O(n*k).** Si `k` crece cerca de `n` se vuelve cuadratica. Reemplazada por `mejorSemana` (O(n)).
5. **Funciones lineales de multiples pasadas o arreglos temporales** (`totalCiudadCadena`, `ventasPorCiudadM`, `ticketPromedio`, `clientesRecurrentesMap`, `primerClienteUnico`): siguen siendo O(n), pero con mayor consumo de memoria o constante de tiempo que un solo ciclo.
6. **Funciones lineales de una pasada y O(1) espacio** (`totalVendido`, `unidadesVendidas`, `ventaMayor`, `ventasPorCiudad`, `totalCiudadUnaPasada`, `mejorSemana`): predecibles y eficientes.
7. **Funciones constantes O(1)** (`valorVenta`, `primeraVentaInstrumentada`): no crecen con `n`.

## 6. Plan de optimizacion (disenado en v0.2, aplicado en v1.0)

Para `clientesRecurrentes` (mayor riesgo detectado en v0.2):

- **Trabajo repetido:** en cada iteracion del ciclo externo se vuelven a recorrer las ventas restantes para comprobar si un cliente ya aparecio, y `recurrentes.includes(...)` vuelve a recorrer el arreglo de salida.
- **Informacion que se guarda para evitar repetir busquedas:** registrar en un `Set` los clientes ya vistos (`vistos`) y en otro `Set` los repetidos (`recurrentes`), o en un `Map` el conteo de compras por cliente. Las consultas `has`, `add`, `get` y `set` tienen costo O(1) esperado.
- **Resultado:** en el Dia 3 se implementaron `clientesRecurrentesSet` y `clientesRecurrentesMap`, reduciendo el tiempo con 100.000 ventas de **71,69 s** a **7,49 ms (Set)** y **5,055 ms (Map)**.

## 7. Comparacion v0.1 vs v1.0 (`node src/comparar_reportes.js`)

El script `src/comparar_reportes.js` mide el calculo completo de la version v0.1 (con `totalPorCiudad` y `unidadesPorProducto` de doble ciclo y `clientesRecurrentes` cuadratica) frente a la version v1.0 (todo lineal O(n), incluyendo los analisis de clientes recurrentes con `Set`, producto estrella, combo de regalo, primer cliente unico y mejor semana):

| Ventas | Reporte v0.1 (ms) | Reporte v1.0 (ms) | Mejora |
|---:|---:|---:|---:|
| 10.000 | 496,74 | 15,01 | 33,1x |
| 100.000 | Omitido (O(n²) muy lento) | 58,12 | ~723x estimado (contra ~42 s proyectado de recurrentes) |

Ademas, el comando completo con impresion en consola `node src/reporte.js 100000` termino en **74,65 ms** (muy por debajo del limite de 5 segundos exigido en el MiniReto 12).
