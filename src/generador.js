const catalogo = require('./catalogo.js');

const ciudades = ['Medellín', 'Bogotá', 'Cali', 'Pereira'];

function codigoCliente(numero) {
    if (numero < 10) {
        return `C0${numero}`;
    }
    return `C${numero}`;
}

function numeroConDosDigitos(numero) {
    if (numero < 10) {
        return `0${numero}`;
    }
    return `${numero}`;
}

function fechaAleatoria() {
    const dia = numeroConDosDigitos(Math.floor(Math.random() * 30) + 1);
    return `2026-09-${dia}`;
}

function crearVenta(indice, totalClientes) {
    const item = catalogo[Math.floor(Math.random() * catalogo.length)];
    const ciudad = ciudades[Math.floor(Math.random() * ciudades.length)];
    const cliente = codigoCliente(Math.floor(Math.random() * totalClientes) + 1);
    const cantidad = Math.floor(Math.random() * 5) + 1;
    return {
        id: indice + 1,
        fecha: fechaAleatoria(),
        cliente,
        producto: item.producto,
        ciudad,
        cantidad,
        precio: item.precio
    };
}

function generarVentas(n) {
    if (n % 1 !== 0 || n < 0) {
        throw new RangeError('n debe ser un entero mayor o igual a cero');
    }
    let totalClientes = Math.floor(n / 3);
    if (totalClientes < 1) totalClientes = 1;
    const ventas = [];
    for (let i = 0; i < n; i++) ventas.push(crearVenta(i, totalClientes));
    return ventas;
}

module.exports = generarVentas;
