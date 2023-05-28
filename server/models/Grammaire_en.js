const mongoose = require("mongoose");

const grammaireEnSchema = new mongoose.Schema({
  context: {
    type: String,
    required: [true, "Please provide a context"],
    trim: true,
    unique: [true, "Context already exists"],
  },
  TypeGrammatical: {
    type: String,
    required: [true, "Please provide a Grammatical type"],
    trim: true,
  },
  Example: {
    type: String,
    trim: true,
  },
});

module.exports = mongoose.model("GrammaireEn", grammaireEnSchema);
