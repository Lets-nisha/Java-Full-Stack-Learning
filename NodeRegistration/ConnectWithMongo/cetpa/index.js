require("./config");
require("dotenv").config();
const express = require("express");
const app = express();
const product = require("./product");
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server Start ........!!");
});

app.post("/create", async (req, res) => {
  try {
    console.log("request-->", req.body);
    let data = new product(req.body);
    let result = await data.save();
    res.send(result);
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

app.get("/list", async (req, res) => {
  let data = await product.find();
  res.send(data);
});

app.delete("/delete/:_id", async (req, res) => {
  console.log(req.params);
  let data = await product.deleteOne(req.params);
  res.send(data);
});

app.put("/update/:_id", async (req, res) => {
  console.log(req.params);
  let data = await product.updateOne(req.params, {
    $set: req.body,
  });
  res.send(data);
});

app.listen(5000, () => {
  console.log("server runing port 5000");
});
