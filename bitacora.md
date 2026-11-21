# Bitácora del Proyecto: Café Origen Analítica

## 1. Configuración y Estructura Inicial
- **Repositorio:** `cafe-origen-analitica` (inicializado con Git y vinculado a un repositorio público en GitHub con el mismo nombre).
- **Estructura base:**
  - `src/datos.js`: arreglo `ventas` con los 12 registros originales sin alterar, exportado con `module.exports`.
  - `src/explorar.js`: script de exploración inicial que imprime el total de registros (`12`), el primer registro (`id: 1`), el último (`id: 12`), el producto en el índice `4` (`'Origen Sierra 500 g'`) y la tabla completa con `console.table()`.
  - `src/analitica.js`: módulo destinado a la limpieza, transformación y cálculo de métricas.
  - `README.md` y `bitacora.md`: documentación general del proyecto y registro técnico de decisiones.

---

## 2. Diccionario de datos

Cada objeto dentro del arreglo `ventas` representa una transacción con las siguientes propiedades:

| Propiedad | Tipo de dato | Significado / Descripción |
| :--- | :--- | :--- |
| `id` | `number` | Identificador numérico único y secuencial de la venta (del `1` al `12`). |
| `fecha` | `string` | Fecha de la transacción en formato estándar ISO (`YYYY-MM-DD`). |
| `cliente` | `string` | Código identificador único del cliente que realiza la compra (ej. `'C01'`, `'C02'`). |
| `producto` | `string` | Nombre del artículo o presentación de café adquirida (incluye gramaje en cafés y accesorios como prensa o molino). |
| `ciudad` | `string` | Ciudad en la que se registró o envió la venta. |
| `cantidad` | `number` | Número de unidades adquiridas en la transacción. |
| `precio` | `number` | Precio unitario del producto expresado en pesos colombianos (COP). |

---

## 3. Casos borde detectados

Al inspeccionar los 12 registros originales en `src/datos.js`, se identificaron los siguientes problemas de calidad y particularidades en los datos:

1. **Inconsistencia de formato y espacios en `ciudad` (`id: 5`):**
   - **Problema:** En el registro `id: 5`, el valor de `ciudad` aparece escrito en minúscula y con un espacio en blanco al final (`'medellín '`), a diferencia de los registros `id: 1`, `id: 4` e `id: 11` donde figura correctamente como `'Medellín'`. Si se agrupan las ventas por ciudad sin limpiar este campo, Medellín aparecería dividida en dos categorías distintas.
   - **Decisión:** Mantener el dato intacto en `datos.js` y normalizarlo en la capa de procesamiento (`analitica.js`) aplicando `.trim()` para eliminar espacios sobrantes y estandarizando la capitalización (primera letra en mayúscula) antes de realizar agrupaciones.

2. **Venta con cantidad en cero (`id: 8`):**
   - **Problema:** El registro `id: 8` (`cliente: 'C06'`, `producto: 'Origen Huila 500 g'`) tiene `cantidad: 0` con `precio: 42000`. Esto genera un ingreso calculado de `$0` (`0 * 42000`) y puede distorsionar métricas como el ticket promedio por transacción o el conteo de ventas efectivas (además de dejar a `'C06'` sin unidades reales compradas).
   - **Decisión:** No eliminar el registro de `datos.js`, pero en `analitica.js` filtrar las transacciones con `cantidad <= 0` al calcular métricas de ventas efectivas, unidades vendidas y promedios, reportando este registro por separado como una orden anulada o sin unidades.

3. **Clientes recurrentes y clientes codificados sin catálogo de nombres (`cliente`):**
   - **Problema:** La propiedad `cliente` almacena códigos (`'C01'` a `'C08'`) en lugar de nombres completos, y varios clientes se repiten en distintas fechas y productos (`'C01'` aparece 3 veces en los `id: 1, 4, 11`; `'C02'` en `id: 2, 7`; `'C03'` en `id: 3, 9`). Además, `'C06'` aparece únicamente en la venta con `cantidad: 0` (`id: 8`).
   - **Decisión:** Al calcular métricas de clientes únicos o ranking de mejores compradores en `analitica.js`, se agruparán las ventas por el código `cliente` (tratándolo como llave primaria del comprador) y se excluirá de los "clientes activos con compra" a quienes solo registren transacciones con `cantidad === 0` (como `'C06'`).

4. **Mezcla de categorías en `producto` (cafés vs. accesorios):**
   - **Problema:** La columna `producto` combina bolsas de café por gramaje (`'Origen Huila 500 g'`, `'Origen Nariño 250 g'`, `'Origen Sierra 500 g'`) con accesorios de preparación (`'Prensa francesa'`, `'Molino manual'`).
   - **Decisión:** Conservar la descripción original en `datos.js` y, si se requiere análisis por línea de negocio en `analitica.js`, clasificar dinámicamente los productos según contengan `"Origen"` (categoría *Café*) o correspondan a equipos (*Accesorios*).

   ---

## 4. Plan en pseudocódigo de los indicadores

Antes de implementar `src/analitica.js`, se define la lógica paso a paso para cada procesamiento e indicador, respetando las decisiones de limpieza documentadas en los casos borde:

### 0. Preparación y limpieza de datos (`ventasLimpias`)
- **Qué recorro:** el arreglo original `ventas`.
- **Con qué valor inicio:** un arreglo vacío `ventasLimpias = []`.
- **Qué condición aplico:** verifico que `venta.cantidad > 0` (para descartar registros con cantidad en cero como el `id: 8`).
- **Qué acumulo / transformo:** normalizo `venta.ciudad` quitando espacios con `.trim()` y estandarizando la primera letra en mayúscula (corrigiendo `'medellín '` -> `'Medellín'`), y agrego el objeto limpio al arreglo `ventasLimpias`.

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

---

## 5. Pruebas y manejo de arreglo vacío (`[]`)

Se probaron todas las funciones de `src/analitica.js` con tres escenarios de entrada: el arreglo completo de 12 registros, un arreglo con un único elemento (`[ventas[0]]`) y un arreglo vacío (`[]`).

### Resultados obtenidos por escenario

| Función | Muestra completa (12 reg.) | 1 elemento (`[ventas[0]]`) | Arreglo vacío (`[]`) | Decisión y justificación para `[]` |
| :--- | :--- | :--- | :--- | :--- |
| `totalVendido` | `985000` | `84000` | `0` | Si no hay ventas registradas, el ingreso total acumulado es `$0`. |
| `unidadesVendidas` | `21` | `2` | `0` | Sin transacciones, salieron `0` unidades del inventario. |
| `ventaMayor` | Registro `id: 10` (`$168.000`) | Registro `id: 1` (`$84.000`) | `null` | Un arreglo vacío no contiene ningún objeto de venta válido para retornar. |
| `ticketPromedio` | `89545.45` (`985000 / 11`) | `84000` | `0` | Se valida `totalV === 0` antes de dividir para evitar `0 / 0` (`NaN`). |
| `ventasPorCiudad(..., "Medellín")` | `356000` | `84000` | `0` | Sin ventas en el arreglo, la ciudad acumula `$0` vendidos. |

---

## 6. Tablas de traza manual (Verificación)

### Traza 1: `ventasPorCiudad(ventas, "Medellín")`
- **Valores iniciales:** `ciudadN = "medellín"`, `totalC = 0`.
- **Objetivo:** Verificar que se acumulan todas las ventas de Medellín, incluyendo el registro `id: 5` escrito como `'medellín '`.

| Iteración | `venta.id` | `venta.ciudad` original | `ciudad.trim().toLowerCase()` | ¿Es igual a `"medellín"`? | `valorVenta(venta)` | `totalC` acumulado |
| :---: | :---: | :--- | :--- | :---: | :---: | :---: |
| 1 | 1 | `'Medellín'` | `'medellín'` | Sí | `84000` | `84000` |
| 2 | 2 | `'Bogotá'` | `'bogotá'` | No | `26000` | `84000` |
| 3 | 3 | `'Cali'` | `'cali'` | No | `95000` | `84000` |
| 4 | 4 | `'Medellín'` | `'medellín'` | Sí | `42000` | `126000` |
| 5 | 5 | `'medellín '` | `'medellín'` | Sí | `135000` | `261000` |
| 6 | 6 | `'Bogotá'` | `'bogotá'` | No | `52000` | `261000` |
| 7 | 7 | `'Bogotá'` | `'bogotá'` | No | `120000` | `261000` |
| 8 | 8 | `'Cali'` | `'cali'` | No | `0` | `261000` |
| 9 | 9 | `'Cali'` | `'cali'` | No | `90000` | `261000` |
| 10 | 10 | `'Pereira'` | `'pereira'` | No | `168000` | `261000` |
| 11 | 11 | `'Medellín'` | `'medellín'` | Sí | `95000` | `356000` |
| 12 | 12 | `'Bogotá'` | `'bogotá'` | No | `78000` | `356000` |

- **Resultado final manual:** `356000` — **Coincide exactamente con el resultado del programa.**

---

### Traza 2: `ventaMayor(ventas)`
- **Valores iniciales:** `ventaMayor = ventas[0]` (`id: 1`), `help = 84000`.
- **Objetivo:** Verificar el patrón máximo recorriendo los 12 registros hasta encontrar el de mayor valor (`cantidad * precio`).

| Iteración | `venta.id` | `venta.producto` | `valorVenta(venta)` | `help` antes de comparar | ¿`valorVenta(venta) > help`? | `ventaMayor.id` al cerrar paso | `help` al cerrar paso |
| :---: | :---: | :--- | :---: | :---: | :---: | :---: | :---: |
| 1 | 1 | Origen Huila 500 g | `84000` | `84000` | No | `1` | `84000` |
| 2 | 2 | Origen Nariño 250 g | `26000` | `84000` | No | `1` | `84000` |
| 3 | 3 | Prensa francesa | `95000` | `84000` | **Sí** | `3` | `95000` |
| 4 | 4 | Origen Huila 500 g | `42000` | `95000` | No | `3` | `95000` |
| 5 | 5 | Origen Sierra 500 g | `135000` | `95000` | **Sí** | `5` | `135000` |
| 6 | 6 | Origen Nariño 250 g | `52000` | `135000` | No | `5` | `135000` |
| 7 | 7 | Molino manual | `120000` | `135000` | No | `5` | `135000` |
| 8 | 8 | Origen Huila 500 g | `0` | `135000` | No | `5` | `135000` |
| 9 | 9 | Origen Sierra 500 g | `90000` | `135000` | No | `5` | `135000` |
| 10 | 10 | Origen Huila 500 g | `168000` | `135000` | **Sí** | `10` | `168000` |
| 11 | 11 | Prensa francesa | `95000` | `168000` | No | `10` | `168000` |
| 12 | 12 | Origen Nariño 250 g | `78000` | `168000` | No | `10` | `168000` |

- **Resultado final manual:** Registro completo con `id: 10` (`Origen Huila 500 g`, `cantidad: 4`, `precio: 42000`, total `$168.000`) — **Coincide exactamente con el resultado del programa.**