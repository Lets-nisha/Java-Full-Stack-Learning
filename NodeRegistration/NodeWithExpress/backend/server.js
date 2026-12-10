const express = require("express");
const app = express();

app.use(express.json()); // all rute exis allw

app.get("/", (req, res) => {
  res.send("welcome to express...!!");
});
// app.get("/login", (req, res) => {
//   res.send("welcome to login...!!");
// });

app.get("/login", (req, res) => {
  res.send("welcome to login...!!");
});

app.get("/register", (req, res) => {
  res.send("welcome to register...!!");
});
app.get("/about", (req, res) => {
  res.send("welcome to about...!!");
});

app.post("/users", (req, res) => {
  //sinle iske liye express.json() allw
  console.log(req.body);
  res.send("Request Received...!!");
  
});

// app.post("/users", express.json(), (req, res) => {
//   //sinle iske liye express.json() allw
//   console.log(req.method);
//   console.log(req.body);
//   console.log(req.headers.host);
//   res.send("Request Received...!!");
// });

let PORT = 4000;
app.listen(PORT, () => {
  console.log("start server .......!!", PORT);
});
