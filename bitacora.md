# Bitacora del proyecto: Cafe Origen Analitica

## 1. Configuracion y estructura inicial (MiniReto 1)

- Repositorio: `cafe-origen-analitica` (Git inicializado y conectado al repositorio publico en GitHub).
- Estructura actual: `src/` con `datos.js`, `catalogo.js`, `septiembre.js`, `analitica.js`, `generador.js`, `explorar.js`, `pruebas.js`, `verificar.js`, `medir.js`, `medir_recurrentes.js`, `comparar_ciudad.js`, `comparar_recurrentes.js`, `comparar_reportes.js` y `reporte.js`; en la raiz `README.md`, `bitacora.md`, `RENDIMIENTO.md`.
- `src/explorar.js` muestra 12 registros, el primer registro (`id: 1`), el ultimo (`id: 12`), el producto en la posicion 4 (`Origen Sierra 500 g`) y la tabla completa con `console.table(ventas)`.

## 2. Diccionario de datos (MiniReto 1)

| Propiedad | Tipo | Significado |
|---|---|---|
| `id` | `number` | Identificador unico y secuencial de la venta (1 a 12). |
| `fecha` | `string` | Fecha en formato ISO (`YYYY-MM-DD`). |
| `cliente` | `string` | Codigo identificador del cliente (`C01` a `C08`). |
| `producto` | `string` | Nombre del producto vendido (cafe por gramaje o accesorio). |
| `ciudad` | `string` | Ciudad donde se registro la venta. |
| `cantidad` | `number` | Unidades adquiridas en la transaccion. |
| `precio` | `number` | Precio unitario en pesos colombianos (COP). |

## 3. Casos borde detectados (MiniReto 1)

1. **Inconsistencia en `ciudad` (`id: 5`):**
   - Problema: aparece como `'medellín '` (en minuscula y con espacio al final), mientras que `id: 1`, `id: 4` y `id: 11` aparecen como `'Medellín'`.
   - Decision: conservar el valor original en `src/datos.js` y normalizar en `src/analitica.js` con `trim().toLowerCase()` al comparar y `normalizarCiudad` al agrupar (`'Medellín'`).
2. **Venta con `cantidad: 0` (`id: 8`):**
   - Problema: cliente `C06` tiene `cantidad: 0` y `precio: 42000`. Aporta `$ 0` al total y afecta el ticket promedio si se cuenta en el denominador.
   - Decision: conservar el registro en `src/datos.js`; en `ticketPromedio` contar solo ventas con `cantidad > 0` (11 ventas validas en el Dia 1).
3. **Clientes codificados y repetidos (`cliente`):**
   - Problema: los clientes se identifican con codigos (`C01` a `C08`), algunos se repiten (`C01`: 3 veces, `C02`: 2 veces, `C03`: 2 veces) y `C06` solo registra la venta con cantidad 0.
   - Decision: usar el codigo `cliente` como clave exacta; en clientes recurrentes se cuentan transacciones registradas (regla explicita en MiniReto 6 y 9).
4. **Mezcla de categorias en `producto`:**
   - Problema: se mezclan cafes (`Origen ...`) con accesorios (`Prensa francesa`, `Molino manual`, etc.).
   - Decision: conservar los nombres exactos para mantener coincidencia con `src/catalogo.js`.

## 4. Pseudocodigo y trazas manuales (MiniReto 2)

En este reto NO se usan `map`, `filter` ni `reduce`; solo ciclos `for...of`.

### Pseudocodigo de cada indicador

1. **`valorVenta(venta)`**: retorna `venta.precio * venta.cantidad`.
2. **`totalVendido(ventas)`**:
   - Recorro: arreglo `ventas`.
   - Inicio: `total = 0`.
   - Condicion: ninguna (todas las ventas suman; cantidad 0 aporta 0).
   - Acumulo: `total = total + valorVenta(venta)`.
   - Vacio: retorna `0`.
3. **`unidadesVendidas(ventas)`**:
   - Recorro: arreglo `ventas`.
   - Inicio: `cantidadT = 0`.
   - Condicion: ninguna.
   - Acumulo: `cantidadT = cantidadT + venta.cantidad`.
   - Vacio: retorna `0`.
4. **`ventaMayor(ventas)`**:
   - Recorro: arreglo `ventas`.
   - Inicio: si `ventas.length === 0`, retorna `null`; si no, `mayor = ventas[0]` y `valorMayor = valorVenta(ventas[0])`.
   - Condicion: si `valorVenta(venta) > valorMayor`, actualizo `mayor` y `valorMayor`.
   - Vacio: retorna `null` (no inventa un registro).
5. **`ticketPromedio(ventas)`**:
   - Recorro: arreglo `ventas`.
   - Inicio: `totalValidas = 0`.
   - Condicion: si `venta.cantidad > 0`, incremento `totalValidas`.
   - Calculo: si `totalValidas === 0`, retorna `0`; si no, retorna `totalVendido(ventas) / totalValidas`.
   - Vacio: retorna `0` (evita `NaN`).
6. **`ventasPorCiudad(ventas, ciudad)`**:
   - Recorro: arreglo `ventas`.
   - Inicio: `ciudadN = ciudad.trim().toLowerCase()`, `totalC = 0`.
   - Condicion: si `venta.ciudad.trim().toLowerCase() === ciudadN`.
   - Acumulo: `totalC = totalC + valorVenta(venta)`.
   - Vacio: retorna `0`.

### Traza manual 1: `totalVendido(ventas)` (12 registros)

| id | cantidad | precio | valorVenta | total acumulado |
|---:|---:|---:|---:|---:|
| 1 | 2 | 42.000 | 84.000 | 84.000 |
| 2 | 1 | 26.000 | 26.000 | 110.000 |
| 3 | 1 | 95.000 | 95.000 | 205.000 |
| 4 | 1 | 42.000 | 42.000 | 247.000 |
| 5 | 3 | 45.000 | 135.000 | 382.000 |
| 6 | 2 | 26.000 | 52.000 | 434.000 |
| 7 | 1 | 120.000 | 120.000 | 554.000 |
| 8 | 0 | 42.000 | 0 | 554.000 |
| 9 | 2 | 45.000 | 90.000 | 644.000 |
| 10 | 4 | 42.000 | 168.000 | 812.000 |
| 11 | 1 | 95.000 | 95.000 | 907.000 |
| 12 | 3 | 26.000 | 78.000 | 985.000 |

Resultado manual: **985.000**. Coincide con `node src/pruebas.js`.

### Traza manual 2: `ventasPorCiudad(ventas, "Medellín")`

`ciudadN = "medellín"`.

| id | ciudad original | normalizada | coincide | valorVenta | totalC |
|---:|---|---|---|---|---:|
| 1 | `Medellín` | `medellín` | Si | 84.000 | 84.000 |
| 4 | `Medellín` | `medellín` | Si | 42.000 | 126.000 |
| 5 | `medellín ` | `medellín` | Si | 135.000 | 261.000 |
| 11 | `Medellín` | `medellín` | Si | 95.000 | 356.000 |

Resultado manual: **356.000**. Los otros 8 registros no coinciden. Coincide con `node src/pruebas.js`.

### Decisiones con arreglo vacio (`[]`)

Comprobado con `node src/pruebas.js`: `totalVendido([]) = 0`, `unidadesVendidas([]) = 0`, `ventaMayor([]) = null`, `ticketPromedio([]) = 0`, `ventasPorCiudad([], "Medellín") = 0`. Ninguna funcion falla ni devuelve `NaN`.

## 5. Las cinco preguntas de los metodos y agrupaciones (MiniReto 3)

| Funcion | Que recorro | Que filtro | Que transformo | Que acumulo | Como agrupo |
|---|---|---|---|---|---|
| `totalVendidoM` | `ventas` | Nada | Cada venta a `valorVenta(venta)` | Suma en `acumulado` desde `0` | No agrupa |
| `unidadesVendidasM` | `ventas` | Nada | Cada venta a `venta.cantidad` | Suma en `acumulado` desde `0` | No agrupa |
| `ventasPorCiudadM` | `ventas` | `ciudad.trim().toLowerCase() === ciudadM` | Filtradas a `valorVenta(venta)` | Suma en `totalM` desde `0` | No agrupa |
| `totalPorCiudad` | `ventas` | Nada | `ciudad` via `normalizarCiudad` | Suma de `valorVenta(venta)` por ciudad | Objeto diccionario `{ [ciudad]: total }` |
| `unidadesPorProducto` | `ventas` | Nada | Nada | Suma de `venta.cantidad` por producto | Objeto diccionario `{ [producto]: unidades }` |
| `topProductosPorValor` | `ventas` y entradas de `totales` | `slice(0, k)` | Objeto a arreglo de pares y orden descendente | Suma de `valorVenta(venta)` por producto | Objeto diccionario luego `Object.entries(totales)` |

Verificado con `node src/verificar.js`: todos los pares salen `OK`, `totalPorCiudad` devuelve exactamente 4 ciudades (`Medellín`, `Bogotá`, `Cali`, `Pereira`), `topProductosPorValor(ventas, 3)` devuelve los 3 productos de mayor valor y el orden de `ventas` no cambia.

## 6. Registro de depuracion (MiniReto 4)

### Error 1: "Bogotá aparecia dos veces"

- **Sintoma:** al agrupar ventas por ciudad, ciudades con distinta capitalizacion o espacios al final se separan en dos grupos (por ejemplo `'Medellín'` y `'medellín '`, o `'Bogotá'` y `'Bogotá '`).
- **Entrada que lo produce:** `ventas` del Dia 1 (`id: 5` tiene `'medellín '`) o cualquier venta con `'Bogotá '`.
- **Hipotesis:** si se usa `venta.ciudad` directamente como clave del objeto diccionario sin limpiar espacios ni capitalizacion, JavaScript trata `'Bogotá'` y `'Bogotá '` como claves distintas.
- **Prueba realizada:** `node src/verificar.js` ejecuta `totalPorCiudad(ventas)` y comprueba que `Object.keys` tenga longitud 4 (`Medellín`, `Bogotá`, `Cali`, `Pereira`).
- **Causa:** falta de normalizacion de cadenas antes de agrupar o comparar.
- **Correccion:** `normalizarCiudad(ciudad)` aplica `trim().toLowerCase()` y deja la primera letra en mayuscula; en mi version no se presentan duplicados.

### Error 2: "Ticket promedio daba NaN en un dia sin ventas"

- **Sintoma:** al filtrar un dia sin registros (`[]`), el ticket promedio devolvia `NaN`.
- **Entrada que lo produce:** `ventasDelDia(ventas, '2026-10-01')` devuelve `[]` y se pasa a `ticketPromedio([])`.
- **Hipotesis:** dividir `0 / 0` cuando no hay ventas con `cantidad > 0` produce `NaN`.
- **Prueba realizada:** `node src/pruebas.js` ejecuta `ticketPromedio([])` (devuelve `0`) y `node src/reporte.js` muestra el dia `2026-10-01` con `$ 0` y mensaje claro sin errores ni `NaN`.
- **Causa:** falta de validacion cuando el contador de ventas validas es `0`.
- **Correccion:** en `ticketPromedio` se verifica `if (totalValidas === 0) return 0;` antes de dividir.

## 7. Prediccion y medicion de operaciones (MiniReto 5)

### Prediccion previa

Si `n` se multiplica por 10:
- `totalVendidoInstrumentado`: visita cada elemento una vez; espero que sus operaciones se multipliquen por 10 (O(n)).
- `ventaMayorInstrumentada`: visita cada elemento y compara una vez; espero que sus operaciones se multipliquen por 10 (O(n)).
- `totalPorCiudadInstrumentado`: visita cada elemento y revisa la clave una vez; espero que sus operaciones se multipliquen por 10 (O(n)).
- `primeraVentaInstrumentada`: solo lee `ventas[0]`; espero que no crezca (O(1)).

### Resultados reales (`node src/medir.js` usando `generarVentas(n)`)

| n | totalVendido | ventaMayor | totalPorCiudad | primeraVenta |
|---:|---:|---:|---:|---:|
| 100 | 100 | 200 | 200 | 1 |
| 1.000 | 1.000 | 2.000 | 2.000 | 1 |
| 10.000 | 10.000 | 20.000 | 20.000 | 1 |
| 100.000 | 100.000 | 200.000 | 200.000 | 1 |

Comparacion: la prediccion se cumplio exactamente. Al multiplicar `n` por 10, las tres funciones lineales se multiplican exactamente por 10 y `primeraVentaInstrumentada` permanece en 1.

## 8. Diagnostico de `clientesRecurrentes` (MiniReto 6)

Verificacion Dia 1: `clientesRecurrentes(ventas)` devuelve `[ 'C01', 'C02', 'C03' ]`.

### Traza con 5 ventas (`[A, B, A, C, B]`, usando `j = i + 1`)

| i | cliente i | indices j revisados | comparaciones | coincidencia |
|---:|---|---|---:|---|
| 0 | A | 1, 2, 3, 4 | 4 | j=2 (`A`) -> agrega `A` |
| 1 | B | 2, 3, 4 | 3 | j=4 (`B`) -> agrega `B` |
| 2 | A | 3, 4 | 2 | ninguna |
| 3 | C | 4 | 1 | ninguna |
| 4 | B | ninguno | 0 | ninguna |
| **Total** | | | **10** | `[A, B]` |

Formula general: `n * (n - 1) / 2`. Para `n = 5`: `5 * 4 / 2 = 10`.

### Tiempos medidos (`node src/medir_recurrentes.js`)

| n | Comparaciones | Tiempo real |
|---:|---:|---:|
| 1.000 | 499.500 | 8,54 ms |
| 2.000 | 1.999.000 | 18,40 ms |
| 4.000 | 7.998.000 | 87,09 ms |
| 8.000 | 31.996.000 | 394,39 ms |
| 16.000 | 127.992.000 | 1.091,46 ms |
| 100.000 | 4.999.950.000 | 129.765 ms (2:09.765) |

Al duplicar `n`, las comparaciones se multiplican por ~4 y el tiempo sigue el mismo patron (de 4.000 a 8.000: 4,4x; de 8.000 a 16.000: 4,0x), propio de O(n²).
### Estimaciones

- **100.000 ventas:** proyeccion desde 16.000 = `48.937 ms`; la ejecucion real tardo `129.765 ms`.
- **1.000.000 ventas:** proyeccion cuadratica desde 16.000 = `4.263.505 ms` (~71,1 minutos).

### Costo oculto de `includes`

`recurrentes.includes(ventas[i].cliente)` esta dentro del `if` de los dos ciclos anidados. En el peor caso recorre todo el arreglo `recurrentes` (O(n)) cuando encuentra coincidencias repetidas, aunque se evita en la mayoria de iteraciones porque solo se evalua cuando los dos clientes coinciden. Aun asi, agrava el tiempo real dentro de un algoritmo ya cuadratico O(n²).

### Conclusion para la gerente

El reporte tarda tanto porque compara cada venta con todas las siguientes; cuando las ventas se duplican, el trabajo se multiplica por cuatro. Con 100.000 ventas ya supera el minuto y con un millon tardaria mas de una hora. La solucion es guardar los clientes ya vistos en una lista rapida (como un diccionario o conjunto) para revisarlos una sola vez.

## 9. Tiempo, memoria y cadenas de metodos (MiniReto 7)

Comprobacion con 10.000 ventas generadas (`node src/comparar_ciudad.js`, ciudad `'Bogotá'`):
- `totalCiudadCadena`: `437.869.000` (2,077 ms)
- `totalCiudadUnaPasada`: `437.869.000` (1,39 ms)
- `coinciden: true`

| Version | Recorridos de `ventas` | Arreglos nuevos | Tiempo | Espacio auxiliar |
|---|---:|---:|---:|---:|
| `totalCiudadCadena` (`map -> filter -> map -> reduce`) | 4 | 3 | O(n) | O(n) |
| `totalCiudadUnaPasada` (`for...of`) | 1 | 0 | O(n) | O(1) |

- **Por que `O(4n)` se simplifica a `O(n)`:** en notacion Big O se descartan las constantes multiplicativas porque no cambian el orden de crecimiento cuando `n` crece; cuatro pasadas siguen creciendo de forma lineal.
- **Clasificacion espacial completa:** documentada en la seccion 1 de `RENDIMIENTO.md` (incluyendo `totalPorCiudad` O(c) peor caso O(n), `topProductosPorValor` O(p) peor caso O(n), y las funciones nuevas de los MiniRetos 9, 10 y 11).
- **Decision:** se conserva `totalCiudadUnaPasada` en el motor porque mantiene legibilidad con un solo ciclo simple y ahorra los tres arreglos temporales (espacio O(1) frente a O(n)).

## 10. Informe de rendimiento v0.2 y observacion de compañero (MiniReto 8)

Se creo y actualizo `RENDIMIENTO.md` con tabla completa, justificaciones, proyeccion a 1.000.000 de ventas, riesgos ordenados y plan de optimizacion para `clientesRecurrentes`.

### Observacion real de un compañero

**PENDIENTE: requiere observacion real de un companero.** No se registra una observacion inventada.

## 11. Clientes recurrentes en tiempo lineal (MiniReto 9)

### Las seis fases del metodo de resolucion

1. **Entender:** entrada `ventas` (objetos con `cliente`); salida arreglo sin duplicados con los clientes que aparecen mas de una vez. Restricciones: no mutar `ventas`, soportar `[]`, cada transaccion cuenta como compra.
2. **Ejemplos:** `[] -> []`; `[A] -> []`; `[A, B, A] -> [A]`; `[A, B, A, B] -> [A, B]`.
3. **Fuerza bruta:** `clientesRecurrentes` con dos ciclos (`j = i + 1`) e `includes`, tiempo O(n²), espacio O(u).
4. **Optimizar:** usar `Set` (clientes vistos y recurrentes) o `Map` (conteo de compras por cliente) para hacer busquedas en tiempo O(1) esperado y bajar el algoritmo a O(n).
5. **Implementar:** `clientesRecurrentesSet`, `comprasPorCliente` y `clientesRecurrentesMap` en `src/analitica.js`.
6. **Probar:** `node src/comparar_recurrentes.js` verifica resultados ordenados en Dia 1 (`[ 'C01', 'C02', 'C03' ]`) y en 5.000 ventas generadas (`1.331` clientes recurrentes, `OK`).

### Mediciones reales (`node src/comparar_recurrentes.js`, mediana de 5 ejecuciones)

| Ventas | Original O(n²) | Set O(n) esperado | Map O(n) esperado |
|---:|---:|---:|---:|
| 1.000 | 2,937 ms | 0,055 ms | 0,099 ms |
| 10.000 | 470,416 ms | 0,482 ms | 0,310 ms |
| 100.000 | Omitido (proyeccion ~56.639 ms) | 9,320 ms | 5,394 ms |

Ambas soluciones procesan 100.000 ventas muy por debajo de 1 segundo.

### Intercambio tiempo / memoria

La original ahorra memoria intermedia (solo guarda el arreglo de salida O(u)) pero paga tiempo cuadratico O(n²). `Set` y `Map` consumen memoria adicional O(u) (peor caso O(n)) para guardar vistos o conteos, a cambio de reducir el tiempo de segundos/minutos a pocos milisegundos (O(n) esperado).

## 12. Combos de regalo y frecuencias (MiniReto 10)

### Pruebas reales (`node src/pruebas.js`)

- `87.000`: `Origen Huila 500 g` + `Origen Sierra 500 g` (bruta y optimizada coinciden).
- `61.000`: `Origen Nariño 250 g` + `Taza de cerámica` (bruta y optimizada coinciden).
- `50.000`: `null` (sin combinacion posible; bruta y optimizada coinciden).
- `productoEstrellaPorCiudad(ventas)`: `{ 'Medellín': 'Origen Huila 500 g', 'Bogotá': 'Origen Nariño 250 g', Cali: 'Prensa francesa', Pereira: 'Origen Huila 500 g' }`.
- **Regla de desempate:** se usa comparacion estricta (`apariciones > maxApariciones`), por lo que en caso de empate se conserva el primer producto que alcanzo esa frecuencia maxima en el orden del historial.
- `primerClienteUnico(ventas)`: `'C04'` (Dia 1); con `[]`: `null`.

### Traza de `comboRegalo(catalogo, 87000)`

| Producto | Precio | Complemento (`87000 - precio`) | Esta en `vistos`? | Accion |
|---|---:|---:|---|---|
| Origen Nariño 250 g | 26.000 | 61.000 | No | Guarda `26000 -> Origen Nariño 250 g` |
| Origen Huila 500 g | 42.000 | 45.000 | No | Guarda `42000 -> Origen Huila 500 g` |
| Origen Sierra 500 g | 45.000 | 42.000 | Si (`Origen Huila 500 g`) | Retorna `[Origen Huila 500 g, Origen Sierra 500 g]` |

### Complejidades

- `comboRegaloBruta`: O(n²) por probar todos los pares.
- `comboRegalo`: O(n) esperado porque recorre el catalogo una sola vez usando `Map`.
- `productoEstrellaPorCiudad`: O(n) esperado porque cuenta en un `Map` por ciudad en una pasada y luego revisa cada producto registrado una sola vez.
- `primerClienteUnico`: O(n) esperado porque hace dos recorridos lineales y consultas O(1) esperado en el `Map`.

## 13. La mejor racha y el presupuesto exacto (MiniReto 11)

### Primeras tres posiciones de la ventana en septiembre (`k = 7`)

`ventasDiarias = [320, 410, 280, 390, 510, 620, 700, 300, 290, ...]`

1. **Posicion 1 (dias 1 al 7):** `[320, 410, 280, 390, 510, 620, 700]` -> total = **3.230**.
2. **Posicion 2 (dias 2 al 8):** sale `320`, entra `300` -> `3.230 + 300 - 320` = **3.210**.
3. **Posicion 3 (dias 3 al 9):** sale `410`, entra `290` -> `3.210 + 290 - 410` = **3.090**.

### Pruebas reales (`node src/pruebas.js`)

- **Mejor semana de septiembre:** dia de inicio `24` (dias 24 al 30: `440 + 500 + 590 + 650 + 720 + 400 + 370`), total **3.670** (miles de pesos). Bruta y ventana coinciden.
- **Caso borde `k > dias.length` (`k = 40`):** `null`.
- **100.000 dias al azar (`k = 7`):** coinciden `true` (`{ diaInicio: 55788, total: 6975 }`); `mejorSemanaBruta` tardo `1,61 ms` y `mejorSemana` tardo `0,692 ms`.
- **`parMasCercano` (precios ordenados `[18000, 26000, 35000, 42000, 45000, 79000, 95000, 120000]`):**
  - Presupuesto `100.000`: `[18000, 79000]` (suma `97.000`).
  - Presupuesto `140.000`: `[45000, 95000]` (suma `140.000`).
  - Presupuesto `40.000`: `null` (el par minimo suma `44.000`).
  - Arreglo vacio: `null`.

### Traza de dos punteros para presupuesto `100.000`

| Paso | `izquierda` (precio) | `derecha` (precio) | Suma | Decision |
|---:|---|---|---:|---|
| 1 | 0 (18.000) | 7 (120.000) | 138.000 | > 100.000 -> mueve `derecha--` para bajar la suma |
| 2 | 0 (18.000) | 6 (95.000) | 113.000 | > 100.000 -> mueve `derecha--` para bajar la suma |
| 3 | 0 (18.000) | 5 (79.000) | 97.000 | <= 100.000 -> guarda mejor par `[18000, 79000]`, mueve `izquierda++` |
| 4 | 1 (26.000) | 5 (79.000) | 105.000 | > 100.000 -> mueve `derecha--` |
| 5 | 1 (26.000) | 4 (45.000) | 71.000 | <= 100.000 -> no supera 97.000, mueve `izquierda++` |
| 6 | 2 (35.000) | 4 (45.000) | 80.000 | <= 100.000 -> no supera 97.000, mueve `izquierda++` |
| 7 | 3 (42.000) | 4 (45.000) | 87.000 | <= 100.000 -> no supera 97.000, mueve `izquierda++` |
| Fin | 4 | 4 | - | `izquierda === derecha`; retorna `[18000, 79000]` |

### Complejidades

- `mejorSemana`: O(n) porque suma la primera ventana y luego mueve el borde derecho e izquierdo una sola vez por cada dia restante (no repite sumas).
- `parMasCercano`: O(n log n) porque ordena una copia de los precios con `sort` antes del recorrido de dos punteros (que por si solo es O(n)).

## 14. Cierre de la semana: resumen de los 12 MiniRetos (MiniReto 12)

| MiniReto | Que se construyo | Estrategia de resolucion / optimizacion |
|---:|---|---|
| 1 | `src/datos.js`, `src/explorar.js`, diccionario y casos borde | Modelado sin alterar datos sucios |
| 2 | 6 indicadores con `for...of` y `src/pruebas.js` | Patrones contador, acumulador, maximo y casos borde |
| 3 | Metodos `M`, agrupaciones, ranking y `src/verificar.js` | `map`, `filter`, `reduce`, diccionarios y copia antes de `sort` |
| 4 | Reporte v0.1, `ventasDelDia`, `README.md` y depuracion | Depuracion sistematica y formato `es-CO` |
| 5 | `src/generador.js`, instrumentadas y `src/medir.js` | Medicion empirica de operaciones y notacion Big O |
| 6 | `clientesRecurrentes` y `src/medir_recurrentes.js` | Diagnostico de ciclos anidados O(n²) y proyecciones |
| 7 | `totalCiudadCadena` vs `totalCiudadUnaPasada` | Simplificacion `O(4n) = O(n)` y ahorro espacial a O(1) |
| 8 | `RENDIMIENTO.md` v0.2 | Priorizacion de riesgos y plan de optimizacion |
| 9 | `clientesRecurrentesSet`, `comprasPorCliente`, `clientesRecurrentesMap` | Intercambio tiempo/memoria: O(n²) -> O(n) con `Set`/`Map` |
| 10 | `src/catalogo.js`, combos, producto estrella y cliente unico | Busqueda de complemento y frecuencias con `Map` en O(n) |
| 11 | `src/septiembre.js`, `mejorSemana` y `parMasCercano` | Ventana deslizante O(n) y dos punteros O(n log n) |
| 12 | Reporte v1.0 con `process.argv`, `comparar_reportes.js`, docs finales | Integracion O(n): reporte con 100.000 ventas en 155,619 ms |

### Revision y limpieza final

Con apoyo de herramientas de IA y verificacion mediante ejecucion real en Node.js se simplifico la medicion de tiempo a `performance.now()` (en reemplazo de `process.hrtime.bigint()`), se elimino el spread redundante en `Object.entries(totales)`, se reemplazo `|| 0` por `if (conteoProductos.has(...))` en `productoEstrellaPorCiudad`, se separo `indiceInicio` en `mejorSemana`, se corrigio la doble llamada a `clientesOrdenados` en `comparar_recurrentes.js` y se ajusto el singular/plural (`1 unidad` / `unidades`) en `reporte.js`. Los datos originales (`datos.js`, `catalogo.js`, `septiembre.js`) no fueron modificados.




