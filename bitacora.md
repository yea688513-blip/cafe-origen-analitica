# BitÃ¡cora del Proyecto: CafÃ© Origen AnalÃ­tica

## 1. ConfiguraciÃ³n y Estructura Inicial
- **Repositorio:** `cafe-origen-analitica` (inicializado con Git y vinculado a un repositorio pÃºblico en GitHub con el mismo nombre).
- **Estructura base:**
  - `src/datos.js`: arreglo `ventas` con los 12 registros originales sin alterar, exportado con `module.exports`.
  - `src/explorar.js`: script de exploraciÃ³n inicial que imprime el total de registros (`12`), el primer registro (`id: 1`), el Ãºltimo (`id: 12`), el producto en el Ã­ndice `4` (`'Origen Sierra 500 g'`) y la tabla completa con `console.table()`.
  - `src/analitica.js`: mÃ³dulo destinado a la limpieza, transformaciÃ³n y cÃ¡lculo de mÃ©tricas (versiones con ciclos, mÃ©todos de arreglo, agrupaciÃ³n, ranking y consulta diaria).
  - `src/verificar.js`: script de contraste que valida la equivalencia entre las funciones con ciclos y las funciones con mÃ©todos de arreglo.
  - `src/reporte.js`: informe ejecutivo en consola formateado en pesos colombianos (`es-CO`) para ejecuciÃ³n directa sin abrir el cÃ³digo.
  - `README.md` y `bitacora.md`: documentaciÃ³n general del proyecto y registro tÃ©cnico de decisiones.

---

## 2. Diccionario de datos

Cada objeto dentro del arreglo `ventas` representa una transacciÃ³n con las siguientes propiedades:

| Propiedad | Tipo de dato | Significado / DescripciÃ³n |
| :--- | :--- | :--- |
| `id` | `number` | Identificador numÃ©rico Ãºnico y secuencial de la venta (del `1` al `12`). |
| `fecha` | `string` | Fecha de la transacciÃ³n en formato estÃ¡ndar ISO (`YYYY-MM-DD`). |
| `cliente` | `string` | CÃ³digo identificador Ãºnico del cliente que realiza la compra (ej. `'C01'`, `'C02'`). |
| `producto` | `string` | Nombre del artÃ­culo o presentaciÃ³n de cafÃ© adquirida (incluye gramaje en cafÃ©s y accesorios como prensa o molino). |
| `ciudad` | `string` | Ciudad en la que se registrÃ³ o enviÃ³ la venta. |
| `cantidad` | `number` | NÃºmero de unidades adquiridas en la transacciÃ³n. |
| `precio` | `number` | Precio unitario del producto expresado en pesos colombianos (COP). |

---

## 3. Casos borde detectados

Al inspeccionar los 12 registros originales en `src/datos.js`, se identificaron los siguientes problemas de calidad y particularidades en los datos:

1. **Inconsistencia de formato y espacios en `ciudad` (`id: 5`):**
   - **Problema:** En el registro `id: 5`, el valor de `ciudad` aparece escrito en minÃºscula y con un espacio en blanco al final (`'medellÃ­n '`), a diferencia de los registros `id: 1`, `id: 4` e `id: 11` donde figura correctamente como `'MedellÃ­n'`. Si se agrupan las ventas por ciudad sin limpiar este campo, MedellÃ­n aparecerÃ­a dividida en dos categorÃ­as distintas.
   - **DecisiÃ³n:** Mantener el dato intacto en `datos.js` y normalizarlo en la capa de procesamiento (`analitica.js`) aplicando `.trim()` para eliminar espacios sobrantes y estandarizando la capitalizaciÃ³n (primera letra en mayÃºscula) antes de realizar agrupaciones.

2. **Venta con cantidad en cero (`id: 8`):**
   - **Problema:** El registro `id: 8` (`cliente: 'C06'`, `producto: 'Origen Huila 500 g'`) tiene `cantidad: 0` con `precio: 42000`. Esto genera un ingreso calculado de `$0` (`0 * 42000`) y puede distorsionar mÃ©tricas como el ticket promedio por transacciÃ³n o el conteo de ventas efectivas (ademÃ¡s de dejar a `'C06'` sin unidades reales compradas).
   - **DecisiÃ³n:** No eliminar el registro de `datos.js`, pero en `analitica.js` filtrar las transacciones con `cantidad <= 0` al calcular mÃ©tricas de ventas efectivas, unidades vendidas y promedios, reportando este registro por separado como una orden anulada o sin unidades.

3. **Clientes recurrentes y clientes codificados sin catÃ¡logo de nombres (`cliente`):**
   - **Problema:** La propiedad `cliente` almacena cÃ³digos (`'C01'` a `'C08'`) en lugar de nombres completos, y varios clientes se repiten en distintas fechas y productos (`'C01'` aparece 3 veces en los `id: 1, 4, 11`; `'C02'` en `id: 2, 7`; `'C03'` en `id: 3, 9`). AdemÃ¡s, `'C06'` aparece Ãºnicamente en la venta con `cantidad: 0` (`id: 8`).
   - **DecisiÃ³n:** Al calcular mÃ©tricas de clientes Ãºnicos o ranking de mejores compradores en `analitica.js`, se agruparÃ¡n las ventas por el cÃ³digo `cliente` (tratÃ¡ndolo como llave primaria del comprador) y se excluirÃ¡ de los "clientes activos con compra" a quienes solo registren transacciones con `cantidad === 0` (como `'C06'`).

4. **Mezcla de categorÃ­as en `producto` (cafÃ©s vs. accesorios):**
   - **Problema:** La columna `producto` combina bolsas de cafÃ© por gramaje (`'Origen Huila 500 g'`, `'Origen NariÃ±o 250 g'`, `'Origen Sierra 500 g'`) con accesorios de preparaciÃ³n (`'Prensa francesa'`, `'Molino manual'`).
   - **DecisiÃ³n:** Conservar la descripciÃ³n original en `datos.js` y, si se requiere anÃ¡lisis por lÃ­nea de negocio en `analitica.js`, clasificar dinÃ¡micamente los productos segÃºn contengan `"Origen"` (categorÃ­a *CafÃ©*) o correspondan a equipos (*Accesorios*).

---

## 4. Plan en pseudocÃ³digo de los indicadores

Antes de implementar `src/analitica.js`, se define la lÃ³gica paso a paso para cada procesamiento e indicador, respetando las decisiones de limpieza documentadas en los casos borde:

### 0. PreparaciÃ³n y limpieza de datos (`ventasLimpias`)
- **QuÃ© recorro:** el arreglo original `ventas`.
- **Con quÃ© valor inicio:** un arreglo vacÃ­o `ventasLimpias = []`.
- **QuÃ© condiciÃ³n aplico:** verifico que `venta.cantidad > 0` (para descartar registros con cantidad en cero como el `id: 8`).
- **QuÃ© acumulo / transformo:** normalizo `venta.ciudad` quitando espacios con `.trim()` y estandarizando la primera letra en mayÃºscula (corrigiendo `'medellÃ­n '` -> `'MedellÃ­n'`), y agrego el objeto limpio al arreglo `ventasLimpias`.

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

## 5. Predicción de operaciones antes de medir

Antes de ejecutar las funciones instrumentadas, predigo que si `n` (la cantidad de ventas) se multiplica por 10, el número de operaciones de cada función también aumentará aproximadamente 10 veces:

- `totalVendidoInstrumentado`: recorre cada venta una vez para sumar su valor, por eso espero un crecimiento lineal.
- `ventaMayorInstrumentada`: recorre cada venta una vez y compara su valor con el mayor encontrado, por eso espero un crecimiento lineal.
- `totalPorCiudadInstrumentado`: recorre cada venta una vez y acumula su valor en la ciudad correspondiente, por eso espero un crecimiento lineal.

En las tres funciones espero un crecimiento de orden `O(n)`, porque el trabajo aumenta en proporción a la cantidad de ventas.
## 6. Comparación entre predicción y medición

La predicción se cumplió: al multiplicar `n` por 10, las operaciones de las funciones que recorren todas las ventas también se multiplicaron por 10. `primeraVentaInstrumentada` se mantuvo en 1 operación.

| n | totalVendidoInstrumentado | ventaMayorInstrumentada | totalPorCiudadInstrumentado | primeraVentaInstrumentada |
|---:|---:|---:|---:|---:|
| 100 | 100 | 200 | 200 | 1 |
| 1.000 | 1.000 | 2.000 | 2.000 | 1 |
| 10.000 | 10.000 | 20.000 | 20.000 | 1 |
| 100.000 | 100.000 | 200.000 | 200.000 | 1 |

### Clasificación y justificación

- **`primeraVentaInstrumentada`: O(1).** Solo accede a `ventas[0]` y suma una visita al contador. Por eso registra 1 operación para cualquier tamaño de arreglo.
- **`totalVendidoInstrumentado`: O(n).** Su ciclo visita cada venta una vez. El contador pasa de 100 a 1.000, 10.000 y 100.000 cuando `n` aumenta en la misma proporción.
- **`ventaMayorInstrumentada`: O(n).** Tiene un ciclo que visita cada venta y hace una comparación por visita. El total medido es `2n`: 200, 2.000, 20.000 y 200.000.
- **`totalPorCiudadInstrumentado`: O(n).** También tiene un solo ciclo; en cada visita cuenta el elemento y una comparación para revisar si la ciudad ya tiene total. El total medido es `2n`: 200, 2.000, 20.000 y 200.000.

Ninguna de estas funciones es **O(n²)**: en sus implementaciones instrumentadas no hay un ciclo dentro de otro que recorra las `n` ventas. Los números medidos crecen proporcionalmente a `n` (o se mantienen constantes en `primeraVenta`).

