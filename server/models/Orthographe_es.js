const mongoose = require("mongoose");

const orthographeEsSchema = new mongoose.Schema({
  context: {
    type: String,
    required: [true, "Please provide a context"],
    trim: true,
    unique: [true, "Context already exists"],
  },
  TypeOrthographique: {
    type: String,
    required: [true, "Please provide an answer"],
    trim: true,
  },
  Example: {
    type: String,
    trim: true,
  },
});

module.exports = mongoose.model("OrthographeEs", orthographeEsSchema);
