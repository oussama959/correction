const mongoose = require("mongoose");

const grammaireFrSchema = new mongoose.Schema({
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
  example: {
    type: String,
    trim: true,
  },
});

module.exports = mongoose.model("GrammaireFr", grammaireFrSchema);
