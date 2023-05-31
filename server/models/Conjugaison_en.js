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
  je: {
    type: String,
    required: [true, "Please provide conjugaison for: je"],
    trim: true,
  },
  tu: {
    type: String,
    required: [true, "Please provide conjugaison for: tu"],
    trim: true,
  },
  il: {
    type: String,
    required: [true, "Please provide conjugaison for: il"],
    trim: true,
  },
  elle: {
    type: String,
    required: [true, "Please provide conjugaison for: elle"],
    trim: true,
  },
  nous: {
    type: String,
    required: [true, "Please provide conjugaison for: nous"],
    trim: true,
  },
  vous: {
    type: String,
    required: [true, "Please provide conjugaison for: vous"],
    trim: true,
  },
  ils: {
    type: String,
    required: [true, "Please provide conjugaison for: ils"],
    trim: true,
  },
  elles: {
    type: String,
    required: [true, "Please provide conjugaison for: elles"],
    trim: true,
  },
});

conjugaisonEnSchema.index({ context: 1, temps: 1 }, { unique: true });

module.exports = mongoose.model("ConjugaisonEn", conjugaisonEnSchema);
