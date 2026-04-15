/* 
5. Clases de forma, círculo y triángulo con cálculo de área

Escriba un programa JavaScript que cree una clase llamada 'Forma' 
con un método para calcular el área. Cree dos subclases, 'Círculo' y 'Triángulo',
 que hereden de la clase 'Forma' y anulen el método de cálculo de área. 
 Crea una instancia de la clase 'Círculo' y calcula su área. 
 De manera similar, haga lo mismo con la clase 'Triángulo'.
*/

class Forma{
    calcularArea(){
        console.log("No definida");
    }
}

class Circulo extends Forma{
    constructor(radio){
        super();
        this.radio = radio;
    }

    calcularArea(){
        return `el area del circulo es: ${3.141516 * (this.radio)*(this.radio) }`;
    }
}

class Triangulo extends Forma {
    base;
    altura;
    constructor(base,altura){
        super();
        this.altura=altura;
        this.base=base;
    }
    calcularArea(){
        return `el area del triangulo es: ${(this.altura*this.base)/2}`
    }
}
let areaCirculo = new Circulo(8);
console.log(areaCirculo.calcularArea());
let areaTriangulo = new Triangulo(12,8)
console.log(areaTriangulo.calcularArea());


