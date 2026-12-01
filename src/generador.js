const ventas = require("./datos.js");

/*
function generarVentaa(n){
     const listaProductos = [...new Map(ventas.map(venta => [venta.producto, venta.precio]))];
return listaProductos;
}*/


function generarVenta(n) {
let auxiliar = [];


const ventasGeneradas = [];
let i = 0;
while (i < 3) {
  auxiliar = ventas[Math.floor(Math.random() * ventas.length)];
  console.log(auxiliar);
  const comprobar = ventasGeneradas.some(ventaGenerada => ventaGenerada.cliente === auxiliar.cliente);
    console.log(comprobar);
    if(comprobar===false){
      ventasGeneradas[i]=auxiliar;
       i++;
    }else if(i ===0){
      ventasGeneradas[i]=auxiliar;
       i++;
    }
  }
console.table(ventasGeneradas);
const ventasF = [];
for(let k = 0; k<n; k++){
ventasF[k] = ventasGeneradas[Math.floor(Math.random() * ventasGeneradas.length)];
ventasF[k].fecha = new Date(2026, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1);
ventasF[k].cantidad = Math.floor(Math.random() * 5) + 1;
}
console.table(ventasF);

}

generarVenta(10);