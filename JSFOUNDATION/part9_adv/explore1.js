function hello() {
  //   return `Hello there`;
  console.log("I would like to say hello");
}

setTimeout(() => {
  hello();
}, 2000);

for (let i = 0; i < 10; i++) {
  console.log(i);
}
