const catalogo = require('./catalogo.js');

const ciudades = ['Medellín', 'Bogotá', 'Cali', 'Pereira'];

function generarVentas(n) {
    if (!Number.isInteger(n) || n < 0) {
        throw new RangeError('n debe ser un entero mayor o igual a cero');
    }

    const totalClientes = Math.max(1, Math.floor(n / 3));
    const ventasGeneradas = [];

    for (let i = 0; i < n; i++) {
        const indiceProducto = Math.floor(Math.random() * catalogo.length);
        const item = catalogo[indiceProducto];
        const ciudad = ciudades[Math.floor(Math.random() * ciudades.length)];
        const numeroCliente = Math.floor(Math.random() * totalClientes) + 1;
        const cliente = `C${String(numeroCliente).padStart(2, '0')}`;
        const dia = String(Math.floor(Math.random() * 30) + 1).padStart(2, '0');
        const cantidad = Math.floor(Math.random() * 5) + 1;

        ventasGeneradas.push({
            id: i + 1,
            fecha: `2026-09-${dia}`,
            cliente,
            producto: item.producto,
            ciudad,
            cantidad,
            precio: item.precio
        });
    }

    return ventasGeneradas;
}

module.exports = generarVentas;
