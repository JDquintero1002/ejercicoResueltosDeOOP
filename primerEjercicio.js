/*
1. Clase de persona con detalles

Escriba un programa JavaScript para crear una clase llamada "Persona" 
con propiedades para nombre, edad y país. Incluya un método para mostrar 
los datos de la persona. Cree dos instancias de la clase 'Persona' y muestre sus detalles.*/

class Persona{
    nombre;
    edad;
    pais;

    constructor(nombre, edad, pais){
        this.nombre=nombre;
        this.edad= edad;
        this.pais=pais;
    }
    informacion(){
        console.log(`El nombre es: ${this.nombre}, su edad es : ${this.edad}, su pais es : ${this.pais}`);
        
    }
}

let datosPersona = new Persona("Juan", 25, "Colombia")
let datosPersona2 = new Persona("Ana", 35 , "Colombia")
datosPersona.informacion();
datosPersona2.informacion();