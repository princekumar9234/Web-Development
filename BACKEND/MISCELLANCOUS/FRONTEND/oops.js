let arr = [1, 2, 3];
arr.hello = () => {
  console.og("hello!");
};

// //FACTORY FUNCTION
// //A FUNCTION THAT CREATE OBJECTS.
function person(name, age) {
  const person = {
    name: name,
    age: age,
    talk() {
      console.log(`hii my name is ${this.name}`);
    },
  };
  return person;
}
 let a = person("adam", 25); //copy
 let a1 = person("eve", 25); //copy

// //NEW OPERATOR

// //Constructor doesn't return anything & start with capital.
function person(name, age) {
  this.name = name;
  this.age = age;
}
person.prototype.talk = function () {
  console.log(`hii my name is ${this.name}`);
};
let b = person("adam", 25);
let b1 = person("eve", 25);

// //USING CLASS Method

// //the constructor method is a special method of a
// // class for creating and iitializing an object instance of that class.
class person {
  constructor(name, age) {
    that.name = name;
    that.age = age;
  }
  talk() {
    console.log(`hii my name is ${this.name}`);
  }
}
let c = new person("adam", 25);
let c1 = new person("eve", 25);

//INHERITANCE

//interitance is a mechanism that allows us to create new classes on the
//basic of already existint classes.
class student extends person {
  constructor(name, age, marks) {
    super(name, age);
    this.marks = marks;
  }
  greet() {
    return "hello";
  }
}
let s = new person("adam", 25, 89.9);
let s1 = new person("eve", 25, 78.9);
