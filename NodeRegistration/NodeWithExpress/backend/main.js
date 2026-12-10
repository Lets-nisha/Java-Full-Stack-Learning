const express = require("express");
const app = express();

app.use(express.json());

// ----------------------------------------------------------------

// app.get("/about", (req, res) => {
//   res.send("welcome to about...!!");
// });

// app.post("/users", (req, res) => {
//   //sinle iske liye express.json() allw
//   console.log(req.body);
//   res.send("Request Received...!!");

// });
// ----------------------------------------------------------------
// app.get("/user", (req, res) => {
//   console.log(req.body);
//   res.json({
//     id: 1,
//     name: "nisha",
//     age: 19,
//     email: "nisha@gmail.com",
//   });
// });

// app.get("/student/:id/:name", (req, res) => {
//   console.log(req.params);
//   res.json(req.params);
// });

// ----------------------------------------------------------------

// app.get("/product", (req, res) => {
//   res.json({
//     category: req.query.category,
//     price: req.query.price,
//   });
// });

// app.get("/product", (req, res) => {
//   res.json({
//     category: req.query.category,
//     price: req.query.price,
//   });
// });

// ----------------------------------------------------------------

app.use((req, res, next) => {
  if (!req.query.age) {
    res.send("age must not 18 ");
  } else if (req.query.age < 18) {
    res.send("age must be > 18 ");
  } else {
    next();
  }
});

app.get("/about", (req, res) => {
  res.send("welcome to about...!!");
});

app.get("/hyee", (req, res) => {
  res.send("welcome to about...!!");
});

let PORT = 4000;
app.listen(PORT, () => {
  console.log("start server .......!!", PORT);
});
