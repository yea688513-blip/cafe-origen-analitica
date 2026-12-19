const ventasDiarias = [
    320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
    480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
    710, 380, 360, 440, 500, 590, 650, 720, 400, 370
];

function valorVenta(venta) {
    return venta.precio * venta.cantidad;
}

function normalizarCiudad(ciudad) {
    const limpia = ciudad.trim().toLowerCase();
    if (limpia.length === 0) return '';
    return limpia[0].toUpperCase() + limpia.slice(1);
}

function totalVendido(ventas) {
    let total = 0;
    for (const venta of ventas) {
        total += valorVenta(venta);
    }
    return total;
}

function unidadesVendidas(ventas) {
    let cantidadT = 0;
    for (const venta of ventas) {
        cantidadT += venta.cantidad;
    }
    return cantidadT;
}

function ventaMayor(ventas) {
    if (ventas.length === 0) return null;
    let mayor = ventas[0];
    let valorMayor = valorVenta(ventas[0]);

    for (const venta of ventas) {
        const actual = valorVenta(venta);
        if (actual > valorMayor) {
            mayor = venta;
            valorMayor = actual;
        }
    }
    return mayor;
}

function ticketPromedio(ventas) {
    let totalValidas = 0;
    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            totalValidas++;
        }
    }
    if (totalValidas === 0) return 0;

    return totalVendido(ventas) / totalValidas;
}

function ventasPorCiudad(ventas, ciudad) {
    const ciudadN = ciudad.trim().toLowerCase();
    let totalC = 0;

    for (const venta of ventas) {
        if (venta.ciudad.trim().toLowerCase() === ciudadN) {
            totalC += valorVenta(venta);
        }
    }
    return totalC;
}

function totalVendidoM(ventas) {
    return ventas.reduce((acumulado, venta) => acumulado + valorVenta(venta), 0);
}

function unidadesVendidasM(ventas) {
    return ventas.reduce((acumulado, venta) => acumulado + venta.cantidad, 0);
}

function ventasPorCiudadM(ventas, ciudad) {
    const ciudadM = ciudad.trim().toLowerCase();
    const ventasFiltradas = ventas.filter(venta => venta.ciudad.trim().toLowerCase() === ciudadM);
    return ventasFiltradas.reduce((totalM, venta) => totalM + valorVenta(venta), 0);
}

function totalPorCiudad(ventas) {
    const totalPC = {};
    for (const venta of ventas) {
        const ciudad = normalizarCiudad(venta.ciudad);
        if (totalPC[ciudad] === undefined) {
            totalPC[ciudad] = 0;
        }
        totalPC[ciudad] += valorVenta(venta);
    }
    return totalPC;
}

function unidadesPorProducto(ventas) {
    const unidadesPC = {};
    for (const venta of ventas) {
        const producto = venta.producto;
        if (unidadesPC[producto] === undefined) {
            unidadesPC[producto] = 0;
        }
        unidadesPC[producto] += venta.cantidad;
    }
    return unidadesPC;
}

function topProductosPorValor(ventas, k) {
    const totales = {};
    for (const venta of ventas) {
        const producto = venta.producto;
        if (totales[producto] === undefined) {
            totales[producto] = 0;
        }
        totales[producto] += valorVenta(venta);
    }
    const entradas = Object.entries(totales);
    entradas.sort((a, b) => b[1] - a[1]);
    return entradas.slice(0, k);
}

function ventasDelDia(ventas, fecha) {
    const delDia = [];
    for (const venta of ventas) {
        if (venta.fecha === fecha) {
            delDia.push(venta);
        }
    }
    return delDia;
}

function totalVendidoInstrumentado(ventas, contador) {
    let total = 0;
    for (const venta of ventas) {
        contador.elementos = contador.elementos + 1;
        total = total + (venta.precio * venta.cantidad);
    }
    return total;
}

function ventaMayorInstrumentada(ventas, contador) {
    if (ventas.length === 0) {
        return null;
    }

    let mayor = ventas[0];
    let valorMayor = ventas[0].precio * ventas[0].cantidad;

    for (const venta of ventas) {
        contador.elementos = contador.elementos + 1;
        const valorActual = venta.precio * venta.cantidad;
        contador.comparaciones = contador.comparaciones + 1;

        if (valorActual > valorMayor) {
            mayor = venta;
            valorMayor = valorActual;
        }
    }

    return mayor;
}

function totalPorCiudadInstrumentado(ventas, contador) {
    const totalPC = {};

    for (const venta of ventas) {
        contador.elementos = contador.elementos + 1;
        const ciudad = normalizarCiudad(venta.ciudad);
        contador.comparaciones = contador.comparaciones + 1;

        if (totalPC[ciudad] === undefined) {
            totalPC[ciudad] = 0;
        }

        totalPC[ciudad] = totalPC[ciudad] + (venta.precio * venta.cantidad);
    }

    return totalPC;
}

function primeraVentaInstrumentada(ventas, contador) {
    contador.elementos = contador.elementos + 1;
    if (ventas.length === 0) return null;
    return ventas[0];
}

function clientesRecurrentes(ventas, contador) {
    const recurrentes = [];

    for (let i = 0; i < ventas.length; i++) {
        for (let j = i + 1; j < ventas.length; j++) {
            if (contador) {
                contador.comparaciones = contador.comparaciones + 1;
            }
            if (ventas[i].cliente === ventas[j].cliente && !recurrentes.includes(ventas[i].cliente)) {
                recurrentes.push(ventas[i].cliente);
            }
        }
    }

    return recurrentes;
}

function clientesRecurrentesSet(ventas) {
    const vistos = new Set();
    const recurrentes = new Set();

    for (const venta of ventas) {
        if (vistos.has(venta.cliente)) {
            recurrentes.add(venta.cliente);
        } else {
            vistos.add(venta.cliente);
        }
    }

    return [...recurrentes];
}

function comprasPorCliente(ventas) {
    const conteos = new Map();

    for (const venta of ventas) {
        const cliente = venta.cliente;
        if (conteos.has(cliente)) {
            conteos.set(cliente, conteos.get(cliente) + 1);
        } else {
            conteos.set(cliente, 1);
        }
    }

    return conteos;
}

function clientesRecurrentesMap(ventas) {
    const conteos = comprasPorCliente(ventas);
    const recurrentes = [];

    for (const [cliente, compras] of conteos.entries()) {
        if (compras > 1) {
            recurrentes.push(cliente);
        }
    }

    return recurrentes;
}

function totalCiudadCadena(ventas, ciudad) {
    const ciudadNormalizada = ciudad.trim().toLowerCase();

    return ventas
        .map(venta => ({ ciudad: venta.ciudad.trim().toLowerCase(), valor: valorVenta(venta) }))
        .filter(venta => venta.ciudad === ciudadNormalizada)
        .map(venta => venta.valor)
        .reduce((total, valor) => total + valor, 0);
}

function totalCiudadUnaPasada(ventas, ciudad) {
    const ciudadNormalizada = ciudad.trim().toLowerCase();
    let total = 0;

    for (const venta of ventas) {
        if (venta.ciudad.trim().toLowerCase() === ciudadNormalizada) {
            total += valorVenta(venta);
        }
    }

    return total;
}

function comboRegaloBruta(catalogo, valor) {
    for (let i = 0; i < catalogo.length; i++) {
        for (let j = i + 1; j < catalogo.length; j++) {
            if (catalogo[i].precio + catalogo[j].precio === valor) {
                return [catalogo[i], catalogo[j]];
            }
        }
    }
    return null;
}

function comboRegalo(catalogo, valor) {
    const vistos = new Map();

    for (const item of catalogo) {
        const complemento = valor - item.precio;
        if (vistos.has(complemento)) {
            return [vistos.get(complemento), item];
        }
        if (!vistos.has(item.precio)) {
            vistos.set(item.precio, item);
        }
    }

    return null;
}

function productoEstrellaPorCiudad(ventas) {
    const conteoPorCiudad = new Map();

    for (const venta of ventas) {
        const ciudad = normalizarCiudad(venta.ciudad);
        if (!conteoPorCiudad.has(ciudad)) {
            conteoPorCiudad.set(ciudad, new Map());
        }
        const conteoProductos = conteoPorCiudad.get(ciudad);
        if (conteoProductos.has(venta.producto)) {
            conteoProductos.set(venta.producto, conteoProductos.get(venta.producto) + 1);
        } else {
            conteoProductos.set(venta.producto, 1);
        }
    }

    const resultado = {};
    for (const [ciudad, conteoProductos] of conteoPorCiudad.entries()) {
        let estrella = null;
        let maxApariciones = 0;

        for (const [producto, apariciones] of conteoProductos.entries()) {
            if (apariciones > maxApariciones) {
                estrella = producto;
                maxApariciones = apariciones;
            }
        }

        resultado[ciudad] = estrella;
    }

    return resultado;
}

function primerClienteUnico(ventas) {
    const conteos = comprasPorCliente(ventas);

    for (const venta of ventas) {
        if (conteos.get(venta.cliente) === 1) {
            return venta.cliente;
        }
    }

    return null;
}

function mejorSemanaBruta(dias, k) {
    if (k <= 0 || k > dias.length) {
        return null;
    }

    let mejorTotal = -Infinity;
    let diaInicio = 1;

    for (let i = 0; i <= dias.length - k; i++) {
        let suma = 0;
        for (let j = i; j < i + k; j++) {
            suma += dias[j];
        }
        if (suma > mejorTotal) {
            mejorTotal = suma;
            diaInicio = i + 1;
        }
    }

    return { diaInicio, total: mejorTotal };
}

function mejorSemana(dias, k) {
    if (k <= 0 || k > dias.length) {
        return null;
    }

    let sumaVentana = 0;
    for (let i = 0; i < k; i++) {
        sumaVentana += dias[i];
    }

    let mejorTotal = sumaVentana;
    let diaInicio = 1;

    for (let i = k; i < dias.length; i++) {
        sumaVentana = sumaVentana + dias[i] - dias[i - k];
        if (sumaVentana > mejorTotal) {
            mejorTotal = sumaVentana;
            const indiceInicio = i - k + 1;
            diaInicio = indiceInicio + 1;
        }
    }

    return { diaInicio, total: mejorTotal };
}

function parMasCercano(precios, presupuesto) {
    if (precios.length < 2) {
        return null;
    }

    const ordenados = [...precios].sort((a, b) => a - b);
    let izquierda = 0;
    let derecha = ordenados.length - 1;
    let mejorSuma = -Infinity;
    let mejorPar = null;

    while (izquierda < derecha) {
        const suma = ordenados[izquierda] + ordenados[derecha];
        if (suma <= presupuesto) {
            if (suma > mejorSuma) {
                mejorSuma = suma;
                mejorPar = [ordenados[izquierda], ordenados[derecha]];
            }
            izquierda++;
        } else {
            derecha--;
        }
    }

    return mejorPar;
}

module.exports = {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad,
    totalVendidoM,
    unidadesVendidasM,
    ventasPorCiudadM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    totalVendidoInstrumentado,
    ventaMayorInstrumentada,
    totalPorCiudadInstrumentado,
    primeraVentaInstrumentada,
    clientesRecurrentes,
    clientesRecurrentesSet,
    comprasPorCliente,
    clientesRecurrentesMap,
    totalCiudadCadena,
    totalCiudadUnaPasada,
    comboRegaloBruta,
    comboRegalo,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    mejorSemanaBruta,
    mejorSemana,
    parMasCercano,
    ventasDiarias
};
