/* 

Escriba un programa JavaScript que cree una clase llamada 'Empleado' 
con propiedades para nombre y salario. Incluir un método para calcular el salario anual. 
Cree una subclase llamada 'Administrador' que herede de la clase 'Empleado'
y agregue una propiedad adicional para el departamento.
 Anular el método de cálculo del salario anual para incluir bonificaciones para los directivos.
  Crea dos instancias de la clase 'Gerente' y calcula su salario anual.
*/



class Empleado{
    nombre;
    salario;
    constructor(nombre,salario){
        this.nombre=nombre;
        this.salario=salario;
    }

    salarioAnual(){
        return `el salario anual del empleado ${this.nombre} es de : ${this.salario*12} `
    }
}
class Administrador extends Empleado{
    departamento;
    constructor(nombre,salario,departamento){
        super(nombre,salario)
        this.departamento=departamento;
    }
    salarioAnual(){
        let bono= (this.salario *0.2);
        let salarioTotal= (this.salario * 12) + bono; 
        
        return `el administrado ${this.nombre}, del departamento de ${this.departamento}, tiene un bono de $ ${bono} y un salario anual de $ ${salarioTotal}`
    }
}
let empleado1= new Administrador("Jose", 5000, "Maeketing");
console.log(empleado1.salarioAnual());

let empleado2= new Administrador("kevin", 8000, "Developers")
console.log(empleado2.salarioAnual());
