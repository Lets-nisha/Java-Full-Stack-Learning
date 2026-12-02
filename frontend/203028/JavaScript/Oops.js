class Mobile {
  constructor(brand, model, price) {
    this.brand = brand;
    this.model = model;
    this.price = price;
  }
  display() {
    console.log(`Brand: ${this.brand},  Model: ${this.model}, Price: ${this.price}`);
  }
}

let lava = new Mobile("Lava", "Z1", 2500);
lava.display();

let samsung = new Mobile("Samsung", "Galaxy S21", 7999);
samsung.display();

let vivo = new Mobile("Vivo", "V20", 1999);
vivo.display();



// ----------------------------------------------------------------------------------

// inheritance


class Animal{
  sound(){
    console.log("Animal makes a sound");
  }

}

class Dog extends Animal{
  eat(){
    console.log("Dog Eats Meat");
  }
}


let dog = new Dog();
dog.eat();
dog.sound();


// --------------------------------------------------------------------

class Person {
  constructor(name) {
    this.name = name;
  }
}

class Student extends Person {
  constructor(name, age) {
    super(name);
    this.name = name;
    this.age = age;

  }
  display() {
    console.log(`Name: ${this.name}, Age: ${this.age}`);
  }
}

let student = new Student("John", 20);
student.display();
// -------------------------------------------------------------

class Calculator {
  // add(a, b) {
  //  console.log(`Sum: ${a + b}`);
  // }
  //  add(a, b, c) {
  //  console.log(`Sum: ${a + b + c}`);
  // }

  add(...numbers) {
    let sum = 0

    for (let n of numbers) {
      sum += n;
    }
    console.log(`Sum: ${sum}`);
}}

let cal = new Calculator();
cal.add(2, 4);
cal.add(5, 10, 15);

// -------------------------------------------------------------
class Animals1{
  sound(){
    console.log("Animal makes a sound");
  }
}

class Dogs1 extends Animals1{
  sound(){
    console.log("Dog barks");
  }
}

class Cats1 extends Animals1{
  sound(){
    console.log("Cat meows");
  }
}

let a1 = new Animals1();
let d1 = new Dogs1();
let c1 = new Cats1();

a1.sound();
d1.sound();
c1.sound();

// -------------------------------------------------------------

class Bank {
  #balance = 2000
  deposit(amount) {
    if(amount > 0) {
    this.balance += amount;
  }
  }
  
  showBalance() {
    console.log(`Balance: ${this.#balance}`);
  }

}
let bank = new Bank();
bank.deposit(500);
bank.showBalance();