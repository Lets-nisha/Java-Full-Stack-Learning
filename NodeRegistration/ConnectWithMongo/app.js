require("dotenv").config();
const { MongoClient } = require("mongodb");
const express = require("express");
const app = express();

let url = process.env.MONGO_URL;
let database = "ecom";

const client = new MongoClient(url);

app.get("/users", async (req, res) => {
  let result = await client.connect();
  let db = result.db(database);
  let collection = db.collection("users");

  let response = await collection.find().toArray();
  console.log(response);

  res.json(response);
});

app.delete("/delete", async (req, res) => {
  const { id } = req.body;
  let collection = await connectDB();
  let response = await collection.deleteOne({
    id: id,
  });

  res.send(response);
});



app.listen(5000, () => {
  console.log("server start port 5000");
});

// async function conectMongo() {
//   let result = await client.connect();
//   let db = result.db(database);
//   let collection = db.collection("users");

//   let response = await collection.find().toArray();
//   console.log(response);
// }

// conectMongo();
