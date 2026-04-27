const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const cors = require("cors");

const todoRoutes = require("./routes/todo");

const app = express();

const dbPath = "mongodb://127.0.0.1:27017/microservice-todo";

mongoose
  .connect(dbPath)
  .then(() => {
    console.log("✅ Todo Database Connected!");
  })
  .catch((err) => {
    console.error("❌ Connection failed!", err && err.message ? err.message : err);
  });

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({
  extended: false
}));


app.use(cors());

app.use(express.static('.'));

app.use("/todos", todoRoutes);

module.exports = app;