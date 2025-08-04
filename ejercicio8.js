class Proveedor {
    constructor(nombre, email, telefono) {
    this.nombre = nombre;
    this.email = email;
    this.telefono = telefono;
    }
}


class Articulo {
    constructor(nombre, precio, proveedor) {
    this.nombre = nombre;
    this.precio = precio;
    this.proveedor = proveedor;
}


    telefono() {
    return {
        nombre: this.proveedor.nombre,
        telefono: this.proveedor.telefono
    };
    }
}


let proveedor1 = new Proveedor("Distribuidora Norte", "contacto@norte.com", "3811234567");

let articulo1 = new Articulo("Laptop Lenovo", 350000, proveedor1);

console.log("Artículo:", articulo1.nombre);
console.log("Precio: $" + articulo1.precio);
console.log("Proveedor:", articulo1.proveedor.nombre);
console.log("Teléfono del proveedor:", articulo1.telefono().telefono);
