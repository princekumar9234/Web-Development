const mongoose = require("mongoose"); //mongoose requie

main()
  .then(() => {
    console.log("successful to connection to our mongo");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/test"); //help to connect our javascript (asyncronous process)
}

const userschema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
});
const user = mongoose.model("User", userschema);

// const user1 = new user({
//   name: "ada",
//   email: "yaa@gamil.in",
//   age: 34,
// });

// user1
//   .save()
//   .then((res) => {
//     console.log("res");
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// user
//   .insertMany([
//     { name: "roy", email: "roy@gmail", age: 23 },
//     { name: "joy", email: "joy@gmail", age: 23 },
//     { name: "boy", email: "boy@gmail", age: 23 },
//   ])
//   .then((res) => {
//     console.log(res);
//   });

// user
//   .find()
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((err) => {
//     console.log(err);
//   });
// user
//   .findOneAndUpdate({ name: "boy" }, { age: 20 }, { new: true })
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// user.findByIdAndUpdate({ _id: "695cf56521ddd36ea57c6f91" }, { age: 20 }, { new: true })
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((err) => {
//     console.log(err);
//   });
