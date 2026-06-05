const express = require("express");
const app = express();
const path = require("path");

const port = 8080;

//SERVING STARTING FILES
app.use(express.static(path.join(__dirname, "public")));
app.use(express.static(path.join(__dirname, "/public/CSS")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/viwes"));

app.get("/", (req, res) => {
  res.render("home.ejs");
});

app.get("/hello", (req, res) => {
  res.send("hello");
});

//rolldic EJS using CONDITIONAL STATEMENT
app.get("/rolldic", (req, res) => {
  let rolldic = Math.floor(Math.random() * 10);

  res.render("rolldic.ejs", { num: rolldic });
});
//USING VIEWs DIECTOY or link to views
app.listen(port, () => {
  console.log(`listening on port ${port}`);
});
console.log("view diectory:", app.get("views"));

//INSTAGRAM EJS
app.get("/ig/:username", (req, res) => {
  const followers = ["prince", "vicky", "ayush", "ankesh"];
  res.render("instagram.ejs", { data }); //data:-in key form // instadata:- in object form
  let { username } = req.params;
});
//instagram page with ejs

app.get("/ig/:username", (req, res) => {
  let { username } = req.params;
  const instadata = require("./data.json");
  const data = instadata[username];
  console.log(data);
  if (data) {
    res.render("instagram.ejs", { data }); //data:-in key form // instadata:- in object form
  } else {
    res.render("error.ejs");
  }
});
