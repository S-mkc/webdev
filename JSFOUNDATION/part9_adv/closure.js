// Closure is just remember its state where it is reated i.e it retains the memory of function created in it

function a() {
  let val = 2;
  return function b() {
    val++;
    return val;
  };
}
let output = a();
console.log(output());
console.log(output());
console.log(output());
console.log(output());
