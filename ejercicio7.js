
let clientes = [
    { nombre: "Juan Pérez", email: "juan@example.com", telefono: "123456789" },
    { nombre: "Laura Gómez", email: "laura@example.com", telefono: "987654321" },
    { nombre: "Carlos Díaz", email: "carlos@example.com", telefono: "456123789" }
];

class Factura {
    constructor(idCliente, total) {
    this.idCliente = idCliente;       
    this.total = total;
    this.estado = "pendiente";
}

cobrar() {
    this.estado = "pagada";
}


imprimir() {
    let cliente = clientes[this.idCliente];
    console.log("Factura:");
    console.log("Cliente:", cliente.nombre);
    console.log("Email:", cliente.email);
    console.log("Teléfono:", cliente.telefono);
    console.log("Importe Total: $" + this.total);
    console.log("Estado:", this.estado);
    console.log("------------------------");
    }
}
