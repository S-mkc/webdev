let person = {
  name: "Mukesh",
  greet() {
    console.log(`Hy, my name is ${this.name}`);
  },
};
person.greet(); //my name is Mukesh

let newName = person.greet;
newName(); //my name is undefined (because the reference/memory address is changed)

let boundGreet = person.greet.bind({ name: "Hitesh" });
boundGreet();
