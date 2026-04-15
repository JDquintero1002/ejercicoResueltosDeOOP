/* 
11. Clase de cuenta bancaria con transferencias entre cuentas

Escriba un programa JavaScript que cree una clase llamada BankAccount con propiedades para el número de cuenta,
 el nombre del titular de la cuenta y el saldo. Incluya métodos para depositar, retirar y transferir dinero entre cuentas. 
 Cree múltiples instancias de la clase BankAccount y realice operaciones como depositar, retirar y transferir dinero.
*/

class BankAccount{
    constructor(numero,nombre,saldo){
        this.numero = numero;
        this.nombre = nombre;
        this.saldo = saldo;
    }

    depositar(valor){
        this.saldo += valor;
    }

    retirar(valor){
        if(valor > this.saldo){
            console.log("Fondos insuficientes");
            return;
        }
        this.saldo -= valor;
    }

    transferir(cuentaDestino,valor){
        if(valor > this.saldo){
            console.log("No se puede transferir");
            return;
        }
        this.retirar(valor);
        cuentaDestino.depositar(valor);
    }

    mostrar(){
        console.log(`Saldo: ${this.saldo}`);
    }
}

let cuenta1 = new BankAccount(1,"Juan",5000);
let cuenta2 = new BankAccount(2,"Ana",3000);

cuenta1.transferir(cuenta2,2000);

cuenta1.mostrar();
cuenta2.mostrar();