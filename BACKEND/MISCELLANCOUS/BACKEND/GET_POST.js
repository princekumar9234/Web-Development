// CREATE A SERVER FOR GET & POST REQUEST
const express = require("express");
const app = express();
const port = 8080;

//app.use means works for all response
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

//TO ASCEPT GET REQUEST USING FUNCTION CALL
app.get("/register", (req, res) => {
  let { user, password } = req.query;
  res.send(`standerd for  GET response. welcome ${user}!`);
});

//TO ASCEPT POST REQUEST USING FUNCTION CALL
app.post("/register", (req, res) => {
  let {user, password } =req.body; //this line to print body data
  res.send(`standerd for  post response welcome ${user}!`);
});

app.listen(port, () => {
  console.log(`listen of port ${port}`);
});
