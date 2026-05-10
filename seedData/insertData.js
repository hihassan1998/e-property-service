const mongoose = require("mongoose");
const fs = require("fs");

// CONNECT TO MONGODB
mongoose.connect("MONGODB_URI")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// PROPERTY SCHEMA
const PropertySchema = new mongoose.Schema({
  title: String,
  price: Number,
  location: String,
  area: Number
});

const Property = mongoose.model("Property", PropertySchema);

// READ JSON FILE
const properties = JSON.parse(
  fs.readFileSync("../data/properties.json", "utf-8")
);

// INSERT DATA
async function insertData() {
  try {

    // OPTIONAL: clear existing data
    await Property.deleteMany();

    // Insert JSON data
    await Property.insertMany(properties);

    console.log("Data inserted successfully");

    mongoose.connection.close();

  } catch (err) {
    console.log(err);
  }
}

insertData();