// const user1 = {
//     name: "Raju",
//     age: 28
// };

// const user2 = {
//     name: "Rahul",
//     age: 25
// };

// function userDetails() {
//     console.log(`My name is ${this.name}`);
// }

// userDetails(); //undefined error because this is not defined in the global context

//Because userDetails() is called independently, so this does not refer to user1 or user2 (in strict mode, this is undefined).

//Now let's solve this using call(), apply() and bind().


//**********************call()

// The call() method immediately invokes a function and allows us to pass an object as the value of this.

// Syntax:
// functionName.call(object, arg1, arg2);

//example:
// const user1 = {
//     name: "Raju",
//     age: 28
// };

// function userDetails(city, country) {
//     console.log(`Name: ${this.name}`);
//     console.log(`Age: ${this.age}`);
//     console.log(`City: ${city}`);
//     console.log(`Country: ${country}`);
// }

// userDetails.call(user1, "Kolkata", "India");


//*********apply() method
// The apply() method works exactly like call(), but the arguments are passed as an array.

// Syntax:
// functionName.apply(object, [arg1, arg2]); */

//example:
// const user1 = {
//     name: "Raju",
//     age: 28
// };

// function userDetails(city, country) {
//     console.log(`Name: ${this.name}`);
//     console.log(`Age: ${this.age}`);
//     console.log(`City: ${city}`);
//     console.log(`Country: ${country}`);
// }

// userDetails.apply(user1, ["Kolkata", "India"]);


// bind() method
// The bind() method does not execute the function immediately.

// Instead, it returns a new function with a permanently bound this value.

//const newFunction = functionName.bind(object, arg1, arg2);

//example:
// const user1 = {
//     name: "Raju",
//     age: 28
// };

// function userDetails(city, country) {
//     console.log(`Name: ${this.name}`);
//     console.log(`Age: ${this.age}`);
//     console.log(`City: ${city}`);
//     console.log(`Country: ${country}`);
// }

// const result = userDetails.bind(user1, "Kolkata", "India");

// // Function executes here
// result();



//production


const employee1 = {
    name: "Raju",
    salary: 50000,

    details: function (department) {
        console.log(`Name: ${this.name}`);
        console.log(`Salary: ${this.salary}`);
        console.log(`Department: ${department}`);
    }
};

const employee2 = {
    name: "Rahul",
    salary: 60000
};

// Borrow employee1's function
employee1.details.call(employee2, "Development");