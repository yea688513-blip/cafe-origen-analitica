# BitA¡cora del Proyecto: CafA© Origen AnalA­tica

## 1. ConfiguraciA³n y Estructura Inicial
- **Repositorio:** `cafe-origen-analitica` (inicializado con Git y vinculado a un repositorio pAºblico en GitHub con el mismo nombre).
- **Estructura base:**
  - `src/datos.js`: arreglo `ventas` con los 12 registros originales sin alterar, exportado con `module.exports`.
  - `src/explorar.js`: script de exploraciA³n inicial que imprime el total de registros (`12`), el primer registro (`id: 1`), el Aºltimo (`id: 12`), el producto en el A­ndice `4` (`'Origen Sierra 500 g'`) y la tabla completa con `console.table()`.
  - `src/analitica.js`: mA³dulo destinado a la limpieza, transformaciA³n y cA¡lculo de mA©tricas (versiones con ciclos, mA©todos de arreglo, agrupaciA³n, ranking y consulta diaria).
  - `src/verificar.js`: script de contraste que valida la equivalencia entre las funciones con ciclos y las funciones con mA©todos de arreglo.
  - `src/reporte.js`: informe ejecutivo en consola formateado en pesos colombianos (`es-CO`) para ejecuciA³n directa sin abrir el cA³digo.
  - `README.md` y `bitacora.md`: documentaciA³n general del proyecto y registro tA©cnico de decisiones.

---

## 2. Diccionario de datos

Cada objeto dentro del arreglo `ventas` representa una transacciA³n con las siguientes propiedades:

| Propiedad | Tipo de dato | Significado / DescripciA³n |
| :--- | :--- | :--- |
| `id` | `number` | Identificador numA©rico Aºnico y secuencial de la venta (del `1` al `12`). |
| `fecha` | `string` | Fecha de la transacciA³n en formato estA¡ndar ISO (`YYYY-MM-DD`). |
| `cliente` | `string` | CA³digo identificador Aºnico del cliente que realiza la compra (ej. `'C01'`, `'C02'`). |
| `producto` | `string` | Nombre del artA­culo o presentaciA³n de cafA© adquirida (incluye gramaje en cafA©s y accesorios como prensa o molino). |
| `ciudad` | `string` | Ciudad en la que se registrA³ o enviA³ la venta. |
| `cantidad` | `number` | NAºmero de unidades adquiridas en la transacciA³n. |
| `precio` | `number` | Precio unitario del producto expresado en pesos colombianos (COP). |

---

## 3. Casos borde detectados

Al inspeccionar los 12 registros originales en `src/datos.js`, se identificaron los siguientes problemas de calidad y particularidades en los datos:

1. **Inconsistencia de formato y espacios en `ciudad` (`id: 5`):**
   - **Problema:** En el registro `id: 5`, el valor de `ciudad` aparece escrito en minAºscula y con un espacio en blanco al final (`'medellA­n '`), a diferencia de los registros `id: 1`, `id: 4` e `id: 11` donde figura correctamente como `'MedellA­n'`. Si se agrupan las ventas por ciudad sin limpiar este campo, MedellA­n aparecerA­a dividida en dos categorA­as distintas.
   - **DecisiA³n:** Mantener el dato intacto en `datos.js` y normalizarlo en la capa de procesamiento (`analitica.js`) aplicando `.trim()` para eliminar espacios sobrantes y estandarizando la capitalizaciA³n (primera letra en mayAºscula) antes de realizar agrupaciones.

2. **Venta con cantidad en cero (`id: 8`):**
   - **Problema:** El registro `id: 8` (`cliente: 'C06'`, `producto: 'Origen Huila 500 g'`) tiene `cantidad: 0` con `precio: 42000`. Esto genera un ingreso calculado de `$0` (`0 * 42000`) y puede distorsionar mA©tricas como el ticket promedio por transacciA³n o el conteo de ventas efectivas (ademA¡s de dejar a `'C06'` sin unidades reales compradas).
   - **DecisiA³n:** No eliminar el registro de `datos.js`, pero en `analitica.js` filtrar las transacciones con `cantidad <= 0` al calcular mA©tricas de ventas efectivas, unidades vendidas y promedios, reportando este registro por separado como una orden anulada o sin unidades.

3. **Clientes recurrentes y clientes codificados sin catA¡logo de nombres (`cliente`):**
   - **Problema:** La propiedad `cliente` almacena cA³digos (`'C01'` a `'C08'`) en lugar de nombres completos, y varios clientes se repiten en distintas fechas y productos (`'C01'` aparece 3 veces en los `id: 1, 4, 11`; `'C02'` en `id: 2, 7`; `'C03'` en `id: 3, 9`). AdemA¡s, `'C06'` aparece Aºnicamente en la venta con `cantidad: 0` (`id: 8`).
   - **DecisiA³n:** Al calcular mA©tricas de clientes Aºnicos o ranking de mejores compradores en `analitica.js`, se agruparA¡n las ventas por el cA³digo `cliente` (tratA¡ndolo como llave primaria del comprador) y se excluirA¡ de los "clientes activos con compra" a quienes solo registren transacciones con `cantidad === 0` (como `'C06'`).

4. **Mezcla de categorA­as en `producto` (cafA©s vs. accesorios):**
   - **Problema:** La columna `producto` combina bolsas de cafA© por gramaje (`'Origen Huila 500 g'`, `'Origen NariA±o 250 g'`, `'Origen Sierra 500 g'`) con accesorios de preparaciA³n (`'Prensa francesa'`, `'Molino manual'`).
   - **DecisiA³n:** Conservar la descripciA³n original en `datos.js` y, si se requiere anA¡lisis por lA­nea de negocio en `analitica.js`, clasificar dinA¡micamente los productos segAºn contengan `"Origen"` (categorA­a *CafA©*) o correspondan a equipos (*Accesorios*).

---

## 4. Plan en pseudocA³digo de los indicadores

Antes de implementar `src/analitica.js`, se define la lA³gica paso a paso para cada procesamiento e indicador, respetando las decisiones de limpieza documentadas en los casos borde:

### 0. PreparaciA³n y limpieza de datos (`ventasLimpias`)
- **QuA© recorro:** el arreglo original `ventas`.
- **Con quA© valor inicio:** un arreglo vacA­o `ventasLimpias = []`.
- **QuA© condiciA³n aplico:** verifico que `venta.cantidad > 0` (para descartar registros con cantidad en cero como el `id: 8`).
- **QuA© acumulo / transformo:** normalizo `venta.ciudad` quitando espacios con `.trim()` y estandarizando la primera letra en mayAºscula (corrigiendo `'medellA­n '` -> `'MedellA­n'`), y agrego el objeto limpio al arreglo `ventasLimpias`.

```text
INICIO
  ventasLimpias = []
  PARA CADA venta EN ventas HACER
    SI venta.cantidad > 0 ENTONCES
      ciudadLimpia = capitalizar(venta.ciudad.trim())
      AGREGAR copia de venta con ciudad = ciudadLimpia A ventasLimpias
    FIN SI
  FIN PARA
  RETORNAR ventasLimpias
FIN

## 5. Prediccion de operaciones antes de medir

Antes de ejecutar las funciones instrumentadas, predigo que si `n` (la cantidad de ventas) se multiplica por 10, el numero de operaciones de cada funcion tambien aumentara aproximadamente 10 veces:

- `totalVendidoInstrumentado`: recorre cada venta una vez para sumar su valor, por eso espero un crecimiento lineal.
- `ventaMayorInstrumentada`: recorre cada venta una vez y compara su valor con el mayor encontrado, por eso espero un crecimiento lineal.
- `totalPorCiudadInstrumentado`: recorre cada venta una vez y acumula su valor en la ciudad correspondiente, por eso espero un crecimiento lineal.

En las tres funciones espero un crecimiento de orden `O(n)`, porque el trabajo aumenta en proporcion a la cantidad de ventas.
## 6. Comparacion entre prediccion y medicion

La prediccion se cumplio: al multiplicar `n` por 10, las operaciones de las funciones que recorren todas las ventas tambien se multiplicaron por 10. `primeraVentaInstrumentada` se mantuvo en 1 operacion.

| n | totalVendidoInstrumentado | ventaMayorInstrumentada | totalPorCiudadInstrumentado | primeraVentaInstrumentada |
|---:|---:|---:|---:|---:|
| 100 | 100 | 200 | 200 | 1 |
| 1.000 | 1.000 | 2.000 | 2.000 | 1 |
| 10.000 | 10.000 | 20.000 | 20.000 | 1 |
| 100.000 | 100.000 | 200.000 | 200.000 | 1 |

### Clasificacion y justificacion

- **`primeraVentaInstrumentada`: O(1).** Solo accede a `ventas[0]` y suma una visita al contador. Por eso registra 1 operacion para cualquier tamano de arreglo.
- **`totalVendidoInstrumentado`: O(n).** Su ciclo visita cada venta una vez. El contador pasa de 100 a 1.000, 10.000 y 100.000 cuando `n` aumenta en la misma proporcion.
- **`ventaMayorInstrumentada`: O(n).** Tiene un ciclo que visita cada venta y hace una comparacion por visita. El total medido es `2n`: 200, 2.000, 20.000 y 200.000.
- **`totalPorCiudadInstrumentado`: O(n).** Tambien tiene un solo ciclo; en cada visita cuenta el elemento y una comparacion para revisar si la ciudad ya tiene total. El total medido es `2n`: 200, 2.000, 20.000 y 200.000.

Ninguna de estas funciones es **O(n²)**: en sus implementaciones instrumentadas no hay un ciclo dentro de otro que recorra las `n` ventas. Los numeros medidos crecen proporcionalmente a `n` (o se mantienen constantes en `primeraVenta`).


## 7. Clientes recurrentes: complejidad y mediciones

### Verificacion

Se agrego `clientesRecurrentes` en `src/analitica.js`. Con los 12 registros originales devuelve `[ 'C01', 'C02', 'C03' ]`, como se esperaba. La funcion compara el cliente de cada venta con el de todas las demas ventas y agrega una sola vez cada cliente recurrente.

### Traza manual con 5 ventas

Ejemplo de clientes: `A, B, A, C, B`.

| Venta revisada | Comparaciones con las otras 4 ventas | ¿Recurrente? |
|---|---:|---|
| A | 4 | Si |
| B | 4 | Si |
| A | 4 | Si |
| C | 4 | No |
| B | 4 | Si |
| **Total** | **20** | Resultado: `[A, B]` |

El ciclo interior omite comparar una venta consigo misma, asi que hace `n * (n - 1)` comparaciones: con 5 ventas son `5 * 4 = 20`.

### Tiempos medidos

Se uso `console.time` / `console.timeEnd`; la columna de comparaciones cuenta solo comparaciones entre clientes. Los datos sinteticos hacen que cada cliente aparezca en dos ventas consecutivas. Los tiempos varian entre ejecuciones y equipos.

| n | Comparaciones | Tiempo aproximado |
|---:|---:|---:|
| 100 | 9.900 | 0,63 ms |
| 1.000 | 999.000 | 7,57 ms |
| 2.000 | 3.998.000 | 27,64 ms |
| 4.000 | 15.996.000 | 78,43 ms |
| 8.000 | 63.992.000 | 291,98 ms |
| 16.000 | 255.984.000 | 1,47 s |
| 100.000 | 9.999.900.000 | 64,32 s |

Al duplicar `n`, las comparaciones se multiplican casi exactamente por cuatro, porque `n * (n - 1)` es cuadratico. Los tiempos tambien crecen aproximadamente en esa proporcion, aunque sufren variaciones por el entorno y por el trabajo adicional de `includes`.

### Estimaciones y costo de `includes`

La medicion de 100.000 ventas tomo aproximadamente 64,32 segundos. Si se extrapola el crecimiento cuadratico, 1.000.000 de ventas tardaria cerca de 100 veces mas: unos 6.432 segundos, o 107 minutos. Es una estimacion, no una medicion.

`recurrentes.includes(...)` tambien busca recorriendo el arreglo `recurrentes`. En el peor caso puede revisar hasta O(n) elementos cada vez y se llama dentro del ciclo exterior, por lo que su costo acumulado puede ser O(n²). Sumado a las comparaciones del ciclo doble, la funcion sigue siendo O(n²), no O(n³): `includes` no esta dentro del ciclo interior.

### Conclusion para la gerente

El informe tarda porque cada venta se compara con casi todas las demas: con 100.000 registros ya tomo alrededor de un minuto. Para volumenes mayores conviene agrupar o contar clientes con un objeto en una sola pasada, en vez de repetir las comparaciones.

## 8. Total de una ciudad: ciclo frente a metodos encadenados

### Comprobacion con 10.000 ventas

`src/generador.js` exporta `generarVentas(n)`, que repite los registros de ejemplo hasta crear exactamente `n` ventas. Cada registro generado es una copia, por lo que las funciones no modifican los datos base. Para repetir la comprobacion se ejecuta:

```bash
node src/comparar_ciudad.js
```

La prueba usa 10.000 ventas para Bogota. Ambas implementaciones calculan **229.934.000** COP y `coinciden` da `true`.

### Recorridos y arreglos temporales

| Version | Recorridos completos de `ventas` | Arreglos nuevos | Tiempo | Espacio auxiliar |
|---|---:|---:|---:|---:|
| `totalCiudadCadena` (ciclo) | 1 | 0 | O(n) | O(1) |
| `totalCiudadCadenaMetodos` (`map`, `filter`, `map`, `reduce`) | 4 | 3 | O(n) | O(n) |

En la version encadenada, el primer `map` crea un arreglo de `n` objetos normalizados; `filter` crea otro arreglo con las coincidencias; el segundo `map` crea un arreglo con sus valores. `reduce` recorre ese ultimo arreglo y retorna un numero, sin crear un arreglo. En el peor caso, los tres arreglos pueden tener hasta `n` elementos, por lo que el espacio auxiliar total sigue siendo O(n). La version de ciclo mantiene solo el total y la ciudad normalizada, una cantidad fija de variables.

Las dos versiones son O(n) en tiempo porque cada una realiza una cantidad fija de pasadas lineales: el ciclo hace `n` iteraciones y la cadena hace cuatro operaciones que, por separado, recorren hasta `n` elementos. Su costo se puede expresar como `n` frente a `4n` (mas operaciones constantes); al simplificar Big O se eliminan los factores constantes, entonces ambas quedan O(n). Cuatro recorridos aumentan el trabajo real y las asignaciones, pero no cambian el orden de crecimiento.

### Complejidad espacial de las funciones del motor

Se considera memoria auxiliar creada por la funcion, sin contar el arreglo de entrada. Las funciones instrumentadas tambien reciben como entrada el objeto contador.

| Funcion(es) | Espacio auxiliar | Motivo |
|---|---:|---|
| `valorVenta`, `totalVendido`, `unidadesVendidas`, `ventaMayor`, `ticketPromedio`, `ventasPorCiudad`, `totalVendidoM`, `unidadesVendidasM` | O(1) | Usan acumuladores, referencias o variables escalares. |
| `ventasPorCiudadM` | O(n) | `filter` crea `ventasFiltradas`, que puede contener todas las ventas. |
| `totalPorCiudad`, `totalPorCiudadInstrumentado` | O(n) | Conservan el objeto de totales por ciudad; `totalPorCiudad` tambien crea el arreglo de ciudades unicas. En general el numero de categorias distintas puede crecer hasta n. |
| `unidadesPorProducto` | O(n) | Crea la lista de productos unicos y el objeto de totales, que puede tener hasta n claves. |
| `topProductosPorValor` | O(n) | Mantiene lista de productos unicos, objeto de totales, arreglo `Object.entries` y arreglo de resultado de `slice`; todos pueden crecer con n. La ordenacion usa ademas memoria dependiente de la implementacion, como maximo O(n). |
| `ventasDelDia` | O(n) | El arreglo `Sell` puede guardar todas las ventas si todas coinciden. |
| `totalVendidoInstrumentado`, `ventaMayorInstrumentada`, `primeraVentaInstrumentada` | O(1) | Mantienen solo acumuladores, referencias y actualizaciones al contador. |
| `clientesRecurrentes` | O(n) | El arreglo `recurrentes` puede contener hasta n clientes distintos. |
| `totalCiudadCadena` | O(1) | Solo conserva acumulador y ciudad normalizada. |
| `totalCiudadCadenaMetodos` | O(n) | Crea tres arreglos intermedios mediante `map`, `filter` y `map`. |

La distincion importante en los agrupamientos es que un objeto de resultados no es automaticamente O(1): si puede acumular una clave por cada ciudad o producto distinto, su espacio es proporcional al numero de categorias y, en el peor caso, a n. Por eso `totalPorCiudad` y `topProductosPorValor` usan O(n) adicional.

### Version elegida

El motor conserva `totalCiudadCadena`, la version de ciclo. Las dos son lineales en tiempo y la version encadenada hace el flujo de transformacion explicito, pero en esta consulta el ciclo se lee con facilidad y calcula el total sin construir tres arreglos temporales. Para una funcion que se ejecuta sobre arreglos grandes, O(1) de memoria auxiliar es una ventaja concreta sin sacrificar claridad. `totalCiudadCadenaMetodos` queda exportada para comparar y aprender el encadenamiento.

## 9. Informe de rendimiento v0.2

Se agrego `RENDIMIENTO.md` como informe tecnico con tiempo y espacio de cada funcion exportada por `analitica.js`, las justificaciones tomadas de sus recorridos y estructuras, las mediciones disponibles, una proyeccion para un millon de ventas y el orden de riesgo al crecer los datos. Las cifras instrumentadas se distinguen de los milisegundos medidos: `src/medir.js` cuenta eventos, mientras `src/medir_recurrentes.js` cronometra `clientesRecurrentes`.

La medicion repetida de `clientesRecurrentes` hasta 16.000 ventas registro 9.551 ms y 255.984.000 comparaciones. Con la formula de pares `n(n-1)`, la proyeccion para un millon es aproximadamente 10 h 22 min; es una extrapolacion y puede variar por el equipo y el recolector de basura. Para una siguiente optimizacion, el informe propone contar frecuencias en un `Map`, reduciendo el trabajo esperado a O(n) y usando O(u) memoria, donde u es el numero de clientes unicos. Se debe fijar y dejar escrita la regla de orden de salida y el tratamiento de ventas con cantidad cero antes de cambiar la funcion.

## 10. Metodo de resolucion: clientes recurrentes (Dia 2)

Antes de optimizar `clientesRecurrentes`, se aplica el metodo de resolucion de retos para dejar claro el problema y poder contrastar la solucion actual con las alternativas.

### Entender el problema

- **Entrada:** un arreglo `ventas`; cada elemento tiene un identificador de cliente en `venta.cliente`. La funcion acepta opcionalmente un contador para registrar comparaciones.
- **Salida:** un arreglo con cada codigo de cliente que aparece en mas de una venta, sin duplicados. Se conserva el orden de primera aparicion entre los clientes recurrentes.
- **Restricciones:** no modificar las ventas recibidas; considerar el arreglo vacio; cada venta cuenta como una compra, incluso si `cantidad` es cero, porque la regla actual compara transacciones y no unidades. Los codigos de cliente se comparan con igualdad estricta. El contador, si se entrega, debe tener `comparaciones` inicializado.
- **Ejemplos:** `[] -> []`; `[A] -> []`; `[A, B, A] -> [A]`; `[A, B, A, B] -> [A, B]`. La secuencia de ejemplo representa los valores de `venta.cliente`.

### Solucion directa (fuerza bruta)

Para cada venta se revisan todas las otras ventas. Si se encuentra el mismo cliente, se marca como recurrente. Al terminar la busqueda de esa venta, `includes` evita agregar otra vez un codigo ya incluido.

- **Complejidad temporal:** O(n²) por comparar pares. La comprobacion `includes` tambien puede costar hasta O(n) por consulta y, al ejecutarse dentro del ciclo externo, suma como maximo O(n²). No convierte el algoritmo en O(n³), pues no esta dentro del ciclo interior.
- **Complejidad espacial:** O(u), donde u es el numero de clientes recurrentes distintos; en el peor caso O(n), por el arreglo de salida. Aparte se usan variables escalares O(1).
- **Fortaleza:** es directa y facilita explicar por que un cliente se repite; no requiere estructuras auxiliares para contar.
- **Debilidad:** repite comparaciones de pares y escala mal. En 16.000 ventas se observaron 255.984.000 comparaciones y cerca de 9.551 ms en la ejecucion registrada.

### Idea de optimizacion

En lugar de volver a buscar cada cliente en el arreglo, se puede guardar su frecuencia en un `Map`. Una pasada cuenta las compras y una segunda pasada sobre las claves selecciona los que tienen frecuencia mayor que uno. El `Map` mantiene el orden de insercion, por lo que se puede conservar el orden de primera aparicion sin alterar la entrada.

Si hay u clientes unicos, la propuesta requiere O(n + u) tiempo esperado, que se simplifica a O(n), y O(u) memoria. Dos pasadas lineales siguen siendo O(n). La version nueva debe probar los ejemplos anteriores y comparar sus resultados ordenados con la fuerza bruta para las ventas originales y para los datos generados. La implementacion se documenta aqui como propuesta del metodo; no se modifica en esta entrega.

## 11. Implementacion y medicion de clientes recurrentes (Dia 2)

Se completaron las seis fases del metodo de resolucion:

1. **Entender:** la entrada es un arreglo de ventas y el campo `cliente` identifica cada compra. La salida es una lista sin duplicados de quienes aparecen mas de una vez. Una venta con cantidad cero cuenta como compra porque el criterio es la repeticion de transacciones.
2. **Ejemplos y casos borde:** arreglo vacio -> `[]`; un cliente -> `[]`; `A, B, A` -> `[A]`; `A, B, A, B` -> `[A, B]`. Para comparar algoritmos se ordenan las salidas, pues el orden de descubrimiento puede variar.
3. **Fuerza bruta:** `clientesRecurrentes` compara cada venta con todas las demas. Hace n(n-1) comparaciones, por lo que su tiempo es O(n²). El resultado puede guardar hasta u clientes, O(u) espacio.
4. **Optimizar:** usar una estructura de consulta por cliente. Un `Set` separa vistos y repetidos; un `Map` cuenta compras por cliente. Con operaciones de conjunto y mapa esperadas constantes, las nuevas versiones recorren los datos una cantidad fija de veces: O(n) tiempo y O(u) memoria auxiliar, donde u es la cantidad de clientes distintos (peor caso O(n)).
5. **Implementar:** `clientesRecurrentesSet` usa `has`, `add` y `size`; `comprasPorCliente` acumula conteos con `Map.has`, `get` y `set`; `clientesRecurrentesMap` obtiene desde el mapa las claves con conteo mayor que uno. Las tres funciones de recurrentes permanecen disponibles para contrastar.
6. **Probar y medir:** `src/comparar_recurrentes.js` ordena las salidas antes de compararlas, prueba las 12 ventas originales y 5.000 generadas, y mide con `console.time` y reloj de alta resolucion.

### Verificacion de resultados

Las tres versiones devolvieron los mismos clientes en ambos conjuntos. En el Día 1 el resultado ordenado fue `[C01, C02, C03]`. Con 5.000 ventas generadas fue `[C01, C02, C03, C04, C05, C06, C07, C08]`. El generador repite los registros originales, por eso cada uno de esos ocho códigos aparece varias veces.

### Tiempos observados

Una ejecución de `node src/comparar_recurrentes.js` produjo estos tiempos aproximados en milisegundos. Se reportan los tiempos de `process.hrtime.bigint`; `console.time` imprime además la duración legible durante la ejecución. La versión original no se corrió con 100.000 ventas por su costo cuadrático.

| Ventas | Original O(n²) | Set O(n) esperado | Map O(n) esperado |
|---:|---:|---:|---:|
| 1.000 | 4,958 ms | 0,369 ms | 0,273 ms |
| 10.000 | 334,726 ms | 7,958 ms | 1,620 ms |
| 100.000 | Omitido; proyección aproximada 33.473 ms | 6,386 ms | 4,011 ms |

La proyección de la original para 100.000 toma como base los 334,726 ms observados en 10.000 y multiplica por 100, según el crecimiento aproximado n². No se presenta como medición. Set y Map quedaron muy por debajo del requisito de un segundo en 100.000 para esta ejecución. Los tiempos pueden variar por equipo, carga y calentamiento de Node; la clase de crecimiento se justifica por el código, no solo por los cronómetros.

### Intercambio entre tiempo y memoria

La fuerza bruta usa poca memoria auxiliar aparte de la lista resultado, pero repite comparaciones y su tiempo crece cuadráticamente. Set guarda clientes vistos y repetidos, y Map conserva un conteo por cliente; ambos necesitan O(u) memoria auxiliar, hasta O(n) si cada venta tuviera un cliente diferente. A cambio, las búsquedas y actualizaciones son O(1) esperado, de modo que el proceso total crece linealmente. La variante Map crea además arreglos temporales proporcionales a u al filtrar y proyectar sus entradas; su espacio sigue siendo O(u). En este caso el costo adicional de memoria es pequeño frente a la reducción de tiempo.

Para repetir verificación y medición se ejecuta `node src/comparar_recurrentes.js` desde la raíz del proyecto.

