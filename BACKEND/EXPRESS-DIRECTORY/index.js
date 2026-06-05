const express = require("express");
const app = express();

console.dir(app);
let port = 8080; //8080
app.listen(port, () => {
  console.log("app is listening on port ${port}");
});

app.get("/", (req, res) => {
  res.send("i am prince-chauhan ,from sadipur");
});

// this is for sending request

app.get("/info", (req, res) => {
  res.send("i am from sadipur, p.s=obra");
});
app.get("/intro", (req, res) => {
  res.send("i am prince-kumar");
});
app.get("*", (req, res) => {
  res.send("this path does not exist");
});

app.use((req, res) => {
  console.log(req);
  console.log("request recived");
  res.send("prince_chauhan");
});

// this is path parameter
app.get("/:username/:id", (req, res) => {
  const { username, id } = req.pramas;
  res.send("welcome to the @${uername}");
});

app.get("/search", (req, res) => {
  console.log(req.query);
  res.send("no result");
});
