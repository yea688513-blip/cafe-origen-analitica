# Rendimiento del motor de analítica v0.2

Este informe clasifica las funciones exportadas por `src/analitica.js` en tiempo y memoria auxiliar. `n` representa la cantidad de ventas de entrada; `k` es el límite solicitado a `topProductosPorValor`. No se cuenta como espacio auxiliar el arreglo de entrada ni el resultado escalar que devuelve la función.

Las mediciones de 16.000 y 1.000.000 ventas en la sección de proyección corresponden a la versión original de fuerza bruta de clientes recurrentes. Las implementaciones nuevas con `Set` y `Map`, sus resultados y las mediciones hasta 100.000 ventas se documentan en la sección final y en `bitacora.md`.

## Clasificación por función

| Función | Qué hace | Complejidad temporal | Complejidad espacial | Justificación y operaciones/tiempo medido con 10.000 ventas |
|---|---|---:|---:|---|
| `valorVenta` | Calcula `precio * cantidad` de una venta. | O(1) | O(1) | Dos accesos y una multiplicación; no crea estructuras. No hay cronometraje individual registrado. |
| `totalVendido` | Suma el valor de todas las ventas con un ciclo. | O(n) | O(1) | Una visita por venta. La versión instrumentada registra n elementos para n ventas. |
| `unidadesVendidas` | Suma las cantidades con un ciclo. | O(n) | O(1) | Una visita por venta. No hay cronometraje individual registrado. |
| `ventaMayor` | Encuentra la venta de mayor valor. | O(n) | O(1) | Un ciclo compara cada venta con el máximo actual; conserva unas pocas variables. |
| `ticketPromedio` | Cuenta ventas con cantidad positiva y divide el total vendido. | O(n) | O(1) | Dos recorridos secuenciales de n: uno para contar y otro mediante `totalVendido`; `2n` se simplifica a O(n). |
| `ventasPorCiudad` | Suma las ventas de una ciudad con ciclo. | O(n) | O(1) | Una visita por venta; solo conserva ciudad normalizada y total. |
| `totalVendidoM` | Suma valores mediante `reduce`. | O(n) | O(1) | `reduce` visita cada venta y no crea arreglos. |
| `unidadesVendidasM` | Suma unidades mediante `reduce`. | O(n) | O(1) | `reduce` visita cada venta y no crea arreglos. |
| `ventasPorCiudadM` | Filtra por ciudad y reduce los valores. | O(n) | O(n) | `filter` visita n ventas y crea `ventasFiltradas`; `reduce` visita hasta n coincidencias. Se cuentan `2n` operaciones de recorrido en el peor caso, O(n). |
| `totalPorCiudad` | Crea el total vendido por cada ciudad. | O(c·n), peor caso O(n²) | O(c), peor caso O(n) | `c` es el número de ciudades distintas. Construye el arreglo de únicas con `map` y `Set`, luego llama `ventasPorCiudad` una vez por ciudad; vuelve a recorrer n ventas por cada una. Guarda el arreglo de ciudades y el objeto de resultados. Con los datos actuales hay c=4; no hay cronometraje de 10.000 registrado. |
| `unidadesPorProducto` | Suma unidades agrupadas por producto. | O(p·n), peor caso O(n²) | O(p), peor caso O(n) | `p` productos distintos; por cada producto recorre todas las ventas. Guarda la lista de productos únicos y el objeto de totales. Con los datos actuales p=5; no hay cronometraje de 10.000 registrado. |
| `topProductosPorValor` | Acumula valor por producto, ordena y devuelve los primeros k. | O(n + p log p) | O(p), peor caso O(n) | Recorre ventas para acumular y ordena p productos. En el peor caso p=n, el tiempo es O(n log n). Conserva lista, objeto, entradas y resultado del `slice`; el resultado ocupa O(min(k,p)). No hay cronometraje de 10.000 registrado. |
| `totalVendidoInstrumentado` | Suma valores y cuenta elementos. | O(n) | O(1) | Cuenta exactamente n elementos y hace n multiplicaciones/acumulaciones; con 10.000 registra 10.000 elementos. No se guardó tiempo de reloj para esta función. |
| `ventaMayorInstrumentada` | Busca máximo y cuenta visitas/comparaciones. | O(n) | O(1) | Registra n visitas y n comparaciones (2n eventos contados); con 10.000 son 20.000. No se guardó tiempo de reloj. |
| `totalPorCiudadInstrumentado` | Agrupa ventas por ciudad en una pasada. | O(n) esperado | O(c), peor caso O(n) | Registra n visitas y n revisiones de clave (2n eventos); con 10.000 son 20.000. El objeto de totales usa espacio por ciudad distinta. No se guardó tiempo de reloj. |
| `primeraVentaInstrumentada` | Devuelve `ventas[0]`. | O(1) | O(1) | Un acceso y un elemento contado, también para n=10.000. No se guardó tiempo de reloj. |
| `clientesRecurrentes` | Busca para cada venta si el cliente aparece en otra venta y deduplica el resultado. | O(n²) | O(n) | Dos ciclos comparan pares, n(n−1) comparaciones; `includes` está fuera del ciclo interior y su costo acumulado también puede ser cuadrático. Guarda clientes recurrentes. Para 10.000, el contador de pares equivale a 99.990.000 comparaciones; el tiempo no se cronometró exactamente en n=10.000. |
| `clientesRecurrentesSet` | Detecta clientes repetidos usando conjuntos de vistos y recurrentes. | O(n) esperado | O(n) peor caso | Una pasada identifica repeticiones; otra conserva el orden de primera aparición. Usa `Set.has`, `add` y `size`; los clientes y la salida pueden crecer hasta n. |
| `comprasPorCliente` | Cuenta ventas por cliente y devuelve un `Map`. | O(n) esperado | O(u) | Una pasada actualiza conteos con `Map.has`, `get` y `set`; u es el número de clientes distintos. |
| `clientesRecurrentesMap` | Devuelve clientes con más de una compra a partir de `comprasPorCliente`. | O(n) esperado | O(u) | Recorre las u entradas del mapa para filtrar y proyectar los recurrentes; los arreglos temporales son proporcionales a u. |
| `totalCiudadCadena` | Suma las ventas de una ciudad con un ciclo. | O(n) | O(1) | Una visita por venta, sin arreglos temporales. |
| `totalCiudadCadenaMetodos` | Normaliza, filtra, proyecta valores y suma con `map → filter → map → reduce`. | O(n) | O(n) | Cuatro pasadas lineales y tres arreglos temporales. En n=10.000 devuelve el mismo total que el ciclo: Bogotá, 229.934.000 COP. No se midió tiempo de reloj. |

## Operaciones instrumentadas y mediciones de MiniRetos

Para `totalVendidoInstrumentado`, `ventaMayorInstrumentada`, `totalPorCiudadInstrumentado` y `primeraVentaInstrumentada`, el script `src/medir.js` cuenta eventos sobre arreglos generados de distintos tamaños. Para n=10.000 registra, respectivamente, 10.000, 20.000, 20.000 y 1 evento. Estos son conteos instrumentados, no milisegundos.

`src/medir_recurrentes.js` sí usa cronómetro, además de contar comparaciones. La ejecución registrada durante la preparación de este informe dio:

| n | Comparaciones entre ventas | Tiempo aproximado |
|---:|---:|---:|
| 100 | 9.900 | 4 ms |
| 1.000 | 999.000 | 43 ms |
| 2.000 | 3.998.000 | 160 ms |
| 4.000 | 15.996.000 | 473 ms |
| 8.000 | 63.992.000 | 1.921 ms |
| 16.000 | 255.984.000 | 9.551 ms |

Los tiempos varían entre ejecuciones y equipos; la cuenta `n(n−1)` no varía. El cronómetro también tiene resolución limitada y el propio instrumento añade trabajo.

## Proyección

La proyección usa la medición más grande de `clientesRecurrentes`, n=16.000 en 9.551 ms, y el número exacto de comparaciones `n(n−1)`. El factor estimado es `t₂/t₁ = [n₂(n₂−1)]/[n₁(n₁−1)]`.

| Tamaño | Tiempo estimado | Base |
|---:|---:|---|
| 1.000.000 ventas | 37.308.594 ms (aprox. 10 h 22 min) | Extrapolación desde 16.000; no es una medición real de un millón. |

Esta proyección presupone costo por comparación estable. El recolector de basura, cachés, carga del equipo y el crecimiento del arreglo `recurrentes` pueden cambiar el tiempo real. Se debe interpretar como una alerta de escala, no como una promesa de duración.

## Riesgos al crecer los datos

Ordenados por complejidad temporal de peor caso:

1. **`clientesRecurrentes` — O(n²).** La versión original compara cada venta con casi todas las demás. Las variantes `clientesRecurrentesSet` y `clientesRecurrentesMap` bajan a O(n) esperado, con costo de memoria auxiliar O(n) u O(u).
2. **`totalPorCiudad` y `unidadesPorProducto` — O(n²) en el peor caso.** Para cada categoría distinta vuelven a recorrer todas las ventas. Con pocas categorías el costo práctico se acerca a O(n), pero el código no garantiza un límite constante de categorías.
3. **`topProductosPorValor` — O(n log n) en el peor caso.** La ordenación domina cuando casi cada venta corresponde a un producto distinto.
4. **Funciones lineales que hacen más de una pasada** (`ticketPromedio`, `ventasPorCiudadM`, `totalCiudadCadenaMetodos`): siguen siendo O(n), aunque el número de recorridos y arreglos temporales hace mayor el costo constante y la memoria.
5. **Funciones O(n) de una pasada** (`totalVendido`, `ventasPorCiudad`, `totalPorCiudadInstrumentado`, entre otras): crecen proporcionalmente a la entrada y son las más previsibles entre las que recorren todo el arreglo.
6. **`primeraVentaInstrumentada` y `valorVenta` — O(1).** No aumentan su trabajo con n.

El criterio es el orden de crecimiento temporal del peor caso; los empates se agrupan y las mediciones sirven para describir el costo observado, no para cambiar la clasificación asintótica.

## Comparación reciente de clientes recurrentes

La validación de resultados ordenados y las mediciones actuales están registradas en la sección 11 de `bitacora.md`. Se repiten ejecutando `node src/comparar_recurrentes.js`. La versión original se mide hasta 10.000 ventas; con 100.000 se omite por su costo O(n²). Set y Map se miden hasta 100.000. Las mediciones anteriores de esta sección describen el estado previo y sirven como antecedente.

## Comparaci?n actual de clientes recurrentes

El script `src/comparar_recurrentes.js` compara resultados ordenados de la versi?n original, Set y Map con los datos del D?a 1 y con 5.000 ventas generadas. Tambi?n mide 1.000, 10.000 y 100.000 ventas generadas. Calienta cada funci?n y reporta la mediana de cinco ejecuciones con `process.hrtime.bigint()`.

Las tres versiones devolvieron `[C01, C02, C03]` para el D?a 1 y `[C01, C02, C03, C04, C05, C06, C07, C08]` para 5.000 ventas. Tiempos en milisegundos:

| Ventas | Original O(n?) | Set O(n) esperado | Map O(n) esperado |
|---:|---:|---:|---:|
| 1.000 | 5,445 | 0,093 | 0,074 |
| 10.000 | 659,157 | 1,059 | 0,625 |
| 100.000 | Omitido; proyecci?n ~65.916 ms | 17,485 | 7,330 |

La proyecci?n de la original multiplica por 100 la mediana de 10.000, bajo el supuesto de crecimiento cuadr?tico; no es una medici?n. Los tiempos dependen del equipo y la carga. Repite con `node src/comparar_recurrentes.js`.

Set guarda clientes vistos y repetidos; Map cuenta cada cliente distinto. Ambos usan O(u) memoria auxiliar, donde u es el n?mero de clientes distintos, y reducen el tiempo de O(n?) a O(n) esperado mediante consultas de costo esperado constante. Map crea arreglos temporales de tama?o O(u). La versi?n original usa una lista de resultado O(u), pero repite comparaciones cuadr?ticas. Las nuevas versiones gastan m?s memoria para reducir el tiempo en entradas grandes.## Comparaci?n actual de clientes recurrentes

`src/comparar_recurrentes.js` comprueba las salidas ordenadas de la versi?n original, Set y Map con los datos del D?a 1 y 5.000 ventas generadas. Tambi?n mide 1.000, 10.000 y 100.000 ventas: calienta cada funci?n y reporta la mediana de cinco ejecuciones cronometradas con `process.hrtime.bigint()`.

Las tres versiones coincidieron: `[C01, C02, C03]` para el D?a 1 y `[C01, C02, C03, C04, C05, C06, C07, C08]` para 5.000 ventas. Una ejecuci?n dio estos tiempos en milisegundos:

| Ventas | Original O(n?) | Set O(n) esperado | Map O(n) esperado |
|---:|---:|---:|---:|
| 1.000 | 2,434 | 0,047 | 0,032 |
| 10.000 | 266,236 | 0,362 | 0,242 |
| 100.000 | Omitido; proyecci?n ~26.624 ms | 3,640 | 2,765 |

La proyecci?n original multiplica por 100 la mediana de 10.000 suponiendo crecimiento cuadr?tico; no es una medici?n de 100.000. Los tiempos var?an con el equipo y su carga.

Set conserva clientes vistos y repetidos; Map almacena un conteo por cliente. Ambos requieren O(u) memoria auxiliar, donde u es el n?mero de clientes distintos, y reducen el tiempo de O(n?) a O(n) esperado gracias a consultas de costo esperado constante. Map crea adem?s arreglos temporales O(u). La versi?n original usa una lista resultado O(u), pero realiza comparaciones repetidas. Las nuevas estructuras gastan m?s memoria para ahorrar tiempo a medida que crece n.
