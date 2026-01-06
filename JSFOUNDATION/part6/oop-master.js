// constructor
function Person(name, age) {
  (this.name = name), (this.age = age);
}
let john = new Person("john", 27);
// console.log(john);
// console.log(`Name is ${john.name}, Age is ${john.age}`);

class Vehicle {
  constructor(make, model) {
    (this.make = make), (this.model = model);
  }
  start() {
    return `This car is from ${this.make} with ${this.model}`;
  }
}

//Inheritance
class Toyota extends Vehicle {
  end() {
    return `I am from ${this.make} extended from Vehicle class`;
  }
}

let car1 = new Toyota("Toyota", 2023);
let v1 = new Vehicle("Tata", 3033);
// console.log(v1.make);
// console.log(car1.start());

//Encapsulation
class BankAccount {
  #balance = 120;
  setBalance(amount) {
    this.#balance += amount;
    return this.#balance;
  }
}
let account = new BankAccount();
// console.log(account.setBalance(120));

// Abstration
// Hiding the complexity and only showing the required output
class CoffeeMachine {
  start() {
    return `Machine is Started`;
  }
  process() {
    return `Coffee is getting prepared`;
  }
  end() {
    return `Coffee is Ready`;
  }
  pressthisbutton() {
    let s = this.start();
    let e = this.end();
    let p = this.process();
    return `${s},\n ${p},\n ${e}`;
  }
}
let coffee = new CoffeeMachine();
// console.log(coffee.pressthisbutton());

//Polymorphism
class Bird {
  fly() {
    return `Other bird can Fly...........`;
  }
}
class Penguine extends Bird {
  fly() {
    return `Penguine can't fly...........`;
  }
}
let b1 = new Penguine();
let b2 = new Bird();
// console.log(b1.fly());
// console.log(b2.fly());

//Static Method
// method that can be only called/invoked by Class, can't be called making instance/object of class

class State {
  static state() {
    return `Name of all the state`;
  }
}
/*
let s = new State();
console.log(s.state()); //can't do this
*/
console.log(State.state());
