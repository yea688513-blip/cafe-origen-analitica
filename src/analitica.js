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

module.exports = { valorVenta, totalVendido, unidadesVendidas, ventaMayor, ticketPromedio, ventasPorCiudad };
