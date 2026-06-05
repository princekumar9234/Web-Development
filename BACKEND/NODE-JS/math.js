const sum = (a, b) => a + b;
const sub = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => a / b;

// module.exports="prince";
//TYPE:-1
let val = {
  sum: sum,
  sub: sub,
  multiply: multiply,
  divide: divide,
};
module.exports = val;
//TYPE:-2
module.exports = {
  sum: sum,
  sub: sub,
  multiply: multiply,
  divide: divide,
};
//TYPE:-3
module.exports.sum = (a, b) => a + b;
module.exports.sub = (a, b) => a - b;
module.exports.multiply = (a, b) => a * b;
module.exports.divide = (a, b) => a / b;

//TYPE:-4
exports.sum = (a, b) => a + b;
exports.sub = (a, b) => a - b;
exports.multiply = (a, b) => a * b;
exports.divide = (a, b) => a / b;
