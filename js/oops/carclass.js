

// class ClassName{

// }


// class Student{
//     name="Raju";
//     age=25;
//     course="Btech";
//     address="Hyderabad";
// }

// const studentdata=new Student();
// console.log(studentdata);
// console.log(studentdata.name);
// console.log(studentdata.age);
// console.log(studentdata.course);
// console.log(studentdata.address);

// constructor

// class Student{
//     constructor(){
//         console.log("constructor called");
//     }

//      course() {
//         console.log("Btech");
//     }

// }

// const std=new Student();
//console.log(std.course());

// class Student{
//     constructor(name,age,course,city){
//         this.name=name;
//         this.age=age;
//         this.course=course;
//         this.city=city;
//     }
// }

// const studentdata=new Student("Raju",25,"Btech","kolkata");
// console.log(studentdata);
// console.log(studentdata.name);
// console.log(studentdata.age);
// console.log(studentdata.course);
// console.log(studentdata.city);

// class Student{
//     constructor(name,age,course){
//         this.name=name;
//         this.age=age;
//         this.course=course;
//     }
//     getData(){
//         console.log("Hello " + this.name);
//         console.log("age " + this.age);
//     }
// }

// const std=new Student("Raju",25,"Btech");
// console.log(std);

// console.log(std.getData());

//std.getData();



class Calculator{
    constructor(num1,num2){
        this.num1=num1;
        this.num2=num2;
    }
    add(){
        return this.num1+this.num2;
    }
    sub(){
        return this.num1-this.num2;
    }
    mul(){
        return this.num1*this.num2;
    }
    div(){
        return this.num1/this.num2;
    }

    Add(num1,num2){
        return num1+num2;
    }
}

const calc=new Calculator();
//console.log(calc.add());
console.log(calc.Add(20,30));
console.log(calc.sub(50,96));
console.log(calc.mul(10,20));
console.log(calc.div(100,10));



