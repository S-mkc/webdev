let computer = { cpu: 12 };
let lenevo = {
  screen: "MHD",
  __proto__: computer,
};
console.log(`Lenevo `, lenevo, lenevo.__proto__);

let furniture = {
  wood: "saal",
};
let chair = {
  paint: "Nerolace",
};
let a = {
  have: "Yes",
};
Object.setPrototypeOf(chair, { furniture, a });
console.log(Object.getPrototypeOf(chair));
