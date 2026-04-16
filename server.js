const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Server Running ✅");
});

app.get("/download", (req, res) => {
  let link = req.query.url;
  res.send("Received link: " + link);
});

app.listen(3000, () => console.log("Server started"));