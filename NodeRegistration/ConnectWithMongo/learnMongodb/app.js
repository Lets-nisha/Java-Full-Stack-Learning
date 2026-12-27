const { MongoClient } = require("mongodb");
let url = "mongodb://localhost:27017";
let database = "e-comm";

let client = new MongoClient(url);
async function connectDB() {
  try {
    let result = await client.connect();
    let db = result.db(database);
    let collection = db.collection("users");
    console.log(collection);

    return collection;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

module.exports = connectDB;
