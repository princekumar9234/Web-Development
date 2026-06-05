const mongoose = require("mongoose");
const Chat = require("./models/chat.js"); //require dir modules chat.js

main()
  .then(() => {
    console.log("connnection sucessful");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/fakewhatsapp");
}

let chats = [
  {
    from: "ankesh",
    to: "ayush",
    msg: "kyu re madharchod kya kar raha hai!",
    created_at: new Date(), //date require accoring to UTC
  },
  {
    from: "ankesh",
    to: "ayush",
    msg: "kyu re madharchod kya kar raha hai!",
    created_at: new Date(), //date require accoring to UTC
  },
  {
    from: "ayush",
    to: "ankesh",
    msg: "are bol na re madharchod kya kaam hai!",
    created_at: new Date(), //date require accoring to UTC
  },
  {
    from: "piyush",
    to: "prince",
    msg: "chalega khana khane!",
    created_at: new Date(), //date require accoring to UTC
  },
  {
    from: "prince",
    to: "piyush",
    msg: "kyu re madharchod kya kar raha hai!",
    created_at: new Date(), //date require accoring to UTC
  },
  {
    from: "piyush",
    to: "ayush",
    msg: "kyu re madharchod chalega khana khane!",
    created_at: new Date(), //date require accoring to UTC
  },
];

Chat.insertMany(chats);
