const express = require("express");
const cors = require("cors");
const connectDB = require("./app");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", async (req, res) => {
  let collection = await connectDB();
  let response = await collection.find().toArray();
  res.send(response);
});

app.post("/register", async (req, res) => {
  const { name, age, email } = req.body;
  let collection = await connectDB();
  let response = await collection.insertOne({
    name,
    age,
    email,
  });

  res.send(response);
});

app.delete("/delete", async (req, res) => {
  const { id } = req.body;
  let collection = await connectDB();
  let response = await collection.deleteOne({
    id: id,
  });

  res.send(response);
});

app.listen(6000, () => {
  console.log("server start at port 6000");
});
