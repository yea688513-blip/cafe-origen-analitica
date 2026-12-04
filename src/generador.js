const ventas = require("./datos.js");

/*
function generarVentaa(n){
     const listaProductos = [...new Map(ventas.map(venta => [venta.producto, venta.precio]))];
return listaProductos;
}*/


function generarVentas(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new RangeError("n debe ser un entero mayor o igual a cero");
  }

  return Array.from({ length: n }, (_, indice) => ({
    ...ventas[indice % ventas.length]
  }));
}

module.exports = generarVentas;
