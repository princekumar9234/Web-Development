// console.log("prince");
let args = process.argv;
for (let i =1; i < args.length; i++) {
  console.log("good morning", args[i]);
}

const value = require("./math");

console.log(value);
console.log(value.sum(54,543));

const info = require("./fruits");
import { generate, count } from "random-words";
console.log("info");
