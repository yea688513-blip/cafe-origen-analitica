# Café Origen Analítica (v0.1)

Motor de análisis de ventas y generación de reportes ejecutivos en consola para Café Origen. Está desarrollado en JavaScript con Node.js y no requiere dependencias externas.

## Tutorial para abrir el reporte

La gerente no necesita abrir ni modificar el código. En Windows:

1. Asegúrate de que Node.js esté instalado en el equipo. Si no está instalado, descárgalo desde [nodejs.org](https://nodejs.org/) e instálalo.
2. Abre la carpeta del proyecto `cafe-origen-analitica` en el Explorador de archivos.
3. Haz doble clic en **Abrir reporte.bat**.
4. Espera a que aparezca el informe en la ventana. Incluye resumen general, ventas por ciudad, unidades por producto y top 3 de productos por valor.
5. Presiona una tecla cuando termine para cerrar la ventana.

El archivo `.bat` ejecuta `src/reporte.js` y mantiene abierta la ventana para que se pueda leer el resultado.

## Ejecución desde una terminal

Si se prefiere usar una terminal, abre una en la carpeta raíz del proyecto y ejecuta:

```bash
node src/reporte.js
```

Para revisar las funciones de análisis:

```bash
node src/verificar.js
```

Para comparar las tres versiones de clientes recurrentes, verificar los resultados con datos originales y generados, y medir su tiempo:

```bash
node src/comparar_recurrentes.js
```

## Archivos principales

- `src/datos.js`: registros de ventas usados por el análisis.
- `src/analitica.js`: funciones para calcular indicadores y agrupar resultados.
- `src/reporte.js`: presenta el informe en consola.
- `Abrir reporte.bat`: acceso de doble clic para ejecutar el informe en Windows.
