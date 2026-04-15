
/* 
7. Clases de libros y libros electrónicos con precio

Escriba un programa JavaScript que cree una clase `Book` con propiedades para título,
 autor y año de publicación. Incluya un método para mostrar los detalles del libro.
  Cree una subclase llamada 'Libro electrónico' que herede de la clase 'Libro' 
  e incluya una propiedad adicional para el precio del libro. 
  Anule el método de visualización para incluir el precio del libro.
 Cree una instancia de la clase 'Ebook' y muestre sus detalles.
*/


class Libro{
    nombre;
    autor;
    añosPublicacion;
    constructor(nombre,autor,añosPublicacion){
        this.nombre=nombre;
        this.autor=autor;
        this.añosPublicacion=añosPublicacion;
    }
    detallesLibro(){
        return `el libro ${this.nombre}, del autor ${this.autor}, del año ${this.año}`
    }
}
class LibroElectronico extends Libro{
    precio;
    constructor(nombre,autor,añosPublicacion,precio){
        super(nombre,autor,añosPublicacion);
        this.precio=precio;
    }
    detallesLibro() {
        return `el libro " ${this.nombre} ", del autor ${this.autor}, del año ${this.añosPublicacion}. Su valor es de $ ${this.precio}`
    }   

}
let nuevoLibro= new LibroElectronico("Cien años de soledad", "GABO",1967,200000)
console.log(nuevoLibro.detallesLibro());
