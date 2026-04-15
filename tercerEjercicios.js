/* 
3. Clases de vehículos y automóviles con herencia

Escriba un programa JavaScript que cree una clase llamada 'Vehículo' 
con propiedades para marca, modelo y año. Incluya un método para mostrar 
los detalles del vehículo. Cree una subclase llamada 'Automóvil' 
que herede de la clase 'Vehículo' e incluya una propiedad adicional 
para el número de puertas. Anule el método de visualización para incluir el número de puertas.
*/

class Verhiculo{
    marca;
    modelo;
    año;

    constructor(marca,modelo,año) {
        this.marca=marca;
        this.modelo=modelo;
        this.año=año;
    }

    detallesVehiculo(){
        return `Este vehiculo de la marca: ${this.marca}, modelo: ${this.modelo} del año: ${this.año}`
    }
}

class Automovil extends Verhiculo {
    numeroPuertas;
    constructor(marca,modelo,año,numeroPuertas){
        super(marca, modelo, año);
        this.numeroPuertas=numeroPuertas;
    }
    detallesVehiculo(){
        return `${super.detallesVehiculo()} y tiene ${this.numeroPuertas} puertas`
    }
}
let nuevoTraspote= new Automovil("Toyota", "corolla", 2026, 4);
console.log(nuevoTraspote.detallesVehiculo());
