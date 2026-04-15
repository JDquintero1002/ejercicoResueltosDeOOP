/*
8. Clases de animales y perros con sonido

Escriba un programa JavaScript que cree una clase llamada 'Animal' con propiedades para especies y sonido. 
Incluya un método para producir el sonido del animal. Cree una subclase llamada 'Perro'
que herede de la clase 'Animal' y agregue una propiedad adicional para el color.
 Anule el método de hacer sonido para incluir el color del perro. 
 Crea una instancia de la clase 'Perro' y haz que emita su sonido.
*/

class Animal{
    especie;
    sonido;
    constructor(especie,sonido){
        this.especie=especie;
        this.sonido=sonido;
    }
    reproduccionSonido(){
        return `el sonido que hace el ${this.especie} es ${this.sonido}`
    }
    
}

class Perro extends Animal{
    color;
    constructor(especie,sonido,color){
        super(especie,sonido);
        this.color=color;
    }
    reproduccionSonido(){
        return `El sonido que hace el ${this.especie} es ${this.sonido} y su color es ${this.color}`
    }
    
}

let perrito= new Perro("Perro", "wau wau wau","cafe");
console.log(perrito.reproduccionSonido());


