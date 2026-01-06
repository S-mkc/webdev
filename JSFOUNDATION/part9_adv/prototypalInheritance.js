// PrototypalInheritance inherite property using prototype from it parent

function Person(name) {
  this.name = name;
}
// let mukesh = new Person("Mukesh");
// console.log(mukesh.name);

Person.prototype.hello = function () {
  console.log(`Hello my name is ${this.name}`);
};

let mukesh = new Person("Mukesh");
mukesh.hello();
