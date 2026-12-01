const express = require("express");

const applyMiddleware = require("./middleware");

const app = express();

applyMiddleware(app);

app.get("/health", (req, res) => {
  res.status(200).json({
    health: "OK!",
    check: "also work",
  });
});

app.use((err, req, res, next) => {
  console.log(err);

  res.status(err.status || 500).json({
    message: err.message || "Internal server error",
    errors: err.errors || "Server error occurs",
  });
});

module.exports = app;
