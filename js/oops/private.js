//**Access modifiers control where class properties and methods can be accessed.

// In JavaScript, there are 3 commonly discussed access levels:
// 1. Public
// 2. Private
// 3. Protected — JavaScript does not have a native protected keyword. */

//They can only be accessed inside the same class

// class BankAccount {
//     #balance = 0; // Private property

//     constructor(accountHolder) {
//         this.accountHolder = accountHolder;
//     }

//     deposit(amount) {
//         this.#balance += amount;
//     }

//     showBalance() {
//         console.log(`Balance: ${this.#balance}`);
//     }
// }

// const account = new BankAccount("Raju");

// account.deposit(5000);
// account.showBalance();
 //console.log(account.#balance); //You cannot directly access a private property outside the class.



// //**********************Private members are created using the # symbol. */

class User {
    #password = "12345";

    #checkPassword() {
        console.log("Password checking...");
    }

    login() {
        this.#checkPassword();
        console.log("Login successful");
    }
}

 const user = new User();
 console.log(user.login()); //undefined

// user.login();

// console.log(user.#password);


//***pubic */

// class User {
//     password = "12345";

//     checkPassword() {
//         console.log("Password checking...");
//     }

//     login() {
//         this.checkPassword();
//         console.log("Login successful");
//     }
// }

// const user = new User();

// user.login();

// console.log(user.password);