const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Home Page's");
});

app.listen(5000, () => {
  console.log("Server start on the Port 5000");
});
