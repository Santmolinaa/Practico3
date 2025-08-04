// Precio base del producto
let precioProducto = 300;

// Porcentaje de IVA
let iva = 21;

// Cálculo del IVA
let montoIva = (precioProducto * iva) / 100;

// Precio total a pagar
let precioTotal = precioProducto + montoIva;

// Mostrar resultado
console.log("Precio del producto: $" + precioProducto);
console.log("IVA (21%): $" + montoIva.toFixed(2));
console.log("Total a pagar: $" + precioTotal.toFixed(2));

