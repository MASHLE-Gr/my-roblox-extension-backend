const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("My backend is online!");
});

app.get("/api/health", (req, res) => {
  res.json({ status: "online" });
});

app.get("/api/config", (req, res) => {
  res.json({
    name: "My Backend",
    version: "1.0.0",
    maintenance: false
  });
});

app.listen(process.env.PORT || 3000);
