const ventas = require("./datos.js");


function valorVenta(venta) {
    return venta.precio * venta.cantidad;
}

function totalVendido(ventas) {
    let total = 0;
    for (let venta of ventas) {
        total += valorVenta(venta);
    }
    return total;
}


function unidadesVendidas(ventas) {
    let cantidadT = 0;
    for (let venta of ventas) {
        cantidadT += venta.cantidad;
    }
    return cantidadT;
}

function ventaMayor(ventas) {
    if (ventas.length === 0) return null;
    let ventaMayor = ventas[0];
    let help = valorVenta(ventas[0]);

    for (let venta of ventas) {
        if ((valorVenta(venta) > help)) {
            ventaMayor = venta;
            help = valorVenta(venta);
        }
    }
    return ventaMayor;
}

function ticketPromedio(ventas) {
    let totalV = 0;
    let ticket = 0;
    for (let venta of ventas) {
        if (venta.cantidad > 0) {
            totalV++;
        }
    }
    if (totalV === 0) return 0;

    ticket = totalVendido(ventas) / totalV;
    return ticket;
}
function ventasPorCiudad(ventas, ciudada) {
    let ciudadN = ciudada.trim().toLowerCase();
    let totalC = 0;

    for (let venta of ventas) {
        if (venta.ciudad.trim().toLowerCase() === ciudadN) {
            totalC += valorVenta(venta);
        }
    }
    return totalC;
}

function totalVendidoM(ventas) {
   
    return ventas.reduce((acumulado, venta) => {
        return acumulado + valorVenta(venta);
    }, 0);
}

function unidadesVendidasM(ventas) {
    return ventas.reduce((acumulado, venta) => {
        return acumulado + venta.cantidad;
    }, 0);
};

function ventasPorCiudadM(ventas,ciudad){
    let ciudadM = ciudad.trim().toLowerCase();
    let totalM = 0;

    const ventasFiltradas = ventas.filter(venta=> venta.ciudad.trim().toLowerCase() === ciudadM);
    totalM = ventasFiltradas.reduce((totalM, venta) => totalM + valorVenta(venta),0);
    return totalM;
};

function totalPorCiudad(ventas){
    const listaCiudad=[...new Set(ventas.map(venta => venta.ciudad.trim().toLowerCase()))];
    const totalPC={};

    for (let ciudad of listaCiudad){
        const total = ventasPorCiudad(ventas, ciudad);
        totalPC[ciudad] = total;
    }

return totalPC;
};

function unidadesPorProducto(ventas){
    const listaProductos = [...new Set(ventas.map(venta => venta.producto))];
    const unidadesPC={};
    for (let producto of listaProductos){
        unidadesPC[producto] = 0;

        for (let venta of ventas){
            if (producto === venta.producto){
                unidadesPC[producto] += venta.cantidad;
            }
        }
    }
return unidadesPC;
};

function topProductosPorValor(ventas,k){
    const listaProductos = [...new Set(ventas.map(venta => venta.producto))];
    const totales = {};
    for (let producto of listaProductos){
        totales[producto] = 0;
    };
    for (let venta of ventas){
        totales[venta.producto] += valorVenta(venta)
    };
    const top = Object.entries(totales);
    top.sort((a,b) => b[1] - a[1]);
    return (top.slice(0,k));
};

function ventasDelDia(ventas, fecha){
    const Sell = [];
    let i = 0;
  

    for (let venta of ventas){
        if (venta.fecha === fecha){
           Sell[i] = venta;
           i++;
        }
    }
    if (Sell.length === 0 ){
        return "Este Dia no hubo ventas";
    }else{return Sell;}   
    }

function totalVendidoInstrumentado(ventas, contador) {
    let total = 0;

    for (let venta of ventas) {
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

    for (let venta of ventas) {
        contador.elementos = contador.elementos + 1;

        let valorActual = venta.precio * venta.cantidad;
        contador.comparaciones = contador.comparaciones + 1;

        if (valorActual > valorMayor) {
            mayor = venta;
            valorMayor = valorActual;
        }
    }

    return mayor;
}

function totalPorCiudadInstrumentado(ventas, contador) {
    let totalPC = {};

    for (let venta of ventas) {
        contador.elementos = contador.elementos + 1;

        let ciudad = venta.ciudad.trim().toLowerCase();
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
    return ventas[0];
}

function clientesRecurrentes(ventas, contador) {
    const recurrentes = [];

    for (let i = 0; i < ventas.length; i++) {
        let esRecurrente = false;

        for (let j = 0; j < ventas.length; j++) {
            if (i !== j) {
                if (contador) {
                    contador.comparaciones = contador.comparaciones + 1;
                }

                if (ventas[i].cliente === ventas[j].cliente) {
                    esRecurrente = true;
                }
            }
        }

        if (esRecurrente && !recurrentes.includes(ventas[i].cliente)) {
            recurrentes.push(ventas[i].cliente);
        }
    }

    return recurrentes;
}

function clientesRecurrentesSet(ventas) {
    const vistos = new Set();
    const recurrentes = new Set();

    ventas.forEach(venta => {
        if (vistos.has(venta.cliente)) {
            recurrentes.add(venta.cliente);
        } else {
            vistos.add(venta.cliente);
        }
    });

    if (recurrentes.size === 0) return [];

    // Devuelve los repetidos en orden de primera aparición, como la versión original.
    return [...new Set(ventas.map(venta => venta.cliente))]
        .filter(cliente => recurrentes.has(cliente));
}

function totalCiudadCadena(ventas, ciudad) {
    const ciudadNormalizada = ciudad.trim().toLowerCase();
    let total = 0;
    for (let venta of ventas) {
        if (venta.ciudad.trim().toLowerCase() === ciudadNormalizada) {
            total += valorVenta(venta);
        }
    }
    return total;
}

function totalCiudadCadenaMetodos(ventas, ciudad) {
    const ciudadNormalizada = ciudad.trim().toLowerCase();

    return ventas
        .map(venta => ({ ciudad: venta.ciudad.trim().toLowerCase(), valor: valorVenta(venta) }))
        .filter(venta => venta.ciudad === ciudadNormalizada)
        .map(venta => venta.valor)
        .reduce((total, valor) => total + valor, 0);
}

function comprasPorCliente(ventas) {
    const conteos = ventas.reduce((conteos, venta) => {
        const cliente = venta.cliente;
        if (conteos.has(cliente)) {
            conteos.set(cliente, conteos.get(cliente) + 1);
        } else {
            conteos.set(cliente, 1);
        }
        return conteos;
    }, new Map());

    return conteos;
}

function clientesRecurrentesMap(ventas) {
    const conteos = comprasPorCliente(ventas);

    return [...conteos.entries()]
        .filter(([, compras]) => compras > 1)
        .map(([cliente]) => cliente);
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
    totalVendidoInstrumentado,
    ventaMayorInstrumentada,
    totalPorCiudadInstrumentado,
    primeraVentaInstrumentada,
    clientesRecurrentes,
    clientesRecurrentesSet,
    comprasPorCliente,
    clientesRecurrentesMap,
    totalCiudadCadena,
    totalCiudadCadenaMetodos
};

