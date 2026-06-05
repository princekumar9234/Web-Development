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

const UserSchema = new Schema({
  usernamne: String,
  address: [
    {
      _id: false, //not require id in our address
      location: String,
      city: String,
    },
  ],
});
const user = mongoose.model("user", UserSchema);
const addUsers = async () => {
  let user1 = new user({
    username: "shradha",
    address: [
      {
        location: "221b baker street",
        city: "londan",
      },
    ],
  });
  user1.address.push({ location: "p2 wall street", city: "londan" });
  let result = await user1.save();
  console.log(result);
};
addUsers();
