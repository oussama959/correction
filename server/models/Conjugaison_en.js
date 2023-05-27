const mongoose = require("mongoose");

const conjugaisonEnSchema = new mongoose.Schema({
  context: {
    type: String,
    required: [true, "Please provide a context"],
    trim: true,
  },
  temps: {
    type: String,
    required: [true, "Please provide temps"],
    enum: [
      "présent",
      "futur simple",
      "passé composé",
      "imparfait",
      "passé simple",
      "plus-que-parfait",
      "passé antérieur",
      "futur antérieur",
    ],
    trim: true,
  },
  i: {
    type: String,
    required: [true, "Please provide conjugaison for: I"],
    trim: true,
  },
  you_s: {
    type: String,
    required: [true, "Please provide conjugaison for: You singular"],
    trim: true,
  },
  he: {
    type: String,
    required: [true, "Please provide conjugaison for: He"],
    trim: true,
  },
  she: {
    type: String,
    required: [true, "Please provide conjugaison for: She"],
    trim: true,
  },
  it: {
    type: String,
    required: [true, "Please provide conjugaison for: It"],
    trim: true,
  },
  we: {
    type: String,
    required: [true, "Please provide conjugaison for: We"],
    trim: true,
  },
  you_p: {
    type: String,
    required: [true, "Please provide conjugaison for: You plural"],
    trim: true,
  },
  they: {
    type: String,
    required: [true, "Please provide conjugaison for: They"],
    trim: true,
  },
});

conjugaisonEnSchema.index({ context: 1, temps: 1 }, { unique: true });

module.exports = mongoose.model("ConjugaisonEn", conjugaisonEnSchema);
