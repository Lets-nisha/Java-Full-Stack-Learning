const mongoose = require("mongoose");


const MongoURL = process.env(MONGO_URL);
mongoose
  .connect(MongoURL, { serverSelectionTimeoutMS: 5000 })
  .then(() => console.log("Connected to Atlas!"))
  .catch((err) => console.error("Connection Error:", err.message));
