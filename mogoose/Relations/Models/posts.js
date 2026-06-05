const mongoose = require("mongoose"); //require mongooses
const { Schema } = mongoose;

main()
  .then(() => {
    console.log("connection successful!");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/relationdemo");
}

const userSchema = new Schema({
  username: String,
  email: String,
});

//
const postSchema = new Schema({
  content: String,
  like: Number,
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
});
const User = mongoose.model("User", userSchema);
const Post = mongoose.model("POst", postSchema);

// const addData = async () => {
//   let user = await User.findOne({ username: "piyush raj" });

//   let post2 = new Post({
//     content: "yo yo bro",
//     like: 23,
//   });
//   post2.user = user;

//   await post2.save();
// };
// addData();
const getdata = async () => {
  let result = await Post.findOne({}).populate("user", "username"); //username to print specific informaton user
  console.log(result);
};
getdata();
