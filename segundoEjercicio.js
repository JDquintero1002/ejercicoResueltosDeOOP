/*
2. Clase de rectángulo con área y perímetro

Escriba un programa JavaScript para crear una clase llamada 'Rectángulo' 
con propiedades de ancho y alto. Incluya dos métodos para calcular el área 
y el perímetro del rectángulo. Crea una instancia de la clase 'Rectángulo' 
y calcula su área y perímetro. */

class Rectangulo{
    ancho;
    alto;

    constructor(ancho,alto){
        this.ancho = ancho;
        this.alto = alto;
    }
    calculosSolicitados(){
        console.log(`el area del rectangulo es: ${(this.ancho*this.alto)} y el perimetro del rectangulo es : ${2*(this.ancho+this.alto)} `);
        
    }

}
 let medidasRectangulo = new Rectangulo(7,3)
 medidasRectangulo.calculosSolicitados();