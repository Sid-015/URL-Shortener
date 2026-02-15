const mongoose = require("mongoose");
const shortId = require("shortid");

console.log("All dependencies added.");

const shortURLschema = new mongoose.Schema({
  full: {
    type: String,
    required: true,
  },
  short: {
    type: String,
    required: true,
    default: shortId.generate,
  },
  clicks: {
    type: Number,
    required: true,
    default: 0,
  },
});
console.log("Schema generated successfully.");
module.exports = mongoose.model("ShortUrl", shortURLschema); // Hooks up our db and actual created model
