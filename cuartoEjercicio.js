/* 
4. Clase de cuenta bancaria con depósito y retiro

Escriba un programa JavaScript que cree una clase llamada "BankAccount"
 con propiedades para el número de cuenta y el saldo. 
 Incluya métodos para depositar y retirar dinero de la cuenta.
  Cree algunas instancias de la clase "BankAccount", 
  deposite algo de dinero y retire una parte del mismo.
*/
class BankAccount{
    numeroCuenta;
    saldo;

    constructor(numeroCuenta,saldo){
        this.numeroCuenta=numeroCuenta;
        this.saldo=saldo;
    }

    depositar(depositoNuevo){
        this.saldo= this.saldo + depositoNuevo;
    }

    retirar(retiro){
        this.saldo= this.saldo - retiro
    }
    
    mostrarSlado(){
         console.log(`su saldo actual es ${this.saldo}`);
         
        
    }
}
let newBankAccount= new BankAccount(3014436502, 5000000)
newBankAccount.depositar(100000);
newBankAccount.mostrarSlado();
newBankAccount.retirar(2500000);
newBankAccount.mostrarSlado();
