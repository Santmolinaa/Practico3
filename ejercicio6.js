class Ficha {
    constructor(nombre) {
    this.nombre = nombre;
    this.sesiones = [];
    this.numsesiones = 0;
    }


    anotar(kilometros) {
    this.sesiones.push(kilometros);
    this.numsesiones++;
}


media() {
    if (this.numsesiones === 0) {
        return 0;
    }
    let total = this.sesiones.reduce((acum, km) => acum + km, 0);
    return total / this.numsesiones;
    }
}

let ficha1 = new Ficha("Santiago");

ficha1.anotar(5);
ficha1.anotar(7);
ficha1.anotar(6);

console.log("Nombre:", ficha1.nombre);
console.log("Número de sesiones:", ficha1.numsesiones);
console.log("Kilómetros por sesión:", ficha1.sesiones);
console.log("Promedio de kilómetros:", ficha1.media().toFixed(2));
