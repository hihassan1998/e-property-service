require('dotenv').config();

const express = require("express");
const cors = require("cors");
const fs = require("fs");
const mongoose = require("mongoose");
const PORT = 3003;

const app = express();
app.use(cors());
app.use(express.json());

// basic get api
app.get('/', (req, res) => {
    res.send('Hello from the e-property-service express app!\n Try /api/static-properties to retrive all properties. or try /api/mongodb/properties')
})


// STATIC json api
app.get("/api/static/properties", (req, res) => {
  const start = Date.now();

  const data = fs.readFileSync("./data/properties.json", "utf-8");

  const parsed = JSON.parse(data);

  const end = Date.now();

  res.setHeader("X-Response-Time", end - start);
  res.json(parsed);
});

app.get("/api/static/properties/small", (req, res) => {
  const start = Date.now();

  const data = fs.readFileSync("./data/properties-small.json", "utf-8");

  const parsed = JSON.parse(data);

  const end = Date.now();

  res.setHeader("X-Response-Time", end - start);
  res.json(parsed);
});

app.get("/api/static/properties/medium", (req, res) => {
  const start = Date.now();

  const data = fs.readFileSync("./data/properties-medium.json", "utf-8");

  const parsed = JSON.parse(data);

  const end = Date.now();

  res.setHeader("X-Response-Time", end - start);
  res.json(parsed);
});


app.get("/api/static/properties/large", (req, res) => {
  const start = Date.now();

  const data = fs.readFileSync("./data/properties-large.json", "utf-8");

  const parsed = JSON.parse(data);

  const end = Date.now();

  res.setHeader("X-Response-Time", end - start);
  res.json(parsed);
});

// Database api
mongoose.connect(process.env.ATLAS_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));


  const PropertySchema = new mongoose.Schema({
  title: String,
  price: Number,
  location: String,
  area: Number
});

const Property = mongoose.model("Property", PropertySchema);

// database api endpoint

app.get("/api/db/properties", async (req, res) => {
  try {
    const start = Date.now();

    const data = await Property.find();

    const end = Date.now();

    res.setHeader("X-Response-Time", end - start);
    res.json(data);

  } catch (err) {
    res.status(500).json({ error: "Database error" });
  }
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});