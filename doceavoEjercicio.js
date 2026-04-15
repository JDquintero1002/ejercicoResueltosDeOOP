/* 
12. Clase Universitaria con Dirección de Departamento

Escriba un programa JavaScript que cree una clase llamada Universidad con propiedades para el nombre y los departamentos de la universidad. 
Incluya métodos para agregar un departamento, eliminar un departamento y mostrar todos los departamentos.
 Crea una instancia de la clase Universidad y agrega y elimina departamentos.
*/

class Universidad{
    constructor(nombre){
        this.nombre = nombre;
        this.departamentos = [];
    }

    agregar(dep){
        this.departamentos.push(dep);
    }

    eliminar(dep){
        this.departamentos = this.departamentos.filter(d => d !== dep);
    }

    mostrar(){
        console.log(this.departamentos);
    }
}

let uni = new Universidad("Nacional");

uni.agregar("Ingenieria");
uni.agregar("Medicina");

uni.mostrar();

uni.eliminar("Medicina");

uni.mostrar();