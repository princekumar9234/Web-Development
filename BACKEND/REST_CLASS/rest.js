const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const { v4: uuidv4 } = require("uuid");
uuidv4();
const methodoverride = require("method-override");

app.use(express.urlencoded({ extended: true }));
app.use(methodoverride("_method"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

//all post datas

let posts = [
  {
    id: uuidv4(),
    username: "Prince chauhan",
    content: "learn at apnacollege platform.",
  },
  {
    id: uuidv4(),
    username: "Vicky kumar ",
    content: "work at surat in saree factory.",
  },
  {
    id: uuidv4(),
    username: "Ayush kumar verma",
    content: "learn at Govt. polytechnic aunrangabad. ",
    id: "d",
    username: "Ankesh rajput",
    content: "learn at Govt. polytechnic aunrangabad. ",
  },
];

app.get("/posts", (req, res) => {
  res.render("index.ejs", { posts });
});

//add new posts
app.get("/posts/new", (req, res) => {
  res.render("new.ejs", { posts });
});
app.post("/posts", (req, res) => {
  let { username, content } = req.body;
  let id = uuidv4();
  posts.push({ id, username, content });
  res.redirect("/posts");
});

// for new posts/:id to show route
app.get("/posts/:id", (req, res) => {
  let { id } = req.params;
  let post = posts.find((p) => id === p.id);
  res.render("show.ejs", { post });
});

//using to patch to update route (to update specific post)
app.patch("/posts/:id", (req, res) => {
  let { id } = req.params;
  let newcontent = req.body.content;
  console.log(newcontent);
  let post = posts.find((p) => id === p.id); //update post
  post.content = newcontent;
  console.log(post);
  res.redirect("/posts");
});

//Edit posts
app.get("/posts/:id/edit", (req, res) => {
  let { id } = req.params;
  let post = posts.find((p) => id === p.id);
  res.render("edit.ejs", { post });
});

//delete posts
app.delete("/posts/:id", (req, res) => {
  let { id } = req.params;
  posts = posts.filter((p) => id !== p.id);
  res.redirect("/posts");
});

//start localhost:8080.
app.listen(port, () => {
  console.log("listing port to :8080");
});
