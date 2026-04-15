





class Producto{
    constructor(id,nombre,precio){
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
    }

    calcularTotal(cantidad){
        return this.precio * cantidad;
    }
}

class PersonalCareProduct extends Producto{
    constructor(id,nombre,precio,garantia){
        super(id,nombre,precio);
        this.garantia = garantia;
    }

    calcularTotal(cantidad){
        return (this.precio * cantidad) + this.garantia;
    }
}

let producto = new PersonalCareProduct(1,"Shampoo",20000,5000);

console.log(producto.calcularTotal(2));