const mongoose = require("mongoose"); //mongoose requie

main()
  .then(() => {
    console.log("successful to connection to our mongo");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/amazon"); //help to connect our javascript (asyncronous process)
}

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  auther: {
    type: String,
  },
  price: {
    type: Number,
    min:1,
  },
});

const book = mongoose.model("book", bookSchema);

let book1 = new book({
  title: "marvel",
  auther: "tony",
  price: 700,
});

book1
  .save()
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.log(err);
  });
