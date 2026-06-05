const express = require("express");
const app = express();
const experror = require("./experror");

// app.use((req, res, next) => {
//   console.log("hi, i am 1st middleware");
//   return next(); //after no no any exexute command
//   console.log("this instruction will be not print");
// });

// app.use((req, res, next) => {
//   console.log("i am 2nd middleware");
// });

//creting utility middleware
//logger --morgan
// app.use((req, res, next) => {
//   req.responseTime = new Date(Date.now()).toString();
//   next();
// });

//ERROR HANDLING MDDLEWARES
const checkToken = (req, res, next) => {
  let { token } = req.body;
  if (token === "giveaccess") {
    next();
  }
  throw new experror(401, "ACCES DENIED! ");
};
app.get("/randam", (req, res) => {
  res.send("this is randam page");
});
app.get("/api", checkToken, (req, res) => {
  res.send("data");
});
//creating error
app.get("/err", (req, res) => {
  adcd = abcd;
});
app.use((err, req, res, next) => {
  let { status = 500, message = "SOME VALUED OCCERED !" } = err;
  res.status(status).send(message);
});
app.get("/", (req, res) => {
  res.send("i am root!");
});

app.get("/me", (req, res) => {
  throw new experror(403, "access to  admin panel !");
});

// app.use((err, req, res, next) => {
//   console.log("----error Middleware2--");
//   // next(err);
//   res.send(err);
// });

app.listen(8080, () => {
  console.log("server is listing to port 8080");
});
