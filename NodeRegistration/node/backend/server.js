
const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("server runing bruhhhhh...........!!");
});

app.get("/student", (req, res) => {
  res.send("student here ...........!!");
});


app.post("/users", ( req, res ) => {
  console.log(req.body);
  res.send("Request Received...!!");
});

app.listen(5000, (req, res) => {
  console.log("server runing 5000");
});


// const fs = require("fs");
// fs.unlinkSync("./file.txt", "nisha is here bruhhhh\n");