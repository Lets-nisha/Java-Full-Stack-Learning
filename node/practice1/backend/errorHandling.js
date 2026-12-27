const express = require("express");
const app = express();

// 1. Regular routes
app.get("/users/:id", async (req, res, next) => {
  try {
    const user = await getUserById(req.params.id);
    if (!user) {
      const err = new Error("User not found");
      err.statusCode = 404;
      throw err;
    }
    res.json(user);
  } catch (err) {
    next(err); // Passes the error to the error-handling middleware
  }
});

// 2. Error-handling middleware (MUST be placed last)
app.use((err, req, res, next) => {
  console.error(err.stack); // Log the error for debugging

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    status: "error",
    message: err.message || "Internal Server Error",
  });
});

app.listen(3000, () => {
  console.log("server is runing port  3000");
});
