const express = require("express");
const cors = require("cors");
const fs = require("fs");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());

// STATIC json api
app.get("/api/static-properties", (req, res) => {
  const start = Date.now();

  const data = fs.readFileSync("./data/properties.json", "utf-8");

  const parsed = JSON.parse(data);

  const end = Date.now();

  res.setHeader("X-Response-Time", end - start);
  res.json(parsed);
});