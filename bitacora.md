# Bitácora del Proyecto: Café Origen Analítica

## 1. Configuración y Estructura Inicial
- **Repositorio:** `cafe-origen-analitica` (inicializado con Git y vinculado a un repositorio público en GitHub con el mismo nombre).
- **Estructura base:**
  - `src/datos.js`: arreglo `ventas` con los 12 registros originales sin alterar, exportado con `module.exports`.
  - `src/explorar.js`: script de exploración inicial que imprime el total de registros (`12`), el primer registro (`id: 1`), el último (`id: 12`), el producto en el índice `4` (`'Origen Sierra 500 g'`) y la tabla completa con `console.table()`.
  - `src/analitica.js`: módulo destinado a la limpieza, transformación y cálculo de métricas (versiones con ciclos, métodos de arreglo, agrupación, ranking y consulta diaria).
  - `src/verificar.js`: script de contraste que valida la equivalencia entre las funciones con ciclos y las funciones con métodos de arreglo.
  - `src/reporte.js`: informe ejecutivo en consola formateado en pesos colombianos (`es-CO`) para ejecución directa sin abrir el código.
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