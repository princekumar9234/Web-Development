const express = require("express"); //require express
const app = express();
const mongoose = require("mongoose"); //require mongose
const path = require("path");
const Chat = require("./models/chat.js"); //require dir modules chat.js
const methodOverride = require("method-override"); //require override method
const ExpError = require("./ExpError");

app.set("views", path.join(__dirname, "views"));
app.set("views engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true })); //use to parse to data
app.use(methodOverride("_method"));

main()
  .then(() => {
    console.log("connnection sucessful");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/fakewhatsapp");
}
//show route[error handling]
app.get("/chats/:id", async (req, res, next) => {
  let { id } = req.params;
  let chat = await Chat.findById(id);
  res.render("edit.ejs", { chat });
});

//INDEX ROUTE[GET/Chats]:- show all chats.
app.get("/chats", async (req, res) => {
  let chats = await Chat.find();
  console.log(chats);
  res.render("index.ejs", { chats });
});

//new route[GET/CHATS/NEW]:- add new chats.
app.get("/chats/new", (req, res) => {
  throw new ExpError(404, "page not found !"); //error
  res.render("new.ejs");
});
//create route
app.post("/chats", (req, res) => {
  let { from, to, msg } = req.body;
  let newChat = new Chat({
    from: from,
    to: to,
    msg: msg,
    created_at: new Date(),
  });

  newChat
    .save()
    .then((res) => {
      console.log("chat was saved");
    })
    .catch((err) => {
      console.log(err);
    });
  res.redirect("/chats");
});

//EDIT ROUTE [/CHATS/:ID/EDIT]:- EDIT FORM DISPLAY MESSAGE EDIT.
app.get("/chats/:id/edit", async (req, res) => {
  let { id } = req.params;
  let chat = await Chat.findById(id);
  res.render("edit.ejs", { chat });
});

//UPDATE raute message
app.put("/chats/:id", async (req, res) => {
  let { id } = req.params;
  let { msg: newMsg } = req.body;
  let updatedChat = await Chat.findByIdAndUpdate(
    id,
    { msg: newMsg },
    { runValidators: true, new: true }
  );
  console.log(updatedChat);
  res.redirect("/chats");
});

//distory route
app.delete("/chats/:id", async (req, res) => {
  let { id } = req.params;
  let deletedchat = await Chat.findByIdAndDelete(id);
  console.log(deletedchat);
  res.redirect("/chats");
});
app.get("/", (req, res) => {
  res.send("root working");
});
//error handling middleware
app.use((err, req, res, next) => {
  let { status = 500, message = "SOME VALUED OCCERED !" } = err;
  res.status(status).send(message);
});

app.listen(8080, () => {
  console.log("server was working");
});
