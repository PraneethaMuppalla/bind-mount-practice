const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.get("/home", (req, res) => {
  res.send("hello world !!!");
});

app.get("/test", (req, res) => {
  res.send("testing");
});

app.get("/test3", (req, res) => {
  res.status(200).json({ message: "OK" });
});

app.listen(process.env.PORT, () => {
  console.log("Server started at ", process.env.PORT);
});
